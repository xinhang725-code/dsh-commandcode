/** Serialized account commands, primary selection, local ledger + optional custom usage reads. */
import {
  type SettingsWriteResult,
  PROFILE_ENTRY_ID,
  type CcAccountSwitch,
  ACCOUNT_REF_PREFIX,
  accountRefOf,
  accountsOf,
  DEFAULT_CC_PLAN,
  MAX_ACCOUNTS,
  moveAccountFirst,
  type AccountSettings,
  type CcAccount,
  type CcSessionAccount,
  parseAccountCommand,
  type AccountCommand,
  type CcPlan,
  parseCcUsage,
  parseUsageCalibrationInput,
  type CcUsage,
  type UsageCalibrationInput,
  assertProxyURL,
} from './contracts.ts'
import { credentialRef, type CredentialProvider } from '@deepseek-ai/dsh-credentials'
import type { CcAccountSettlement } from './adapter.ts'
import { type CommandCodeConfig, assertOptionalUsageEndpointURL } from './config.ts'
import type { Context } from '@deepseek-ai/cordis'
import { TypertRemoteService, RemoteError } from '@deepseek-ai/dsh-typert-protocol'
import { randomUUID } from 'node:crypto'
import { attributionHeaders } from '@deepseek-ai/dsh-llm'
import {
  diagnosticURL,
  fetchJsonResponse,
  transportFailure,
  ProxyTransport,
  readUsageError,
} from './transport.ts'
import type { UsageLedger } from './usage-ledger.ts'

export interface AccountSettingsWriter {
  describe(): readonly { ns: string; revision: number; value: unknown }[]
  mutate(ns: string, ops: readonly { op: 'set'; path: string[]; value: unknown }[], expectedRevision?: number): Promise<unknown>
}

export function accountSettingsRow(settings: AccountSettingsWriter) {
  const rows = settings.describe()
  return rows.find(row => row.ns === PROFILE_ENTRY_ID)
}

export interface AttemptOutcome {
  failure?: { code: string }
  emitted: boolean
  totalTokens: number
  aborted: boolean
  hasNext: boolean
}

/** Switching accounts must never replay output, charged work or model permission failures. */
export function accountFallback(outcome: AttemptOutcome): CcAccountSwitch['reason'] | undefined {
  if (outcome.emitted || outcome.totalTokens > 0 || outcome.aborted || !outcome.hasNext) return undefined
  switch (outcome.failure?.code) {
    case 'RATE_LIMIT':
    case 'FREE_RATE_LIMIT': return 'rate-limit'
    case 'QUOTA':
    case 'FREE_QUOTA': return 'quota'
    case 'AUTH':
    case 'MISSING_CREDENTIAL':
    case 'INVALID_CREDENTIAL': return 'credential'
    default: return undefined
  }
}

export const REJECTED_KEY_TTL_MS = 5 * 60_000
export const DEFAULT_RATE_LIMIT_KEY_TTL_MS = 15_000
export const MIN_RATE_LIMIT_KEY_TTL_MS = 1_000

export function isGatewayKeyRejection(failure: { code: string }): boolean {
  return ['INVALID_CREDENTIAL', 'AUTH', 'RATE_LIMIT', 'QUOTA', 'FREE_QUOTA', 'FREE_RATE_LIMIT'].includes(failure.code)
}

export function gatewayKeyRejectionTtlMs(failure: { code: string; providerRetryAfterMs?: number }): number | undefined {
  if (!isGatewayKeyRejection(failure)) return undefined
  if (failure.code === 'RATE_LIMIT' || failure.code === 'FREE_RATE_LIMIT') {
    const raw = failure.providerRetryAfterMs
    const delay = typeof raw === 'number' && Number.isFinite(raw) && raw > 0
      ? Math.ceil(raw)
      : DEFAULT_RATE_LIMIT_KEY_TTL_MS
    return Math.min(Math.max(delay, MIN_RATE_LIMIT_KEY_TTL_MS), REJECTED_KEY_TTL_MS)
  }
  return REJECTED_KEY_TTL_MS
}

type AccountCredentials = Pick<CredentialProvider, 'describe' | 'resolve' | 'set' | 'unset'>
type Connection = { settings: AccountSettingsWriter; credentials: AccountCredentials }

function accountIdentity(config: CommandCodeConfig): string {
  return JSON.stringify([config.enabled, accountRefOf(config), config.accounts, config.autoSwitch, config.baseURL, config.proxyURL, config.freeBaseURL])
}

function syncedPlanPatch(accounts: readonly CcAccount[], previousPlan: CcPlan | undefined): { plan: CcPlan } | Record<string, never> {
  const nextPlan = accounts[0]?.plan ?? (previousPlan && previousPlan !== DEFAULT_CC_PLAN ? DEFAULT_CC_PLAN : undefined)
  return nextPlan ? { plan: nextPlan } : {}
}

function ownsAccountCredential(account: CcAccount): boolean {
  return /^[a-f0-9]{32}$/.test(account.id) && account.apiKeyEnv === ACCOUNT_REF_PREFIX + account.id.toUpperCase()
}

export class CcAccountManager {
  private connection: Connection | undefined
  private queue: Promise<unknown> = Promise.resolve()
  private generation = 0
  private signature = ''
  private credentialGeneration = 0
  private settingsGeneration = 0
  private latestSeq = -1
  private notice: CcAccountSwitch | undefined
  private sessionRevision = 0
  private readonly sessions = new Map<string, CcSessionAccount & { revision: number; seq: number }>()

  constructor(
    private readonly config: () => CommandCodeConfig,
    private readonly logger: { warn(message: string): void },
  ) {}

  connect(settings: AccountSettingsWriter, credentials: AccountCredentials): () => void {
    const connection = this.connection = { settings, credentials }
    this.signature = ''
    this.capture()
    return () => {
      if (this.connection !== connection) return
      this.connection = undefined
      this.sessions.clear()
      this.signature = ''
      this.capture()
    }
  }

  private enqueue<T>(work: () => Promise<T>): Promise<T> {
    const pending = this.queue.then(work)
    this.queue = pending.catch(() => {})
    return pending
  }

  private read(connection: Connection) {
    if (this.connection !== connection) throw new Error('Account connection changed')
    const row = accountSettingsRow(connection.settings)
    if (!row) throw new Error('Account settings are unavailable')
    return { ...row, value: row.value as AccountSettings }
  }

  private async write(connection: Connection, patch: Partial<AccountSettings>): Promise<SettingsWriteResult> {
    const row = this.read(connection)
    await connection.settings.mutate(row.ns, Object.entries(patch).map(([field, value]) => ({ op: 'set' as const, path: [field], value })), row.revision)
    this.settingsGeneration++
    return 'applied'
  }

  execute(raw: AccountCommand): Promise<SettingsWriteResult> {
    const command = parseAccountCommand(raw)
    const connection = this.connection
    return this.enqueue(async () => {
      if (!connection || this.connection !== connection) return 'rejected'
      try { return await this.executeCommand(connection, command) }
      catch {
        this.logger.warn('llm-commandcode: account command failed; reload settings and retry')
        return 'unknown'
      }
    })
  }

  private async executeCommand(connection: Connection, command: AccountCommand): Promise<SettingsWriteResult> {
    const { credentials } = connection
    let value = this.read(connection).value
    if (command.kind === 'auto-switch') return this.write(connection, { autoSwitch: command.value })
    if (command.kind === 'add') {
      const ref = ACCOUNT_REF_PREFIX + command.id.toUpperCase()
      if (value.accounts?.some(account => account.id === command.id && account.apiKeyEnv === ref)) return 'applied'
      const previousRef = accountRefOf(value)
      let accounts = [...accountsOf(value)]
      const configured = await Promise.all(accounts.map(account => credentials.describe(credentialRef(account.apiKeyEnv))))
      if (value.accounts == null) accounts = accounts.filter((account, index) => account.name || configured[index]?.configured)
      if (accounts.length >= MAX_ACCOUNTS || accounts.some(account => account.id === command.id || account.apiKeyEnv === ref)) return 'rejected'
      await credentials.set(credentialRef(ref), command.key.trim())
      try {
        value = this.read(connection).value
        const retained = accountsOf(value).filter(account => value.accounts != null || account.name || accounts.some(saved => saved.apiKeyEnv === account.apiKeyEnv))
        if (retained.length >= MAX_ACCOUNTS || retained.some(account => account.id === command.id || account.apiKeyEnv === ref)) {
          throw new Error('Account list changed while storing the credential')
        }
        const added: CcAccount = {
          id: command.id,
          name: command.name.trim(),
          apiKeyEnv: ref,
          ...(command.plan ? { plan: command.plan } : {}),
        }
        const selected = accountRefOf(value) === previousRef && configured.every(info => !info.configured) ? ref : accountRefOf(value)
        const next = [...moveAccountFirst([...retained, added], selected)]
        return await this.write(connection, {
          accounts: next,
          apiKeyEnv: next[0]!.apiKeyEnv,
          ...(command.plan ? syncedPlanPatch(next, value.plan) : {}),
        })
      } catch (error) {
        await credentials.unset(credentialRef(ref)).catch(() => {
          this.logger.warn('llm-commandcode: could not clean up an unused account credential')
        })
        throw error
      }
    }
    const account = accountsOf(value).find(entry => entry.apiKeyEnv === command.ref)
    if (!account) return 'rejected'
    if (command.kind === 'replace-key') {
      const info = await credentials.describe(credentialRef(command.ref))
      if (!info.writable) return 'rejected'
      if (!accountsOf(this.read(connection).value).some(entry => entry.id === account.id && entry.apiKeyEnv === command.ref)) return 'rejected'
      await credentials.set(credentialRef(command.ref), command.key.trim())
      return 'applied'
    }
    if (command.kind === 'remove') {
      let previous: Awaited<ReturnType<AccountCredentials['resolve']>>
      if (ownsAccountCredential(account)) {
        const info = await credentials.describe(credentialRef(command.ref))
        if (info.configured && !info.writable) return 'rejected'
        previous = await credentials.resolve(credentialRef(command.ref))
        if (!accountsOf(this.read(connection).value).some(entry => entry.id === account.id && entry.apiKeyEnv === command.ref)) return 'rejected'
        if (info.configured) await credentials.unset(credentialRef(command.ref))
      }
      try {
        value = this.read(connection).value
        const accounts = accountsOf(value).filter(entry => entry.apiKeyEnv !== command.ref)
        return await this.write(connection, {
          accounts: [...accounts],
          apiKeyEnv: accounts[0]?.apiKeyEnv ?? accountRefOf(value),
          ...(accounts.length > 0 ? syncedPlanPatch(accounts, value.plan) : {}),
        })
      } catch (error) {
        if (previous && this.connection === connection && accountsOf(this.read(connection).value).some(entry => entry.id === account.id && entry.apiKeyEnv === command.ref)) {
          await credentials.set(credentialRef(command.ref), previous.value).catch(() => {
            this.logger.warn('llm-commandcode: could not restore an account credential after a refused removal')
          })
        }
        throw error
      }
    }
    const accounts = [...accountsOf(this.read(connection).value)]
    if (command.kind === 'rename') return this.write(connection, {
      accounts: accounts.map(entry => entry.apiKeyEnv === command.ref ? { ...entry, name: command.name.trim() } : entry),
    })
    if (command.kind === 'set-plan') {
      if (value.accounts?.some(entry => entry.apiKeyEnv === command.ref)) {
        return this.write(connection, {
          accounts: accounts.map(entry => entry.apiKeyEnv === command.ref ? { ...entry, plan: command.plan } : entry),
          ...(command.ref === accountRefOf(value) ? { plan: command.plan } : {}),
        })
      }
      if (value.accounts == null && command.ref === accountRefOf(value)) {
        return this.write(connection, { plan: command.plan })
      }
      return 'rejected'
    }
    if (command.kind === 'select') {
      const next = [...moveAccountFirst(accounts, command.ref)]
      return this.write(connection, {
        accounts: next,
        apiKeyEnv: command.ref,
        ...syncedPlanPatch(next, value.plan),
      })
    }
    const from = accounts.findIndex(entry => entry.apiKeyEnv === command.ref)
    if (from < 0 || command.toIndex >= accounts.length) return 'rejected'
    if (from === command.toIndex) return 'applied'
    const [moved] = accounts.splice(from, 1)
    accounts.splice(command.toIndex, 0, moved!)
    return this.write(connection, {
      accounts,
      apiKeyEnv: accounts[0]!.apiKeyEnv,
      ...syncedPlanPatch(accounts, value.plan),
    })
  }

  settingsChanged(): void { this.settingsGeneration++ }

  capture(): number {
    const config = this.config()
    const signature = JSON.stringify([accountIdentity(config), this.credentialGeneration, this.settingsGeneration])
    if (signature !== this.signature) {
      this.signature = signature
      this.generation++
      this.notice = undefined
      const refs = new Set(accountsOf(config).map(account => account.apiKeyEnv))
      for (const [id, selection] of this.sessions) {
        if (!refs.has(selection.ref)) this.sessions.delete(id)
        else if (selection.notice) delete selection.notice
      }
    }
    return this.generation
  }

  credentialChanged(): void { this.credentialGeneration++; this.capture() }
  lastSwitch(): CcAccountSwitch | undefined { this.capture(); return this.notice }

  sessionAccount(sessionId: string, config = this.config()): CcSessionAccount & { revision: number } {
    this.capture()
    const selected = this.sessions.get(sessionId)
    const ref = selected && accountsOf(config).some(account => account.apiKeyEnv === selected.ref)
      ? selected.ref : accountRefOf(config)
    return {
      ref,
      revision: selected?.revision ?? 0,
      ...(selected?.ref === ref && selected.notice ? { notice: selected.notice } : {}),
    }
  }

  selectSession(sessionId: string, ref: string): CcSessionAccount {
    const config = this.config()
    if (!accountsOf(config).some(account => account.apiKeyEnv === ref)) {
      throw new RemoteError('gateway/bad-request', 'Unknown Command Code account', {})
    }
    this.capture()
    this.sessions.set(sessionId, { ref, revision: ++this.sessionRevision, seq: -1 })
    return { ref }
  }

  removeSession(sessionId: string): void {
    this.sessions.delete(sessionId)
    this.settingsGeneration++
  }

  settle(event: CcAccountSettlement): void {
    if (event.generation !== this.capture()) return
    if (accountIdentity(this.config()) !== accountIdentity(event.config)
      || !accountsOf(this.config()).some(account => account.apiKeyEnv === event.ref)) return
    if (event.sessionId === undefined) {
      if (event.seq < this.latestSeq) return
      this.latestSeq = event.seq
      this.notice = event.notice
      return
    }
    const session = this.sessions.get(event.sessionId)
    const revision = session?.revision ?? 0
    if (event.sessionRevision !== revision || event.seq < (session?.seq ?? -1)) return
    const promote = event.notice && event.notice.reason !== 'rate-limit' && event.config.autoSwitch
    const ref = promote ? event.ref : session?.ref ?? accountRefOf(event.config)
    this.sessions.set(event.sessionId, {
      ref,
      revision: promote && ref !== session?.ref ? ++this.sessionRevision : revision,
      seq: event.seq,
      ...(event.notice ? { notice: event.notice } : {}),
    })
  }
}

export class CcAccountsService extends TypertRemoteService {
  constructor(ctx: Context, private readonly options: { manager: CcAccountManager }) {
    super(ctx, 'commandCodeAccounts')
  }

  execute(command: AccountCommand) {
    return this.options.manager.execute(command)
  }

  readSession(sessionId: string): CcSessionAccount {
    this.requireOwner()
    const { ref, notice } = this.options.manager.sessionAccount(sessionId)
    return { ref, ...(notice ? { notice } : {}) }
  }

  selectSession(sessionId: string, ref: string): CcSessionAccount {
    this.requireOwner()
    return this.options.manager.selectSession(sessionId, ref)
  }

  private requireOwner(): void {
    if (this.ctx.invocation?.peer.principal.kind !== 'owner') {
      throw new RemoteError('gateway/bad-request', 'Command Code session account requires the host owner', {})
    }
  }
}

const USAGE_MAX_BYTES = 1024 * 1024

interface UsageOptions {
  usageEndpointURL: () => string
  proxyURL?: () => string
  transport?: ProxyTransport
  ledger: UsageLedger
  resolveApiKey: (ref?: string) => Promise<string | undefined>
  activeRef?: () => string
  accountRefs?: () => readonly string[]
  lastSwitch?: () => CcAccountSwitch | undefined
}

/**
 * Serves per-account quota from the local precision ledger by default, or from
 * an optional user-configured compatible usage endpoint when `usageEndpointURL`
 * is set. Supports manual Studio window calibration via `calibrate()`.
 */
export class CcUsageService extends TypertRemoteService {
  private readonly identities = new Map<string, { endpoint: string; proxyURL: string; key: string; source: string }>()
  private readonly pending = new Map<string, Promise<CcUsage>>()
  private readonly transport: ProxyTransport

  constructor(ctx: Context, private readonly options: UsageOptions) {
    super(ctx, 'commandCodeUsage')
    this.transport = options.transport ?? new ProxyTransport()
    if (!options.transport) ctx.effect(() => () => this.transport.dispose())
  }

  async read(): Promise<CcUsage> {
    try {
      const usage = await this.readRef(this.options.activeRef?.())
      const lastSwitch = this.options.lastSwitch?.()
      return lastSwitch ? { ...usage, lastSwitch } : usage
    } catch (error) {
      const lastSwitch = this.options.lastSwitch?.()
      if (lastSwitch && error instanceof RemoteError && error.code === 'commandcode/usage-unavailable') {
        throw new RemoteError('commandcode/usage-unavailable', error.message,
          { ...error.details as { retryable: boolean; retainPrevious: boolean; source?: string }, lastSwitch }, { cause: error })
      }
      throw error
    }
  }

  async readAccount(ref: string): Promise<CcUsage> {
    if (!this.options.accountRefs?.().includes(ref)) {
      throw new RemoteError('gateway/bad-request', 'Unknown Command Code account', {})
    }
    return this.readRef(ref)
  }

  async calibrate(raw: UsageCalibrationInput): Promise<CcUsage> {
    const input = parseUsageCalibrationInput(raw)
    if (!this.options.accountRefs?.().includes(input.ref)) {
      throw new RemoteError('gateway/bad-request', 'Unknown Command Code account', {})
    }
    return this.options.ledger.calibrate(input)
  }

  private async readRef(ref?: string): Promise<CcUsage> {
    const accountRef = ref ?? this.options.activeRef?.() ?? ''
    const refs = this.options.accountRefs?.()
    if (refs) for (const saved of this.identities.keys()) {
      if (saved && !refs.includes(saved)) this.identities.delete(saved)
    }

    const customEndpoint = assertOptionalUsageEndpointURL(this.options.usageEndpointURL())
    const ledgerUsage = await this.options.ledger.readUsage(accountRef)
    if (!customEndpoint) {
      // Verify the account still has a usable API key before reporting active quota.
      try {
        const key = await this.options.resolveApiKey(ref)
        if (!key) throw new Error('missing')
      } catch (error: unknown) {
        const missing = error instanceof Error && 'code' in error && error.code === 'MISSING_CREDENTIAL'
        throw new RemoteError('commandcode/usage-unavailable', missing
          ? 'Command Code API key is not configured' : 'Could not resolve the Command Code API key', {
          retryable: !missing, retainPrevious: false,
        }, { cause: error })
      }
      return ledgerUsage
    }

    const proxyURL = assertProxyURL(this.options.proxyURL?.())
    let key: string | undefined
    try {
      key = await this.options.resolveApiKey(ref)
    } catch (error: unknown) {
      this.identities.delete(accountRef)
      const missing = error instanceof Error && 'code' in error && error.code === 'MISSING_CREDENTIAL'
      throw new RemoteError('commandcode/usage-unavailable', missing
        ? 'Command Code API key is not configured' : 'Could not resolve the Command Code API key', {
        retryable: !missing, retainPrevious: false,
      }, { cause: error })
    }
    if (!key) {
      this.identities.delete(accountRef)
      throw new RemoteError('commandcode/usage-unavailable', 'Command Code API key is not configured', {
        retryable: false, retainPrevious: false,
      })
    }

    let identity = this.identities.get(accountRef)
    if (identity?.endpoint !== customEndpoint || identity.proxyURL !== proxyURL || identity.key !== key) {
      identity = { endpoint: customEndpoint, proxyURL, key, source: randomUUID() }
      this.identities.set(accountRef, identity)
    }
    const { source } = identity
    const shared = this.pending.get(source)
    if (shared) return shared
    const pending = this.fetchCustomUsage(customEndpoint, key, source, proxyURL, ledgerUsage, this.transport.forProxy(proxyURL))
    this.pending.set(source, pending)
    try { return await pending } finally { this.pending.delete(source) }
  }

  private async fetchCustomUsage(
    url: string,
    key: string,
    source: string,
    proxyURL: string,
    ledgerFallback: CcUsage,
    fetcher?: typeof globalThis.fetch,
  ): Promise<CcUsage> {
    const endpoint = diagnosticURL(url)
    const signal = AbortSignal.timeout(10_000)
    let result: Awaited<ReturnType<typeof fetchJsonResponse>>
    try {
      result = await fetchJsonResponse(url, {
        headers: { ...attributionHeaders(), Authorization: `Bearer ${key}`, Accept: 'application/json' },
        signal,
        redirect: 'error',
      }, USAGE_MAX_BYTES, 'identity', fetcher,
      response => readUsageError(response, { apiKey: key, baseURL: url, proxyURL, signal }))
    } catch (error: unknown) {
      const invalid = error instanceof SyntaxError || error instanceof RangeError
      const detail = error instanceof SyntaxError ? 'invalid JSON response'
        : error instanceof RangeError ? `response exceeds the ${USAGE_MAX_BYTES} byte limit`
          : transportFailure(error)
      throw new RemoteError('commandcode/usage-unavailable', `Could not read ${endpoint}: ${detail}`, {
        retryable: true, retainPrevious: !invalid, source,
      }, { cause: error })
    }
    const { response, body } = result
    if (!response.ok) {
      const temporary = response.status === 408 || response.status === 429 || response.status >= 500
      const reason = typeof body === 'string' && body ? ` Upstream: ${body}` : ''
      throw new RemoteError('commandcode/usage-unavailable', `Custom usage endpoint unavailable (HTTP ${response.status})${reason}`, {
        retryable: temporary, retainPrevious: temporary, source,
      })
    }
    try {
      const payload = body && typeof body === 'object' && 'usage' in body ? (body as { usage?: unknown }).usage : body
      const parsed = parseCcUsage(payload)
      return {
        ...parsed,
        source,
        dataSource: 'custom',
        ...(parsed.freeDaily ? {} : ledgerFallback.freeDaily ? { freeDaily: ledgerFallback.freeDaily } : {}),
      }
    } catch (error: unknown) {
      throw new RemoteError('commandcode/usage-unavailable', 'Invalid custom usage response', {
        retryable: true, retainPrevious: false, source,
      }, { cause: error })
    }
  }
}
