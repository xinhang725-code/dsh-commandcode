import { type AnalyticsExport, type AnalyticsQuery, type AnalyticsReport, type CcPlan, type CcUsage, type UsageCalibrationInput } from './contracts.ts';
export interface UsageLedgerRecord {
    accountRef: string;
    provider: string;
    model: string;
    isFree: boolean;
    plan: CcPlan;
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    /** Dollar cost of this request (0 for `:free` models). */
    costUsd: number;
    /** Model's monthly allowance under `plan` used to convert USD into shared pool % share. */
    modelMonthlyUsd?: number;
    atMs?: number;
}
export declare function ledgerFilePath(): string;
export declare class UsageLedger {
    private readonly path;
    private readonly now;
    private doc;
    private loaded;
    private writeQueue;
    constructor(path?: () => string, now?: () => number);
    private ensureLoaded;
    private loadFromDisk;
    private persist;
    private ensureAccount;
    private advanceWindow;
    private pruneOldRows;
    /** Record one completed inference turn (paid or `:free`) and persist asynchronously. */
    record(input: UsageLedgerRecord): Promise<void>;
    /** Manually calibrate or reset one account's windows to align with Command Code Studio. */
    calibrate(input: UsageCalibrationInput): Promise<CcUsage>;
    /** Read live ledger usage snapshot for one account. */
    readUsage(accountRef: string): Promise<CcUsage>;
    /** Return today's `:free` request count for one account (used for free-pool rotation). */
    readFreeDailyCount(accountRef: string): Promise<number>;
    private buildUsage;
    /** Build exact UTC analytics report (`today`, `7d`, `30d`, `90d`) for one account. */
    readAnalytics(query: AnalyticsQuery): Promise<AnalyticsReport>;
    /** Export account usage in RFC 4180 CSV format for the requested UTC range. */
    exportCsv(query: AnalyticsQuery): Promise<AnalyticsExport>;
    /** Remove stored rows for deleted accounts. */
    forgetAccount(ref: string): Promise<void>;
}
