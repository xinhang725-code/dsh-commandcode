import type { Context } from '@deepseek-ai/cordis';
import { type LiveConfig, type CommandCodeConfig } from './config.ts';
import type { SessionId } from '@deepseek-ai/dsh-api-remotes/client';
declare module '@deepseek-ai/cordis' {
    interface Events {
        'api-session/removed'(sessionId: SessionId): void;
        'loader/volatile-update'(paths: readonly (readonly string[])[]): void;
        'llm/models-updated'(provider: string): void;
    }
}
export { CommandCodeAdapter } from './adapter.ts';
export type { CommandCodeAdapterOptions, CommandCodeImageAccess, CcAccountSettlement } from './adapter.ts';
export { DEFAULT_BASE_URL, DEFAULT_FREE_BASE_URL, DISPLAY_NAME, PROVIDER_ID, FREE_DISPLAY_NAME, FREE_PROVIDER_ID, CommandCodeCatalog, discoverCatalogModels, readLiveModelIds, } from './catalog.ts';
export { Config, PlainConfig, assertBaseURL } from './config.ts';
export { assertProxyURL } from './contracts.ts';
export type { CommandCodeConfig } from './config.ts';
export { UsageLedger } from './usage-ledger.ts';
export declare const name = "llm-commandcode";
export declare const inject: string[];
export declare const NS = "llm-commandcode";
export declare function apply(ctx: Context, raw?: CommandCodeConfig | LiveConfig): void;
export declare function registerCcRemotes(ctx: Context): void;
