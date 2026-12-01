import { describe, expect, it } from 'vitest'
import { PlainConfig, validateCcConfig } from '../src/config.ts'
import {
  DEFAULT_BASE_URL,
  DEFAULT_CC_PLAN,
  DEFAULT_FREE_BASE_URL,
  MAX_ACCOUNTS,
  assertAccounts,
  assertProxyURL,
  resolveUsagePillAppearance,
} from '../src/contracts.ts'

describe('Command Code config validation', () => {
  it('applies documented defaults with freeEnabled and zdrEnabled off', () => {
    const config = PlainConfig({})
    expect(config.enabled).toBe(true)
    expect(config.freeEnabled).toBe(false)
    expect(config.sidebarEntry).toBe(false)
    expect(config.zdrEnabled).toBe(false)
    expect(config.plan).toBe(DEFAULT_CC_PLAN)
    expect(config.baseURL).toBe(DEFAULT_BASE_URL)
    expect(config.freeBaseURL).toBe(DEFAULT_FREE_BASE_URL)
    expect(config.usageEndpointURL).toBe('')
  })

  it('rejects credentials, queries, and fragments in gateway and usage URLs', () => {
    expect(() => validateCcConfig(PlainConfig({ baseURL: 'https://user:pass@api.commandcode.ai/provider/v1' }))).toThrow(/credentials/)
    expect(() => validateCcConfig(PlainConfig({ usageEndpointURL: 'https://usage.example.com/v1?token=secret' }))).toThrow(/query/)
    expect(() => validateCcConfig(PlainConfig({ usageEndpointURL: 'https://usage.example.com/v1/quota' }))).not.toThrow()
  })

  it('validates proxy URLs and migrates legacy plain pill style', () => {
    expect(assertProxyURL('')).toBe('')
    expect(assertProxyURL('socks5://127.0.0.1:1080')).toBe('socks5://127.0.0.1:1080')
    expect(() => assertProxyURL('ftp://127.0.0.1:21')).toThrow(/socks5/)
    expect(() => assertProxyURL('http://127.0.0.1:8080/path')).toThrow(/without a path/)

    expect(resolveUsagePillAppearance('plain', undefined, false)).toEqual({ style: 'badge', border: false })
    expect(resolveUsagePillAppearance('concentric', true, true)).toEqual({ style: 'concentric', border: true })
  })

  it('enforces 20-account limit and rejects duplicates', () => {
    const tooMany = Array.from({ length: MAX_ACCOUNTS + 1 }, (_, i) => ({
      id: `a${i}`, name: `Acc ${i}`, apiKeyEnv: `ACC_${i}`,
    }))
    expect(() => assertAccounts(tooMany)).toThrow(/at most 20/)
    expect(() => assertAccounts([
      { id: '1', name: 'A', apiKeyEnv: 'SAME_REF' },
      { id: '2', name: 'B', apiKeyEnv: 'SAME_REF' },
    ])).toThrow(/duplicate/i)
  })
})
