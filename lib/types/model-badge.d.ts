/**
 * The catalog badge a Command Code model carries in Host model pickers,
 * published through `LlmModelInfo.badge` (DSH 0.2.2+).
 */
import { type CcModel, type CcPlan, type CommandCodeConfig } from './contracts.ts';
export type CatalogBadgeTone = 'neutral' | 'info' | 'success' | 'warning';
export interface CatalogBadge {
    text: string | {
        readonly en: string;
        readonly [locale: string]: string;
    };
    tone: CatalogBadgeTone;
}
export declare const FREE_BADGE_TEXT: {
    readonly en: string;
    readonly zh: string;
};
/** Resolve the subscription tier of the active account, falling back to `plan` and then `'goat'`. */
export declare function resolveActiveCcPlan(settings?: Partial<CommandCodeConfig>): CcPlan;
/**
 * The badge one Command Code model's catalog row carries right now:
 * - `:free` / zero-price models carry a green `Free` / `免费` badge on both routes.
 * - Priced models carry their normalized quota multiplier (`warning` during peak hours).
 */
export declare function resolveModelCatalogBadge(input: {
    model: CcModel;
    plan: CcPlan;
    nowMs?: number;
}): CatalogBadge | undefined;
