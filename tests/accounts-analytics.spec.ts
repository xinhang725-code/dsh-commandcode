import { describe, expect, it } from 'vitest'
import { accountFallback, gatewayKeyRejectionTtlMs, DEFAULT_RATE_LIMIT_KEY_TTL_MS, REJECTED_KEY_TTL_MS } from '../src/accounts.ts'

describe('Account fallback rules & rejection TTL', () => {
  it('only triggers pre-output fallback on rate-limit, quota, or credential errors', () => {
    expect(accountFallback({ failure: { code: 'RATE_LIMIT' }, emitted: false, totalTokens: 0, aborted: false, hasNext: true })).toBe('rate-limit')
    expect(accountFallback({ failure: { code: 'FREE_QUOTA' }, emitted: false, totalTokens: 0, aborted: false, hasNext: true })).toBe('quota')
    expect(accountFallback({ failure: { code: 'AUTH' }, emitted: false, totalTokens: 0, aborted: false, hasNext: true })).toBe('credential')
    expect(accountFallback({ failure: { code: 'RATE_LIMIT' }, emitted: true, totalTokens: 0, aborted: false, hasNext: true })).toBeUndefined()
    expect(accountFallback({ failure: { code: 'RATE_LIMIT' }, emitted: false, totalTokens: 12, aborted: false, hasNext: true })).toBeUndefined()
    expect(accountFallback({ failure: { code: 'INVALID_REQUEST' }, emitted: false, totalTokens: 0, aborted: false, hasNext: true })).toBeUndefined()
  })

  it('bounds rejected key TTL between 1s and 5m', () => {
    expect(gatewayKeyRejectionTtlMs({ code: 'RATE_LIMIT' })).toBe(DEFAULT_RATE_LIMIT_KEY_TTL_MS)
    expect(gatewayKeyRejectionTtlMs({ code: 'RATE_LIMIT', providerRetryAfterMs: 250 })).toBe(1000)
    expect(gatewayKeyRejectionTtlMs({ code: 'AUTH' })).toBe(REJECTED_KEY_TTL_MS)
    expect(gatewayKeyRejectionTtlMs({ code: 'SERVER' })).toBeUndefined()
  })
})
