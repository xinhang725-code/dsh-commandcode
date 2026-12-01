/** Shared client-side usage cache with in-flight deduplication across surfaces. */
import type { CcUsage, UsageCalibrationInput } from '../contracts.ts';
export interface UsageReading {
    readonly usage: CcUsage;
    readonly updatedAt: number;
}
export interface SharedUsageStore {
    /** Read active-account usage with short-TTL deduplication (bypassed when `force` is true). */
    readActive(force?: boolean): Promise<CcUsage>;
    /** Read one account's usage with short-TTL deduplication (bypassed when `force` is true). */
    readAccount(ref: string, force?: boolean): Promise<CcUsage>;
    /** Apply manual Studio window calibration and refresh cached snapshots immediately. */
    calibrate?(input: UsageCalibrationInput): Promise<CcUsage>;
    /** Read the most recent cached snapshot for one account without triggering a network call. */
    peek(ref: string): UsageReading | undefined;
    /** Drop cached entries after credential, account, or endpoint changes. */
    invalidate(ref?: string): void;
}
export declare function createSharedUsageStore(readers: {
    readActive: () => Promise<CcUsage>;
    readAccount: (ref: string) => Promise<CcUsage>;
    calibrate?: (input: UsageCalibrationInput) => Promise<CcUsage>;
    endpointKey?: () => string;
}, ttlMs?: number): SharedUsageStore;
