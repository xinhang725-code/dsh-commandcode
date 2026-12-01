import { describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import LlmService from '@deepseek-ai/dsh-llm'
import * as plugin from '../src/index.ts'
import { FREE_PROVIDER_ID, PROVIDER_ID } from '../src/contracts.ts'
import { startMockGateway } from './support/gateway.ts'

describe('Command Code Cordis plugin lifecycle', () => {
  it('registers main route by default and registers free route only when freeEnabled is true', async () => {
    const gateway = await startMockGateway((req, res) => {
      if (req.path.endsWith('/models')) {
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({
          data: [
            { id: 'recursive/flint-v1.0:free', name: 'Flint', context_length: 200000, supported_endpoints: ['/chat/completions'] },
            { id: 'deepseek/deepseek-v4.1', name: 'DeepSeek V4.1', context_length: 1000000, supported_endpoints: ['/chat/completions'] },
          ],
        }))
        return
      }
      res.writeHead(404)
      res.end()
    })

    vi.stubEnv('COMMAND_CODE_API_KEY', 'cmd-key-lifecycle')

    const ctx1 = new Context()
    await ctx1.plugin(LlmService)
    await ctx1.plugin(plugin, { baseURL: gateway.baseURL, freeBaseURL: gateway.baseURL, freeEnabled: false })
    expect(ctx1.llm.listProviders().map(p => p.id)).toEqual([PROVIDER_ID])
    await ctx1.fiber.dispose()

    const ctx2 = new Context()
    await ctx2.plugin(LlmService)
    await ctx2.plugin(plugin, { baseURL: gateway.baseURL, freeBaseURL: gateway.baseURL, freeEnabled: true })
    expect(ctx2.llm.listProviders().map(p => p.id).sort()).toEqual([PROVIDER_ID, FREE_PROVIDER_ID])
    const freeModels = await ctx2.llm.listModels(FREE_PROVIDER_ID)
    expect(freeModels.map(m => m.id)).toEqual(['recursive/flint-v1.0:free'])
    await ctx2.fiber.dispose()
  })
})
