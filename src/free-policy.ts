/** Free-specific error semantics; account fallback classification remains intact. */

export function classifyFreeGatewayError(status: number, body: string): string | undefined {
  let error: { type?: unknown; code?: unknown; message?: unknown } = {}
  try {
    const parsed = JSON.parse(body)
    error = parsed?.error && typeof parsed.error === 'object' ? parsed.error : parsed ?? {}
  } catch { /* Proxies may return HTML instead of JSON. */ }
  const types = [error.type, error.code].filter((value): value is string => typeof value === 'string')
    .map(value => value.replace(/[^a-z0-9]/gi, '').toLowerCase())
  if (types.includes('freeusagelimiterror')) return 'FREE_QUOTA'
  // Explicit account errors retain account-pool fallback semantics so multi-account rotation works.
  if (types.some(type => ['creditserror', 'monthlylimiterror', 'userlimiterror', 'upgraderequired',
    'insufficientquota', 'quotaexceeded', 'autherror', 'authenticationerror', 'unauthorized',
    'invalidapikey', 'invalidkey', 'modelregionunavailable', 'contentpolicyrefused', 'upstreamrefused',
    'cmdzdrnoproviders', 'unsupportedmodel', 'modelnotfound', 'unknownmodel'].includes(type))) {
    return undefined
  }
  const message = typeof error.message === 'string' ? error.message : body
  if (status === 429) {
    return /(?:free|daily|1000|1,000)\s*(?:request|usage|tier)?\s*(?:limit|cap|quota)/i.test(message)
      ? 'FREE_QUOTA' : 'FREE_RATE_LIMIT'
  }
  if (status === 403) {
    if (/(?:invalid|incorrect|expired)[ _-]?(?:api[ _-]?)?key|invalid credential/i.test(message)) return undefined
    if (/upgrade|credits/i.test(message)) return undefined
    return 'FREE_ACCESS_DENIED'
  }
  return undefined
}

/** Parse delta-seconds or HTTP-date, accounting for a server clock when supplied. */
export function retryAfterDeadline(value: string | null, now = Date.now(), serverDate?: string | null): number | undefined {
  if (value === null) return undefined
  const raw = value.trim()
  let delay: number
  if (/^\d+$/.test(raw)) delay = Number(raw) * 1000
  else {
    if (!/^(?:[A-Za-z]{3},|[A-Za-z]+,|[A-Za-z]{3} [A-Za-z]{3} )/.test(raw)) return undefined
    const date = Date.parse(raw)
    const server = serverDate ? Date.parse(serverDate) : NaN
    delay = Math.max(0, date - (Number.isFinite(server) ? server : now))
  }
  const until = now + delay
  return Number.isSafeInteger(until) && until >= now && until <= 8.64e15 ? until : undefined
}
