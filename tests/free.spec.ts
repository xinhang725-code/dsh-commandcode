import { describe, expect, it, vi } from 'vitest'
import { FreeChannelState } from '../src/free-channel.ts'
import { classifyFreeGatewayError, retryAfterDeadline } from '../src/free-policy.ts'
import { freeReusesSavedKeys } from '../src/adapter.ts'

describe('Free channel policy, cooldown & key reuse', () => {
  it('classifies free daily quota, generic rate limit, access denied, and preserves account errors', () => {
    expect(classifyFreeGatewayError(429, 'Daily free limit reached')).toBe('FREE_QUOTA')
    expect(classifyFreeGatewayError(429, 'Too many requests')).toBe('FREE_RATE_LIMIT')
    expect(classifyFreeGatewayError(403, 'Access denied')).toBe('FREE_ACCESS_DENIED')
    expect(classifyFreeGatewayError(401, 'Unauthorized')).toBeUndefined()
    expect(classifyFreeGatewayError(400, 'Unknown model')).toBeUndefined()
  })

  it('parses Retry-After in delta-seconds and HTTP-date form', () => {
    const now = 1_700_000_000_000
    expect(retryAfterDeadline('120', now)).toBe(now + 120_000)
    expect(retryAfterDeadline('1', now)).toBe(now + 1_000)
    const future = new Date(now + 180_000).toUTCString()
    expect(retryAfterDeadline(future, now)).toBe(now + 180_000)
    expect(retryAfterDeadline(null, now)).toBeUndefined()
  })

  it('isolates passive cooldown by free network scope', () => {
    vi.useFakeTimers()
    vi.setSystemTime(1_000_000)
    const state = new FreeChannelState()
    const netA = { freeBaseURL: 'https://api.commandcode.ai/provider/v1', proxyURL: '' }
    const netB = { freeBaseURL: 'https://custom.commandcode.example/v1', proxyURL: '' }

    const ticket = state.begin(netA)
    state.finish(ticket, { outcome: 'error', code: 'FREE_RATE_LIMIT', retryAt: 1_000_000 + 120_000 })
    expect(state.cooldownUntil(netA)).toBe(1_120_000)
    expect(state.cooldownUntil(netB)).toBeUndefined()
    expect(() => state.assertReady(netA)).toThrow(/cooling down/)

    vi.advanceTimersByTime(120_000)
    expect(state.cooldownUntil(netA)).toBeUndefined()
    expect(() => state.assertReady(netA)).not.toThrow()
  })

  it('reuses saved keys on official api.commandcode.ai or matching baseURL origin', () => {
    expect(freeReusesSavedKeys({ baseURL: 'https://api.commandcode.ai/provider/v1', freeBaseURL: 'https://api.commandcode.ai/provider/v1' })).toBe(true)
    expect(freeReusesSavedKeys({ baseURL: 'http://127.0.0.1:4123/provider/v1', freeBaseURL: 'http://127.0.0.1:4123/free' })).toBe(true)
    expect(freeReusesSavedKeys({ baseURL: 'https://api.commandcode.ai/provider/v1', freeBaseURL: 'https://untrusted.example.com/v1' })).toBe(false)
  })
})
