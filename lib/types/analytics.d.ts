/** Command Code usage analytics service backed by the persistent local ledger. */
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { type AnalyticsExport, type AnalyticsQuery, type AnalyticsReport } from './contracts.ts';
import type { UsageLedger } from './usage-ledger.ts';
export interface AnalyticsOptions {
    ledger: UsageLedger;
    accountRefs: () => readonly string[];
}
/** Serves exact UTC daily/model aggregates and RFC 4180 CSV exports from the Host ledger. */
export declare class CcAnalyticsService extends TypertRemoteService {
    private readonly options;
    constructor(ctx: Context, options: AnalyticsOptions);
    read(raw: AnalyticsQuery, signal?: AbortSignal): Promise<AnalyticsReport>;
    exportCsv(raw: AnalyticsQuery, signal?: AbortSignal): Promise<AnalyticsExport>;
    private validate;
    private failure;
}
