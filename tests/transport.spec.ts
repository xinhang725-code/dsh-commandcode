import { describe, expect, it } from 'vitest'
import { classifyGatewayError, diagnosticURL } from '../src/transport.ts'

describe('Command Code transport error classification & URL sanitization', () => {
  it('classifies documented Command Code Provider API error codes', () => {
    expect(classifyGatewayError(422, JSON.stringify({ error: { code: 'cmd_zdr_no_providers', message: 'No ZDR provider' } }), 'fallback'))
      .toBe('INVALID_REQUEST')
    expect(classifyGatewayError(413, JSON.stringify({ error: { code: 'request_too_large', message: 'Too big' } }), 'fallback'))
      .toBe('INVALID_REQUEST')
    expect(classifyGatewayError(402, JSON.stringify({ error: { code: 'upgrade_required', message: 'Upgrade' } }), 'fallback'))
      .toBe('QUOTA')
    expect(classifyGatewayError(429, JSON.stringify({ error: { type: 'rate_limit_error', message: 'Rate limited' } }), 'fallback'))
      .toBe('RATE_LIMIT')
    expect(classifyGatewayError(529, JSON.stringify({ error: { type: 'overloaded_error', message: 'Overloaded' } }), 'fallback'))
      .toBe('SERVER')
    expect(classifyGatewayError(403, JSON.stringify({ error: { code: 'model_region_unavailable', message: 'Region blocked' } }), 'fallback'))
      .toBe('PERMISSION_DENIED')
    expect(classifyGatewayError(400, JSON.stringify({ error: { code: 'unsupported_model', message: 'Bad model' } }), 'fallback'))
      .toBe('UNKNOWN_MODEL')
    expect(classifyGatewayError(401, 'Unauthorized', 'fallback'))
      .toBe('AUTH')
  })

  it('strips credentials, queries, and fragments from diagnostic URLs', () => {
    const safe = diagnosticURL('https://alice:hunter2@api.commandcode.ai/provider/v1/models?token=secret#frag')
    expect(safe).toBe('https://api.commandcode.ai/provider/v1/models')
    expect(safe).not.toContain('hunter2')
    expect(safe).not.toContain('secret')
  })
})
