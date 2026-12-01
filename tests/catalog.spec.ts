import { describe, expect, it } from 'vitest'
import { CommandCodeCatalog, probeGatewayEndpoint, readModelDirectory, reasoningBudgetRange } from '../src/catalog.ts'
import { startMockGateway } from './support/gateway.ts'

describe('Command Code catalog discovery & protocol routing', () => {
  it('routes Claude to anthropic-messages (stripping /v1), GPT to openai-responses, and open/:free models to openai-completions', () => {
    const parsed = readModelDirectory({
      data: [
        { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', context_length: 200000, supported_endpoints: ['/messages'] },
        { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5', context_length: 200000, supported_endpoints: ['/messages'] },
        { id: 'gpt-5.4', name: 'GPT-5.4', context_length: 400000, supported_endpoints: ['/chat/completions', '/responses'] },
        { id: 'recursive/flint-v1.0:free', name: 'Flint v1.0 (Free)', context_length: 200000, supported_endpoints: ['/chat/completions', '/responses'] },
        { id: 'deepseek/deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash', context_length: 1000000, supported_endpoints: ['/chat/completions', '/responses', '/messages'] },
      ],
    }, 'https://api.commandcode.ai/provider/v1', 'main')

    const claude = parsed.models.get('claude-sonnet-4-6')
    expect(claude?.api).toBe('anthropic-messages')
    expect(claude?.baseUrl).toBe('https://api.commandcode.ai/provider')
    expect(claude?.reasoning).toBe(true)
    expect((claude?.compat as { forceAdaptiveThinking?: boolean } | undefined)?.forceAdaptiveThinking).toBe(true)

    const claude45 = parsed.models.get('claude-sonnet-4-5')
    expect(claude45 ? reasoningBudgetRange(claude45) : undefined).toBeDefined()

    const gpt = parsed.models.get('gpt-5.4')
    expect(gpt?.api).toBe('openai-responses')
    expect(gpt?.baseUrl).toBe('https://api.commandcode.ai/provider/v1')

    const flint = parsed.models.get('recursive/flint-v1.0:free')
    expect(flint?.api).toBe('openai-completions')
    expect(flint?.cost.input).toBe(0)
    expect(flint?.cost.output).toBe(0)

    const ds = parsed.models.get('deepseek/deepseek-v4.1-flash')
    expect(ds?.api).toBe('openai-completions')
    expect(ds?.multipliers?.length).toBeGreaterThan(0)
  })

  it('filters free source strictly to :free / zero-price models', () => {
    const parsed = readModelDirectory({
      data: [
        { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', supported_endpoints: ['/messages'] },
        { id: 'recursive/flint-v1.0:free', name: 'Flint v1.0 (Free)', supported_endpoints: ['/chat/completions'] },
        { id: 'stealth/glyph-cluster:free', name: 'Glyph Cluster (Free)', supported_endpoints: ['/chat/completions'] },
      ],
    }, 'https://api.commandcode.ai/provider/v1', 'free')

    expect([...parsed.models.keys()]).toEqual(['recursive/flint-v1.0:free', 'stealth/glyph-cluster:free'])
  })

  it('revalidates via ETag (304) and supports keyless gateway probing', async () => {
    let etagCalls = 0
    const gateway = await startMockGateway((req, res) => {
      if (req.path.endsWith('/models')) {
        if (req.headers['if-none-match'] === '"v1"') {
          etagCalls += 1
          res.writeHead(304)
          res.end()
          return
        }
        res.writeHead(200, { 'content-type': 'application/json', etag: '"v1"' })
        res.end(JSON.stringify({
          data: [
            { id: 'recursive/flint-v1.0:free', name: 'Flint v1.0 (Free)', context_length: 200000, supported_endpoints: ['/chat/completions'] },
          ],
        }))
        return
      }
      res.writeHead(404)
      res.end()
    })

    const catalog = new CommandCodeCatalog(gateway.baseURL, 60_000, undefined, undefined, undefined, undefined, undefined, 'main')
    const first = await catalog.snapshot(true)
    expect(first.models.size).toBe(1)

    const second = await catalog.snapshot(true)
    expect(second.models.size).toBe(1)
    expect(etagCalls).toBe(1)

    const probe = await probeGatewayEndpoint(gateway.baseURL, 'main')
    expect(probe.ok).toBe(true)
    expect(probe.modelCount).toBe(1)
    expect(gateway.requests.every(req => req.headers.authorization === undefined)).toBe(true)
  })
})
