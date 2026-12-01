import { describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import Loader from '@deepseek-ai/cordis-plugin-loader'
import LlmService from '@deepseek-ai/dsh-llm'
import * as plugin from '../src/index.ts'
import {
  DEFAULT_ACCOUNT_REF,
  DEFAULT_BASE_URL,
  DEFAULT_FREE_BASE_URL,
  FREE_PROVIDER_ID,
  PROFILE_ENTRY_ID,
  PROVIDER_ID,
} from '../src/contracts.ts'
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
    const fiber1 = ctx1.plugin(plugin, { baseURL: gateway.baseURL, freeBaseURL: gateway.baseURL, freeEnabled: false })
    await fiber1
    expect(ctx1.llm.listProviders().map(p => p.id)).toEqual([PROVIDER_ID])
    expect(ctx1.llm.listConfigurableProviders()).toEqual([{
      provider: PROVIDER_ID,
      displayName: 'Command Code',
      settingsNs: PROFILE_ENTRY_ID,
      settingsPath: [],
      declared: false,
      defaultBaseURL: DEFAULT_BASE_URL,
      nativeAuth: { env: [DEFAULT_ACCOUNT_REF, 'CMD_API_KEY'], oauth: false },
    }])
    const discovered = await ctx1.llm.discoverModels(PROFILE_ENTRY_ID, { provider: PROVIDER_ID })
    expect(discovered.map(m => m.id)).toEqual(['recursive/flint-v1.0:free', 'deepseek/deepseek-v4.1'])
    await fiber1.dispose()
    expect(ctx1.llm.listConfigurableProviders()).toEqual([])
    await ctx1.fiber.dispose()

    const ctx2 = new Context()
    await ctx2.plugin(LlmService)
    const fiber2 = ctx2.plugin(plugin, { baseURL: gateway.baseURL, freeBaseURL: gateway.baseURL, freeEnabled: true })
    await fiber2
    expect(ctx2.llm.listProviders().map(p => p.id).sort()).toEqual([PROVIDER_ID, FREE_PROVIDER_ID])
    expect(ctx2.llm.listConfigurableProviders()).toEqual([
      {
        provider: PROVIDER_ID,
        displayName: 'Command Code',
        settingsNs: PROFILE_ENTRY_ID,
        settingsPath: [],
        declared: false,
        defaultBaseURL: DEFAULT_BASE_URL,
        nativeAuth: { env: [DEFAULT_ACCOUNT_REF, 'CMD_API_KEY'], oauth: false },
      },
      {
        provider: FREE_PROVIDER_ID,
        displayName: 'Command Code Free',
        settingsNs: PROFILE_ENTRY_ID,
        settingsPath: [],
        declared: false,
        defaultBaseURL: DEFAULT_FREE_BASE_URL,
        nativeAuth: { env: [DEFAULT_ACCOUNT_REF, 'CMD_API_KEY'], oauth: false },
      },
    ])
    const freeModels = await ctx2.llm.listModels(FREE_PROVIDER_ID)
    expect(freeModels.map(m => m.id)).toEqual(['recursive/flint-v1.0:free'])
    await fiber2.dispose()
    expect(ctx2.llm.listConfigurableProviders()).toEqual([])
    await ctx2.fiber.dispose()
  })

  it('declares configurable provider even without API key and binds settingsNs to the Loader entry id', async () => {
    vi.stubEnv('COMMAND_CODE_API_KEY', '')
    vi.stubEnv('CMD_API_KEY', '')

    const ctx = new Context()
    await ctx.plugin(Loader)
    await ctx.plugin(LlmService)
    const fiber = ctx.plugin(plugin, { freeEnabled: false })
    await fiber
    // Direct mount without Loader entry falls back to PROFILE_ENTRY_ID.
    expect(ctx.llm.listProviders()).toEqual([])
    expect(ctx.llm.listConfigurableProviders().map(entry => [entry.provider, entry.settingsNs])).toEqual([
      [PROVIDER_ID, PROFILE_ENTRY_ID],
    ])
    await fiber.dispose()
    expect(ctx.llm.listConfigurableProviders()).toEqual([])
    await ctx.fiber.dispose()
  })
})
