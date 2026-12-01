/** Command Code usage analytics service backed by the persistent local ledger. */
import type { Context } from '@deepseek-ai/cordis'
import { RemoteError, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import {
  parseAnalyticsQuery,
  type AnalyticsExport,
  type AnalyticsFailureReason,
  type AnalyticsQuery,
  type AnalyticsReport,
} from './contracts.ts'
import type { UsageLedger } from './usage-ledger.ts'

export interface AnalyticsOptions {
  ledger: UsageLedger
  accountRefs: () => readonly string[]
}

/** Serves exact UTC daily/model aggregates and RFC 4180 CSV exports from the Host ledger. */
export class CcAnalyticsService extends TypertRemoteService {
  constructor(ctx: Context, private readonly options: AnalyticsOptions) {
    super(ctx, 'commandCodeAnalytics')
  }

  async read(raw: AnalyticsQuery, signal?: AbortSignal): Promise<AnalyticsReport> {
    signal?.throwIfAborted()
    const query = this.validate(raw)
    return this.options.ledger.readAnalytics(query)
  }

  async exportCsv(raw: AnalyticsQuery, signal?: AbortSignal): Promise<AnalyticsExport> {
    signal?.throwIfAborted()
    const query = this.validate(raw)
    return this.options.ledger.exportCsv(query)
  }

  private validate(raw: AnalyticsQuery): AnalyticsQuery {
    let query: AnalyticsQuery
    try { query = parseAnalyticsQuery(raw) }
    catch { throw this.failure('invalid-query', 'Invalid Command Code usage history query', false) }
    if (!this.options.accountRefs().includes(query.accountRef)) {
      throw this.failure('unknown-account', 'The selected Command Code account no longer exists', false)
    }
    return query
  }

  private failure(reason: AnalyticsFailureReason, message: string, retryable: boolean): RemoteError {
    return new RemoteError('commandcode/analytics-unavailable', message, {
      reason, retryable, retainPrevious: retryable,
    })
  }
}
