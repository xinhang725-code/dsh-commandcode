/** Pure Command Code plan caps, multiplier and per-model request budget estimation. */
import { type CcModel, type CcModelPrice, type CcPlan, type CcUsage } from './contracts.ts';
/** Plan rolling-window caps expressed as fractions of the monthly allowance, plus headline pool USD. */
export interface PlanWindowSpec {
    readonly monthlyDefaultUsd: number;
    readonly rollingShare: number;
    readonly weeklyShare: number;
    readonly monthlyShare: number;
    readonly hasRollingCaps: boolean;
}
export declare const CC_PLAN_SPECS: Readonly<Record<CcPlan, PlanWindowSpec>>;
/**
 * Standard 1.0x reference quota share per typical request: 1/50,000 of the
 * active plan's monthly allowance (= 1/10,000 of a 20% 5-hour rolling window).
 */
export declare const STANDARD_QUOTA_SHARE: number;
/** Selectable workload profiles for per-model quota request estimation. */
export declare const QUOTA_WORKLOAD_PROFILES: readonly ["chat", "coding", "agent"];
export type QuotaWorkloadProfile = typeof QUOTA_WORKLOAD_PROFILES[number];
/**
 * Representative per-call token profiles (input / cacheRead / output).
 * Coding matches Command Code's published agent-request baseline (~800 fresh input, ~50K cache read, ~180-450 output).
 */
export declare const QUOTA_WORKLOAD_TOKENS: Record<QuotaWorkloadProfile, {
    readonly input: number;
    readonly cacheRead: number;
    readonly output: number;
}>;
export declare const TYPICAL_REQUEST_TOKENS: {
    readonly input: number;
    readonly cacheRead: number;
    readonly output: number;
};
export type QuotaWindowKey = 'rolling' | 'weekly' | 'monthly';
export interface EffectiveRemainingQuota {
    readonly ratio: number;
    readonly bottleneck: QuotaWindowKey;
    readonly limited: boolean;
}
export interface WindowRequestEstimate {
    readonly rolling: number;
    readonly weekly: number;
    readonly monthly: number;
}
export type ModelQuotaEstimate = {
    readonly kind: 'free';
    readonly dailyLimit: number;
    readonly remainingToday?: number;
    readonly limited: boolean;
} | {
    readonly kind: 'paid';
    readonly plan: CcPlan;
    readonly monthlyUsd: number;
    readonly requestUsd: number;
    readonly fullRequests: WindowRequestEstimate;
    readonly peakFactor?: number;
    readonly isPeak: boolean;
    readonly multiplier: number;
    readonly quotaMultiplier: number;
    readonly baseQuotaMultiplier: number;
    readonly peakQuotaMultiplier?: number;
    readonly hasContextTiers: boolean;
    readonly minTierThreshold?: number;
    readonly upcomingDateChange?: {
        readonly date: string;
        readonly factor: number;
        readonly quotaMultiplier: number;
    };
    readonly bottleneck?: QuotaWindowKey;
    readonly limited: boolean;
    readonly remainingRequests?: number;
};
/** Format a normalized quota consumption multiplier for compact list display. */
export declare function formatQuotaMultiplier(value: number): string;
/** True when every published base and context-tier rate is zero. */
export declare function isFreePrice(price: CcModelPrice | undefined): boolean;
/** Return the active tariff for one model under `plan` (MOAT uses wholesale prices when available). */
export declare function effectiveModelPrice(model: Pick<CcModel, 'price' | 'moatPrice'>, plan: CcPlan): CcModelPrice | undefined;
/**
 * Compute the immediately spendable fraction of the monthly plan allowance
 * across the 5-hour, weekly and monthly windows for `plan`.
 */
export declare function effectiveUsageRemainingRatio(usage: CcUsage, plan?: CcPlan): EffectiveRemainingQuota;
/** Dollar cost of one representative cached request at base 1x rates. */
export declare function estimateRequestCostUsd(price: CcModelPrice | undefined, profile?: QuotaWorkloadProfile): number | undefined;
/** Resolve one model's effective monthly dollar pool under `plan`. */
export declare function resolvePlanMonthlyUsd(model: CcModel, plan: CcPlan): number | undefined;
/**
 * Compute full-capacity (5h / weekly / monthly) and optional live remaining
 * estimated request counts for one Command Code model under `plan`.
 */
export declare function estimateModelQuota(input: {
    model: CcModel;
    plan: CcPlan;
    usage?: CcUsage;
    nowMs?: number;
    profile?: QuotaWorkloadProfile;
}): ModelQuotaEstimate | undefined;
