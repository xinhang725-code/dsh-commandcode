import { describe, expect, it, vi } from 'vitest'
import { createUserMessage } from '@deepseek-ai/dsh-llm'
import { PlainConfig } from '../src/config.ts'
import { CommandCodeAdapter } from '../src/adapter.ts'
import { UsageLedger } from '../src/usage-ledger.ts'
import { FREE_PROVIDER_ID, PROVIDER_ID } from '../src/contracts.ts'
import { startMockGateway, writeAnthropicSse, writeOpenAiSse } from './support/gateway.ts'

const resolveEnvKey = async (config: { apiKeyEnv: string }): Promise<string | undefined> => process.env[config.apiKeyEnv]

describe('CommandCodeAdapter streaming, ZDR, free route & failover', () => {
  it('streams OpenAI completions, Anthropic messages, sends x-cmd-zdr: 1, and records ledger usage', async () => {
    const gateway = await startMockGateway((req, res) => {
      if (req.path === '/provider/v1/models') {
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({
          data: [
            { id: 'recursive/flint-v1.0:free', name: 'Flint v1.0 (Free)', context_length: 200000, supported_endpoints: ['/chat/completions'] },
            { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', context_length: 200000, supported_endpoints: ['/messages'] },
          ],
        }))
        return
      }
      if (req.path === '/provider/v1/chat/completions') {
        writeOpenAiSse(res, 'free-hello')
        return
      }
      if (req.path.startsWith('/provider/messages') || req.path.startsWith('/provider/v1/messages')) {
        writeAnthropicSse(res, 'claude-hello')
        return
      }
      res.writeHead(404)
      res.end()
    })

    vi.stubEnv('TEST_CC_KEY', 'cmd-key-1')
    const ledger = new UsageLedger()
    const config = PlainConfig({
      apiKeyEnv: 'TEST_CC_KEY',
      baseURL: gateway.baseURL,
      freeBaseURL: gateway.baseURL,
      freeEnabled: true,
      zdrEnabled: true,
    })

    const onUsageRecorded = (record: Parameters<UsageLedger['record']>[0]) => { void ledger.record(record) }
    const mainAdapter = new CommandCodeAdapter({ config: () => config, source: 'main', onUsageRecorded, resolveApiKey: resolveEnvKey })
    const freeAdapter = new CommandCodeAdapter({ config: () => config, source: 'free', onUsageRecorded, resolveApiKey: resolveEnvKey })

    try {
      const freeModels = await freeAdapter.listModels(FREE_PROVIDER_ID)
      expect(freeModels.map(m => m.id)).toEqual(['recursive/flint-v1.0:free'])

      const freeChunks = []
      for await (const chunk of freeAdapter.stream({
        provider: FREE_PROVIDER_ID,
        model: 'recursive/flint-v1.0:free',
        messages: [createUserMessage({ content: [{ type: 'text', text: 'hi free' }], source: { kind: 'plugin', plugin: 'test' } })],
      })) freeChunks.push(chunk)
      expect(freeChunks.some(chunk => chunk.type === 'text-delta' && chunk.text === 'free-hello')).toBe(true)

      const claudeChunks = []
      for await (const chunk of mainAdapter.stream({
        provider: PROVIDER_ID,
        model: 'claude-sonnet-4-6',
        messages: [createUserMessage({ content: [{ type: 'text', text: 'hi claude' }], source: { kind: 'plugin', plugin: 'test' } })],
      })) claudeChunks.push(chunk)
      expect(claudeChunks.some(chunk => chunk.type === 'text-delta' && chunk.text === 'claude-hello'), JSON.stringify({ claudeChunks, paths: gateway.requests.map(r => r.path) })).toBe(true)

      const chatReq = gateway.requests.find(r => r.path === '/provider/v1/chat/completions')
      expect(chatReq?.headers.authorization).toBe('Bearer cmd-key-1')
      expect(chatReq?.headers['x-cmd-zdr']).toBe('1')
      expect(chatReq?.headers['user-agent']).toMatch(/^deepseek-harness\//)

      const msgReq = gateway.requests.find(r => r.path.startsWith('/provider/v1/messages'))
      expect(msgReq?.headers['x-cmd-zdr']).toBe('1')

      await new Promise(resolve => setTimeout(resolve, 50))
      const usage = await ledger.readUsage('TEST_CC_KEY')
      expect(usage.freeDaily?.used).toBe(1)
    } finally {
      await mainAdapter.dispose()
      await freeAdapter.dispose()
    }
  })

  it('fails over pre-output to backup account when primary account hits rate limit', async () => {
    const gateway = await startMockGateway((req, res) => {
      if (req.path.endsWith('/models')) {
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({
          data: [{ id: 'recursive/flint-v1.0:free', name: 'Flint', context_length: 200000, supported_endpoints: ['/chat/completions'] }],
        }))
        return
      }
      if (req.headers.authorization === 'Bearer key-primary') {
        res.writeHead(429, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ error: { type: 'rate_limit_error', message: 'Daily limit reached' } }))
        return
      }
      writeOpenAiSse(res, 'backup-served')
    })

    vi.stubEnv('ACC_PRIMARY', 'key-primary')
    vi.stubEnv('ACC_BACKUP', 'key-backup')
    const ledger = new UsageLedger()
    const config = PlainConfig({
      apiKeyEnv: 'ACC_PRIMARY',
      accounts: [
        { id: 'p1', name: 'Primary', apiKeyEnv: 'ACC_PRIMARY', plan: 'goat' },
        { id: 'b1', name: 'Backup', apiKeyEnv: 'ACC_BACKUP', plan: 'pro' },
      ],
      autoSwitch: true,
      baseURL: gateway.baseURL,
      freeBaseURL: gateway.baseURL,
      freeEnabled: true,
    })

    const adapter = new CommandCodeAdapter({ config: () => config, source: 'free', resolveApiKey: resolveEnvKey })
    try {
      const chunks = []
      for await (const chunk of adapter.stream({
        provider: FREE_PROVIDER_ID,
        model: 'recursive/flint-v1.0:free',
        messages: [createUserMessage({ content: [{ type: 'text', text: 'hello' }], source: { kind: 'plugin', plugin: 'test' } })],
        sessionId: 'failover-session',
      })) chunks.push(chunk)

      expect(chunks.some(chunk => chunk.type === 'text-delta' && chunk.text === 'backup-served')).toBe(true)
    } finally {
      await adapter.dispose()
    }
  })
})
