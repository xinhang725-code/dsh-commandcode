/** Live profile configuration, validation and settings presentation for Command Code. */
import z from '@deepseek-ai/schemastery';
import { type CommandCodeConfig } from './contracts.ts';
import type { Context } from '@deepseek-ai/cordis';
export type { CommandCodeConfig, CcModelLimit, CcModelLimits } from './contracts.ts';
/** Environment variable resolving the Command Code API key. */
export declare const DEFAULT_API_KEY_ENV = "COMMAND_CODE_API_KEY";
/** Successful refresh lifetime; failed refreshes retry sooner and explicit discovery revalidates immediately. */
export declare const DEFAULT_REFRESH_MINUTES = 60;
/** Default maximum idle interval while a stream read is outstanding. */
export declare const DEFAULT_STREAM_IDLE_TIMEOUT_MS = 300000;
export declare const DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS = 60000;
export declare const DEFAULT_REQUEST_TIMEOUT_MS: number;
/** Plain configuration values used by validation and direct adapter consumers. */
export declare const PlainConfig: z<CommandCodeConfig>;
/** Derive defaults from the same schema used by persisted profile settings. */
export declare const DEFAULT_CONFIG: Readonly<CommandCodeConfig>;
/** Fill omitted profile fields and normalize legacy pill settings. */
export declare function normalizeConfig(value?: Partial<CommandCodeConfig>): CommandCodeConfig;
/** The Loader retains these references when profile fields change. */
export type LiveConfig = {
    [K in keyof CommandCodeConfig]-?: {
        get(): CommandCodeConfig[K];
    };
};
export declare const Config: z<Partial<CommandCodeConfig>, LiveConfig>;
/** Keep the Loader's references: reparsing them would detach live updates. */
export declare function readConfig(config: LiveConfig): CommandCodeConfig;
/** Accept only an http(s) URL without embedded credentials, query or fragment. */
export declare function assertBaseURL(raw: string, field?: 'baseURL' | 'freeBaseURL' | 'usageEndpointURL'): string;
/** Accept blank (uses local precision ledger) or a valid credential-free http(s) URL. */
export declare function assertOptionalUsageEndpointURL(raw: string | undefined): string;
export declare function assertApiKeyEnv(raw: string): void;
export declare function validateCcConfig(value: CommandCodeConfig): void;
/** DSH profile forms edit the plugin's live Config fields directly. */
export declare function installHostSettings(ctx: Context): void;
