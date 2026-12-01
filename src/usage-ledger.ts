/**
 * Persistent Host-side local precision usage ledger for Command Code.
 *
 * Command Code's official Provider API includes exact token usage on every
 * streamed completion, while exposing no public REST endpoint for live rolling
 * quota or CSV billing exports. This ledger records every completed request per
 * account, tracks Command Code's rolling 5-hour / 7-day / monthly windows and
 * daily 1,000-request `:free` quota, supports manual Studio calibration, and
 * powers both the live UsagePill and the 90-day Analytics dashboard + CSV export.
 */
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import {
  FREE_DAILY_REQUEST_LIMIT,
  type AnalyticsExport,
  type AnalyticsQuery,
  type AnalyticsRange,
  type AnalyticsReport,
  type AnalyticsTotals,
  type CcPlan,
  type CcUsage,
  type UsageCalibrationInput,
} from './contracts.ts'
import { CC_PLAN_SPECS } from './quota-estimate.ts'

const DAY_MS = 86_400_000
const FIVE_HOURS_MS = 5 * 3_600_000
const SEVEN_DAYS_MS = 7 * DAY_MS
const THIRTY_DAYS_MS = 30 * DAY_MS
const MAX_RETENTION_DAYS = 120
const MICRO_CENTS_PER_USD = 100_000_000

const TOTAL_FIELDS: readonly (keyof AnalyticsTotals)[] = [
  'requests', 'inputTokens', 'outputTokens', 'cacheReadTokens',
  'cacheWrite5mTokens', 'cacheWrite1hTokens', 'cacheWriteTokens', 'tokens', 'costMicroCents',
]

export interface UsageLedgerRecord {
  accountRef: string
  provider: string
  model: string
  isFree: boolean
  plan: CcPlan
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  /** Dollar cost of this request (0 for `:free` models). */
  costUsd: number
  /** Model's monthly allowance under `plan` used to convert USD into shared pool % share. */
  modelMonthlyUsd?: number
  atMs?: number
}

interface StoredWindowState {
  startedAtMs: number
  resetsAtMs: number
  /** Accumulated percentage of this window consumed (0..100+, clamped at display). */
  percent: number
}

interface StoredFreeDaily {
  day: string
  used: number
}

interface StoredDayRow {
  day: string
  provider: string
  model: string
  requests: string
  inputTokens: string
  outputTokens: string
  cacheReadTokens: string
  cacheWrite5mTokens: string
  cacheWrite1hTokens: string
  costMicroCents: string
}

interface StoredAccountLedger {
  source: string
  calibratedAt?: number
  rolling?: StoredWindowState
  weekly?: StoredWindowState
  monthly?: StoredWindowState
  freeDaily?: StoredFreeDaily
  rows: StoredDayRow[]
}

interface StoredLedgerDocument {
  version: 1
  accounts: Record<string, StoredAccountLedger>
}

export function ledgerFilePath(): string {
  return resolve(process.env.DSH_HOME?.trim() || join(homedir(), '.dsh'), 'cache', 'dsh-commandcode', 'usage-ledger.json')
}

function utcDay(nowMs: number): string {
  return new Date(nowMs).toISOString().slice(0, 10)
}

function nextUtcMidnightIso(nowMs: number): string {
  const d = new Date(nowMs)
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1)).toISOString()
}

function roundPercent(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value * 10) / 10))
}

function nonNegInt(value: number): bigint {
  return BigInt(Math.max(0, Math.floor(Number.isFinite(value) ? value : 0)))
}

function usdToMicroCents(usd: number): bigint {
  if (!Number.isFinite(usd) || usd <= 0) return 0n
  return BigInt(Math.round(usd * MICRO_CENTS_PER_USD))
}

type BigTotals = Record<keyof AnalyticsTotals, bigint>

function zeroBigTotals(): BigTotals {
  return {
    requests: 0n, inputTokens: 0n, outputTokens: 0n, cacheReadTokens: 0n,
    cacheWrite5mTokens: 0n, cacheWrite1hTokens: 0n, cacheWriteTokens: 0n, tokens: 0n, costMicroCents: 0n,
  }
}

function addBigTotals(target: BigTotals, value: BigTotals): void {
  for (const field of TOTAL_FIELDS) target[field] += value[field]
}

function toStringTotals(value: BigTotals): AnalyticsTotals {
  return Object.fromEntries(TOTAL_FIELDS.map(field => [field, value[field].toString()])) as unknown as AnalyticsTotals
}

function rowTotals(row: StoredDayRow): BigTotals {
  const inputTokens = BigInt(row.inputTokens)
  const outputTokens = BigInt(row.outputTokens)
  const cacheReadTokens = BigInt(row.cacheReadTokens)
  const cacheWrite5mTokens = BigInt(row.cacheWrite5mTokens)
  const cacheWrite1hTokens = BigInt(row.cacheWrite1hTokens)
  const cacheWriteTokens = cacheWrite5mTokens + cacheWrite1hTokens
  return {
    requests: BigInt(row.requests),
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWrite5mTokens,
    cacheWrite1hTokens,
    cacheWriteTokens,
    tokens: inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens,
    costMicroCents: BigInt(row.costMicroCents),
  }
}

function rangeOf(period: AnalyticsRange, nowMs: number): { from: number; to: number } {
  const days = period === 'today' ? 1 : Number(period.slice(0, -1))
  return { from: Math.floor(nowMs / DAY_MS) * DAY_MS - (days - 1) * DAY_MS, to: nowMs }
}

function encodeCsv(rows: readonly (readonly string[])[]): string {
  return rows.map(row => row.map(value => /[",\r\n]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value).join(',')).join('\r\n') + '\r\n'
}

const CSV_HEADER = [
  'day', 'account_ref', 'provider', 'model', 'requests',
  'input_tokens', 'output_tokens', 'cache_read_tokens',
  'cache_write_5m_tokens', 'cache_write_1h_tokens', 'cost_micro_cents', 'cost_usd',
] as const

export class UsageLedger {
  private doc: StoredLedgerDocument = { version: 1, accounts: {} }
  private loaded: Promise<void> | undefined
  private writeQueue: Promise<void> = Promise.resolve()

  constructor(
    private readonly path: () => string = ledgerFilePath,
    private readonly now: () => number = () => Date.now(),
  ) {}

  private async ensureLoaded(): Promise<void> {
    this.loaded ??= this.loadFromDisk()
    await this.loaded
  }

  private async loadFromDisk(): Promise<void> {
    try {
      const raw = await readFile(this.path(), 'utf8')
      const parsed = JSON.parse(raw) as Partial<StoredLedgerDocument>
      if (parsed && parsed.version === 1 && parsed.accounts && typeof parsed.accounts === 'object' && !Array.isArray(parsed.accounts)) {
        this.doc = { version: 1, accounts: parsed.accounts }
      }
    } catch { /* Fresh ledger on missing/corrupt file. */ }
  }

  private persist(): Promise<void> {
    const file = this.path()
    const payload = JSON.stringify(this.doc)
    const run = this.writeQueue.then(async () => {
      const tmp = `${file}.tmp-${process.pid}-${randomUUID()}`
      try {
        await mkdir(dirname(file), { recursive: true })
        await writeFile(tmp, payload, { flag: 'wx', mode: 0o600 })
        await rename(tmp, file)
      } catch { /* Disk persistence is best-effort; in-memory ledger stays accurate. */ }
      finally { await rm(tmp, { force: true }).catch(() => {}) }
    })
    this.writeQueue = run.catch(() => {})
    return run
  }

  private ensureAccount(ref: string): StoredAccountLedger {
    let entry = this.doc.accounts[ref]
    if (!entry) {
      entry = { source: `ledger:${randomUUID()}`, rows: [] }
      this.doc.accounts[ref] = entry
    }
    return entry
  }

  private advanceWindow(window: StoredWindowState | undefined, durationMs: number, nowMs: number): StoredWindowState | undefined {
    if (!window) return undefined
    if (nowMs >= window.resetsAtMs) return undefined
    return window
  }

  private pruneOldRows(entry: StoredAccountLedger, nowMs: number): void {
    const cutoff = utcDay(nowMs - MAX_RETENTION_DAYS * DAY_MS)
    if (entry.rows.length > 0 && entry.rows.some(row => row.day < cutoff)) {
      entry.rows = entry.rows.filter(row => row.day >= cutoff)
    }
  }

  /** Record one completed inference turn (paid or `:free`) and persist asynchronously. */
  async record(input: UsageLedgerRecord): Promise<void> {
    await this.ensureLoaded()
    const nowMs = input.atMs ?? this.now()
    const entry = this.ensureAccount(input.accountRef)
    const day = utcDay(nowMs)

    const inputTokens = nonNegInt(input.inputTokens)
    const outputTokens = nonNegInt(input.outputTokens)
    const cacheReadTokens = nonNegInt(input.cacheReadTokens)
    const cacheWriteTokens = nonNegInt(input.cacheWriteTokens)
    const costMicroCents = input.isFree ? 0n : usdToMicroCents(input.costUsd)

    let row = entry.rows.find(item => item.day === day && item.provider === input.provider && item.model === input.model)
    if (!row) {
      row = {
        day,
        provider: input.provider,
        model: input.model,
        requests: '0',
        inputTokens: '0',
        outputTokens: '0',
        cacheReadTokens: '0',
        cacheWrite5mTokens: '0',
        cacheWrite1hTokens: '0',
        costMicroCents: '0',
      }
      entry.rows.push(row)
    }
    row.requests = (BigInt(row.requests) + 1n).toString()
    row.inputTokens = (BigInt(row.inputTokens) + inputTokens).toString()
    row.outputTokens = (BigInt(row.outputTokens) + outputTokens).toString()
    row.cacheReadTokens = (BigInt(row.cacheReadTokens) + cacheReadTokens).toString()
    row.cacheWrite5mTokens = (BigInt(row.cacheWrite5mTokens) + cacheWriteTokens).toString()
    row.costMicroCents = (BigInt(row.costMicroCents) + costMicroCents).toString()

    if (input.isFree) {
      if (!entry.freeDaily || entry.freeDaily.day !== day) {
        entry.freeDaily = { day, used: 1 }
      } else {
        entry.freeDaily.used += 1
      }
    } else if (input.costUsd > 0) {
      const spec = CC_PLAN_SPECS[input.plan]
      const monthlyUsd = input.modelMonthlyUsd && input.modelMonthlyUsd > 0 ? input.modelMonthlyUsd : spec.monthlyDefaultUsd
      const monthlyDeltaPct = (input.costUsd / monthlyUsd) * 100
      const rollingDeltaPct = spec.hasRollingCaps ? (input.costUsd / (monthlyUsd * spec.rollingShare)) * 100 : monthlyDeltaPct
      const weeklyDeltaPct = spec.hasRollingCaps ? (input.costUsd / (monthlyUsd * spec.weeklyShare)) * 100 : monthlyDeltaPct

      entry.rolling = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs) ?? {
        startedAtMs: nowMs, resetsAtMs: nowMs + FIVE_HOURS_MS, percent: 0,
      }
      entry.rolling.percent = Math.min(100, entry.rolling.percent + rollingDeltaPct)

      entry.weekly = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs) ?? {
        startedAtMs: nowMs, resetsAtMs: nowMs + SEVEN_DAYS_MS, percent: 0,
      }
      entry.weekly.percent = Math.min(100, entry.weekly.percent + weeklyDeltaPct)

      entry.monthly = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs) ?? {
        startedAtMs: nowMs, resetsAtMs: nowMs + THIRTY_DAYS_MS, percent: 0,
      }
      entry.monthly.percent = Math.min(100, entry.monthly.percent + monthlyDeltaPct)
    }

    this.pruneOldRows(entry, nowMs)
    await this.persist()
  }

  /** Manually calibrate or reset one account's windows to align with Command Code Studio. */
  async calibrate(input: UsageCalibrationInput): Promise<CcUsage> {
    await this.ensureLoaded()
    const nowMs = this.now()
    const entry = this.ensureAccount(input.ref)
    const day = utcDay(nowMs)
    if (input.resetWindows) {
      entry.rolling = { startedAtMs: nowMs, resetsAtMs: nowMs + FIVE_HOURS_MS, percent: 0 }
      entry.weekly = { startedAtMs: nowMs, resetsAtMs: nowMs + SEVEN_DAYS_MS, percent: 0 }
      entry.monthly = { startedAtMs: nowMs, resetsAtMs: nowMs + THIRTY_DAYS_MS, percent: 0 }
      entry.freeDaily = { day, used: 0 }
    }
    if (input.rollingPercent !== undefined) {
      const existing = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs)
      entry.rolling = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + FIVE_HOURS_MS,
        percent: input.rollingPercent,
      }
    }
    if (input.weeklyPercent !== undefined) {
      const existing = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs)
      entry.weekly = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + SEVEN_DAYS_MS,
        percent: input.weeklyPercent,
      }
    }
    if (input.monthlyPercent !== undefined) {
      const existing = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs)
      entry.monthly = {
        startedAtMs: existing?.startedAtMs ?? nowMs,
        resetsAtMs: existing?.resetsAtMs ?? nowMs + THIRTY_DAYS_MS,
        percent: input.monthlyPercent,
      }
    }
    if (input.freeDailyUsed !== undefined) {
      entry.freeDaily = { day, used: input.freeDailyUsed }
    }
    entry.calibratedAt = nowMs
    await this.persist()
    return this.buildUsage(entry, nowMs)
  }

  /** Read live ledger usage snapshot for one account. */
  async readUsage(accountRef: string): Promise<CcUsage> {
    await this.ensureLoaded()
    const nowMs = this.now()
    const entry = this.ensureAccount(accountRef)
    return this.buildUsage(entry, nowMs)
  }

  /** Return today's `:free` request count for one account (used for free-pool rotation). */
  async readFreeDailyCount(accountRef: string): Promise<number> {
    await this.ensureLoaded()
    const entry = this.doc.accounts[accountRef]
    if (!entry?.freeDaily) return 0
    return entry.freeDaily.day === utcDay(this.now()) ? entry.freeDaily.used : 0
  }

  private buildUsage(entry: StoredAccountLedger, nowMs: number): CcUsage {
    const rolling = this.advanceWindow(entry.rolling, FIVE_HOURS_MS, nowMs)
    const weekly = this.advanceWindow(entry.weekly, SEVEN_DAYS_MS, nowMs)
    const monthly = this.advanceWindow(entry.monthly, THIRTY_DAYS_MS, nowMs)
    const today = utcDay(nowMs)
    const freeUsed = entry.freeDaily && entry.freeDaily.day === today ? entry.freeDaily.used : 0

    const windowView = (state: StoredWindowState | undefined, fallbackDurationMs: number): CcUsage['rolling'] => {
      const percent = roundPercent(state?.percent ?? 0)
      return {
        status: percent >= 100 ? 'rate-limited' : 'ok',
        percent,
        resetsAt: new Date(state?.resetsAtMs ?? (nowMs + fallbackDurationMs)).toISOString(),
      }
    }

    return {
      source: entry.source,
      dataSource: 'ledger',
      ...(entry.calibratedAt === undefined ? {} : { calibratedAt: entry.calibratedAt }),
      rolling: windowView(rolling, FIVE_HOURS_MS),
      weekly: windowView(weekly, SEVEN_DAYS_MS),
      monthly: windowView(monthly, THIRTY_DAYS_MS),
      freeDaily: {
        status: freeUsed >= FREE_DAILY_REQUEST_LIMIT ? 'rate-limited' : 'ok',
        used: freeUsed,
        limit: FREE_DAILY_REQUEST_LIMIT,
        resetsAt: nextUtcMidnightIso(nowMs),
      },
    }
  }

  /** Build exact UTC analytics report (`today`, `7d`, `30d`, `90d`) for one account. */
  async readAnalytics(query: AnalyticsQuery): Promise<AnalyticsReport> {
    await this.ensureLoaded()
    const nowMs = this.now()
    const entry = this.ensureAccount(query.accountRef)
    const range = rangeOf(query.range, nowMs)
    const fromDay = utcDay(range.from)
    const toDay = utcDay(range.to)

    const totals = zeroBigTotals()
    const models = new Map<string, { provider: string; model: string; totals: BigTotals }>()
    const days = new Map<string, BigTotals>()
    for (let t = range.from; t <= Math.floor(range.to / DAY_MS) * DAY_MS; t += DAY_MS) {
      days.set(utcDay(t), zeroBigTotals())
    }

    for (const row of entry.rows) {
      if (row.day < fromDay || row.day > toDay) continue
      const rt = rowTotals(row)
      addBigTotals(totals, rt)
      const dayBucket = days.get(row.day)
      if (dayBucket) addBigTotals(dayBucket, rt)
      const key = JSON.stringify([row.provider, row.model])
      let modelBucket = models.get(key)
      if (!modelBucket) {
        modelBucket = { provider: row.provider, model: row.model, totals: zeroBigTotals() }
        models.set(key, modelBucket)
      }
      addBigTotals(modelBucket.totals, rt)
    }

    return {
      accountRef: query.accountRef,
      source: entry.source,
      generatedAt: nowMs,
      period: query.range,
      range,
      timeZone: 'UTC',
      totals: toStringTotals(totals),
      byModel: [...models.values()]
        .sort((a, b) => a.totals.costMicroCents > b.totals.costMicroCents ? -1
          : a.totals.costMicroCents < b.totals.costMicroCents ? 1
            : a.totals.tokens > b.totals.tokens ? -1
              : a.totals.tokens < b.totals.tokens ? 1
                : a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model))
        .map(item => ({ provider: item.provider, model: item.model, ...toStringTotals(item.totals) })),
      byDay: [...days].map(([day, value]) => ({ day, ...toStringTotals(value) })),
    }
  }

  /** Export account usage in RFC 4180 CSV format for the requested UTC range. */
  async exportCsv(query: AnalyticsQuery): Promise<AnalyticsExport> {
    await this.ensureLoaded()
    const nowMs = this.now()
    const entry = this.ensureAccount(query.accountRef)
    const range = rangeOf(query.range, nowMs)
    const fromDay = utcDay(range.from)
    const toDay = utcDay(range.to)
    const filtered = entry.rows
      .filter(row => row.day >= fromDay && row.day <= toDay)
      .sort((a, b) => a.day.localeCompare(b.day) || a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model))
      .map(row => {
        const usd = (Number(BigInt(row.costMicroCents)) / MICRO_CENTS_PER_USD).toFixed(6)
        return [
          row.day, query.accountRef, row.provider, row.model, row.requests,
          row.inputTokens, row.outputTokens, row.cacheReadTokens,
          row.cacheWrite5mTokens, row.cacheWrite1hTokens, row.costMicroCents, usd,
        ]
      })
    return {
      filename: `commandcode-usage-${query.range}-${utcDay(nowMs)}.csv`,
      csv: encodeCsv([[...CSV_HEADER], ...filtered]),
    }
  }

  /** Remove stored rows for deleted accounts. */
  async forgetAccount(ref: string): Promise<void> {
    await this.ensureLoaded()
    if (!Object.hasOwn(this.doc.accounts, ref)) return
    delete this.doc.accounts[ref]
    await this.persist()
  }
}
