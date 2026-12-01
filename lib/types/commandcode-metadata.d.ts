/**
 * Official Command Code model catalog enrichment metadata.
 *
 * `GET https://api.commandcode.ai/provider/v1/models` returns live model IDs,
 * display names, context lengths and supported endpoints, and is prepared to
 * return `pricing`, `max_output_tokens`, `modalities` and `reasoning` in future
 * updates. Live API fields always take precedence; this snapshot supplies
 * published Command Code list pricing, MOAT member discounts, recurring peak
 * schedules, reasoning efforts, vision support and per-plan monthly credit
 * allowances (sourced from https://commandcode.ai/docs/resources/pricing-limits
 * and https://commandcode.ai/docs/plans/*) whenever the live row omits them.
 */
import type { CcModelPrice, CcPlan, CcPlanMonthlyUsage, InputModality } from './contracts.ts';
import type { PriceMultiplier } from './pricing.ts';
import type { ModelThinkingLevel } from './sdk-types.ts';
export interface CommandCodeKnownMetadata {
    readonly contextWindow?: number;
    readonly maxTokens?: number;
    readonly inputModalities?: readonly InputModality[];
    readonly reasoning?: boolean;
    readonly efforts?: readonly ModelThinkingLevel[];
    readonly price?: CcModelPrice;
    readonly moatPrice?: CcModelPrice;
    readonly planMonthlyUsage?: CcPlanMonthlyUsage;
    readonly minPlan?: CcPlan;
    readonly freeDailyLimit?: number;
    readonly pricingMultipliers?: readonly PriceMultiplier[];
    readonly releaseDate?: string;
}
/** Official DeepSeek V4 / V4.1 recurring peak schedule: 01-04 & 06-10 UTC, Mon-Fri (2x). */
export declare const DEEPSEEK_PEAK_MULTIPLIERS: readonly PriceMultiplier[];
/** True when a model ID explicitly carries Command Code's `:free` suffix. */
export declare function isFreeModelId(id: string): boolean;
/** Look up curated official Command Code metadata by model ID (case-insensitive). */
export declare function lookupCommandCodeMetadata(id: string): CommandCodeKnownMetadata | undefined;
