import { type LlmDiscoveredModel } from '@deepseek-ai/dsh-llm';
import type { Api, Model, ModelThinkingLevel, ThinkingBudgets, ThinkingLevelMap, Provider } from './sdk-types.ts';
import { type ThinkingBudgetRange, type CcModel, type CommandCodeConfig, type ModelSource, type CcModelCatalog, type ConnectionProbeInput, type ConnectionProbeResult, type ProbeEndpointResult } from './contracts.ts';
import { type ProxyTransport } from './transport.ts';
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
export declare const THINKING_LEVELS: readonly ModelThinkingLevel[];
export declare const NATIVE_THINKING_FLAGS: ReadonlySet<string>;
export declare function supportsThinkingBudget(api: Api, compat: Model<Api>['compat']): boolean;
export declare function reasoningBudgetRange(model: Model<Api>): ThinkingBudgetRange | undefined;
export declare function unsupportedThinkingLevels(): ThinkingLevelMap;
export declare function reasoningChoices(model: Model<Api>, onWarning?: (reason: string) => void): readonly {
    id: string;
    name: string;
}[];
export type ReasoningIntent = {
    kind: 'default';
} | {
    kind: 'off';
} | {
    kind: 'on';
} | {
    kind: 'effort';
    level: Exclude<ModelThinkingLevel, 'off'>;
} | {
    kind: 'budget';
    tokens: number;
    min: number;
};
export declare function reasoningIntent(model: Model<Api>, level: string | undefined, onWarning?: (reason: string) => void): ReasoningIntent;
export declare function reasoningRequest(intent: ReasoningIntent): {
    reasoning?: Exclude<ModelThinkingLevel, 'off'>;
    thinkingBudgets?: ThinkingBudgets;
    onPayload: (payload: unknown) => unknown;
};
export type ModelDetails = Pick<CcModel, 'deprecated' | 'releaseDate' | 'inputModalities' | 'planMonthlyUsage' | 'pricingMultipliers' | 'moatPrice' | 'minPlan' | 'freeDailyLimit' | 'supportedEndpoints'> & {
    readonly costKnown?: false;
};
export interface ModelDirectory {
    readonly models: ReadonlyMap<string, Model<Api>>;
    readonly details: ReadonlyMap<string, ModelDetails>;
    readonly errors: ReadonlyMap<string, string>;
    readonly warning?: string;
}
/**
 * Derive the SDK base URL for Command Code Provider API:
 * - Anthropic SDK appends `/v1/messages`, so strip trailing `/v1`.
 * - OpenAI Chat Completions & Responses SDKs append `/chat/completions` & `/responses` directly to `/provider/v1`.
 */
export declare function modelBaseURL(api: Api, baseURL: string, source?: ModelSource): string;
export declare function readLiveModelIds(body: unknown, onInvalidRows?: (warning: string) => void): readonly string[];
export declare function readModelDirectory(body: unknown, baseURL: string, source?: ModelSource): ModelDirectory;
export declare const MODEL_LISTING_MAX_BYTES: number;
export interface CachedDirectory {
    readonly body: unknown;
    readonly etag?: string;
    readonly savedAtMs: number;
}
export declare function catalogCachePath(source?: ModelSource): string;
export declare function catalogETag(value: unknown): string | undefined;
export declare function readCatalogCache(path: string, sourceURL: string): Promise<CachedDirectory | undefined>;
export declare function writeCatalogCache(path: string, sourceURL: string, value: CachedDirectory): Promise<boolean>;
export { PROVIDER_ID, DISPLAY_NAME, FREE_PROVIDER_ID, FREE_DISPLAY_NAME, DEFAULT_BASE_URL, DEFAULT_FREE_BASE_URL } from './contracts.ts';
export interface CatalogSnapshot {
    readonly source: ModelSource;
    readonly details: ModelDirectory['details'];
    readonly models: ReadonlyMap<string, Model<Api>>;
    readonly unavailable: ReadonlyMap<string, string>;
    readonly provider: Provider;
    readonly live: boolean;
    readonly failure?: unknown;
    readonly warning?: string;
    readonly updatedAtMs?: number;
    readonly fetchedAtMs: number;
}
/** One gateway owns its membership, disk cache, validator, refresh and failure backoff. */
export declare class CommandCodeCatalog {
    private readonly baseURL;
    private readonly refreshMs;
    private readonly onFallback;
    private readonly onOmitted;
    private readonly onRefresh;
    private readonly fetcher?;
    private readonly onWarning?;
    readonly source: ModelSource;
    private served;
    private pending;
    private initialized;
    private cached;
    private startupCache;
    private refreshAtMs;
    private failures;
    private readonly url;
    private readonly cachePath;
    constructor(baseURL: string, refreshMs: number, onFallback?: (detail: {
        url: string;
        error: unknown;
        kept: number;
    }) => void, onOmitted?: (ids: readonly string[]) => void, onRefresh?: () => void, fetcher?: typeof globalThis.fetch | undefined, onWarning?: ((warning: string) => void) | undefined, source?: ModelSource);
    snapshot(force?: boolean, signal?: AbortSignal): Promise<CatalogSnapshot>;
    private empty;
    private build;
    private restore;
    private refresh;
    forModel(id: string, signal?: AbortSignal): Promise<CatalogSnapshot>;
}
export declare function catalogCcModel(snapshot: CatalogSnapshot, model: Model<Api>): CcModel;
export declare function discoverCatalogModels(catalog: CommandCodeCatalog, signal?: AbortSignal): Promise<readonly LlmDiscoveredModel[]>;
export declare function discoverSettingsModels(catalog: CommandCodeCatalog, freeCatalog?: CommandCodeCatalog): Promise<CcModelCatalog>;
export declare class CcCatalogManager {
    private readonly options;
    private readonly current;
    constructor(options: {
        transport: ProxyTransport;
        onFallback?: (detail: {
            url: string;
            error: unknown;
            kept: number;
        }) => void;
        onOmitted?: (ids: readonly string[]) => void;
        onRefresh?: () => void;
        onWarning?: (warning: string) => void;
    });
    forConfig(config: CommandCodeConfig, source?: ModelSource): CommandCodeCatalog;
}
/** Safely test reachability of one gateway's keyless `/models` listing. */
export declare function probeGatewayEndpoint(rawBaseURL: string, source: ModelSource, fetcher?: typeof globalThis.fetch): Promise<ProbeEndpointResult>;
export declare class CcModelsService extends TypertRemoteService {
    private readonly options;
    constructor(ctx: Context, options: {
        catalog: () => CommandCodeCatalog;
        freeCatalog?: () => CommandCodeCatalog | undefined;
        config?: () => CommandCodeConfig;
        transport?: ProxyTransport;
        onRefresh?: () => void;
    });
    read(): Promise<CcModelCatalog>;
    probe(input?: ConnectionProbeInput): Promise<ConnectionProbeResult>;
}
