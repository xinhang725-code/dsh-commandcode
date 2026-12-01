/** Browser-safe configuration, account metadata and RPC wire contracts for Command Code. */
import type { RemoteResult, TypertRemoteContribution } from '@deepseek-ai/dsh-typert-protocol';
import { validReleaseDate, type PriceMultiplier } from './pricing.ts';
export { validReleaseDate, type PriceMultiplier };
/** Public DSH route and the private SDK transport have separate identities. */
export declare const PROVIDER_ID = "dsh-commandcode";
export declare const DISPLAY_NAME = "DSH Command Code";
export declare const FREE_PROVIDER_ID = "dsh-commandcode-free";
export declare const FREE_DISPLAY_NAME = "DSH Command Code Free";
export type ModelSource = 'main' | 'free';
/** Main keeps its bare model ID keys; Free owns a separate settings namespace. */
export declare function modelSettingsKey(model: {
    id: string;
    source?: ModelSource;
}): string;
export declare const SDK_PROVIDER_ID = "commandcode";
/** Official Command Code Provider API base URL (OpenAI Chat Completions, Responses & /models). */
export declare const DEFAULT_BASE_URL = "https://api.commandcode.ai/provider/v1";
/** Official Free models discovery & inference base URL (shares the official Provider API). */
export declare const DEFAULT_FREE_BASE_URL = "https://api.commandcode.ai/provider/v1";
/** Daily per-account free request cap published by Command Code for :free models. */
export declare const FREE_DAILY_REQUEST_LIMIT = 1000;
/** Shared by Host validation and the browser form; never echo proxy credentials. */
export declare function assertProxyURL(raw: string | undefined): string;
/** Usage visibility shared by the Host schema and the browser settings. */
export declare const USAGE_DISPLAY_MODES: readonly ["auto", "always", "off"];
export type UsageDisplayMode = typeof USAGE_DISPLAY_MODES[number];
export declare const DEFAULT_USAGE_DISPLAY: UsageDisplayMode;
export declare const USAGE_PILL_STYLES: readonly ["badge", "concentric", "fill", "bars", "rings"];
export type UsagePillStyle = typeof USAGE_PILL_STYLES[number];
export declare const DEFAULT_USAGE_PILL_STYLE: UsagePillStyle;
export declare const DEFAULT_USAGE_PILL_BORDER = true;
/** Default visibility of per-model quota multipliers in the conversation model selector. */
export declare const DEFAULT_SHOW_MODEL_MULTIPLIER = true;
export declare const LEGACY_USAGE_PILL_STYLE: "plain";
/** Resolve stored pill style and border flag, migrating legacy `'plain'` to borderless `'badge'`. */
export declare function resolveUsagePillAppearance(style: unknown, border: unknown, hasExplicitBorder?: boolean): {
    style: UsagePillStyle;
    border: boolean;
};
/** Global plugin appearance, shared by Host validation and browser settings. */
export declare const CC_THEMES: readonly ["native", "classic"];
export type CcTheme = typeof CC_THEMES[number];
export declare const DEFAULT_CC_THEME: CcTheme;
/**
 * Command Code subscription & billing tiers used to translate quota windows and
 * per-model monthly allowances into call/token estimates.
 */
export declare const CC_PLANS: readonly ["goat", "pro", "max-10x", "max-20x", "team-pro", "moat", "payg", "go"];
export type CcPlan = typeof CC_PLANS[number];
export declare const DEFAULT_CC_PLAN: CcPlan;
export type CcPlanMonthlyUsage = Partial<Record<CcPlan, number>>;
/** Client-safe account metadata. Secrets stay in the host credential service. */
export type CcAccount = {
    id: string;
    name: string;
    apiKeyEnv: string;
    /** Optional display-only subscription tier used to convert quota percentages into call/token estimates. */
    plan?: CcPlan;
};
/** Resolve one account's display-only Command Code tier, falling back to the profile default. */
export declare function accountPlanOf(account: Pick<CcAccount, 'plan'> | undefined, fallback?: CcPlan): CcPlan;
export declare const MAX_ACCOUNTS = 20;
export declare const MAX_THINKING_BUDGET_TOKENS = 1000000;
export declare const ACCOUNT_REF_PREFIX = "DSH_COMMANDCODE_ACCOUNT_";
export declare const DEFAULT_ACCOUNT_REF = "COMMAND_CODE_API_KEY";
/** A credential reference is a bare environment variable name, never empty or decorated. */
export declare const ACCOUNT_REF_PATTERN: RegExp;
export interface AccountSettings {
    apiKeyEnv?: string;
    /** Omission/null preserves legacy credentials; an explicit empty list removes all accounts. */
    accounts?: readonly CcAccount[] | null;
    autoSwitch?: boolean;
    plan?: CcPlan;
}
export declare function accountRefOf(settings: AccountSettings): string;
/** Promote one account while preserving every other account's relative order. */
export declare function moveAccountFirst(accounts: readonly CcAccount[], ref: string): readonly CcAccount[];
/** Read legacy selections as the first account until the host persists their order. */
export declare function accountsOf(settings: AccountSettings): readonly CcAccount[];
export declare function assertAccounts(accounts: readonly CcAccount[] | null | undefined, selectedRef?: string): void;
/** Safe UI notice for a successful request using a fallback account. */
export interface CcAccountSwitch {
    fromRef: string;
    toRef: string;
    reason: 'quota' | 'rate-limit' | 'credential';
    at: number;
}
export declare const SETTINGS_NAMESPACE = "llm-commandcode";
/** Loader profile entry id this plugin ships in `cordis.patch.yml`. */
export declare const PROFILE_ENTRY_ID = "commandcode";
export interface CcModelLimit {
    /** Context window in tokens, overriding what the catalog advertised. */
    contextWindow?: number | null;
    /** Output cap per request, overriding what the catalog advertised. */
    maxTokens?: number | null;
    /** Additional selectable thinking budgets, in tokens; null keeps the standard presets. */
    thinkingBudgets?: number[] | null;
}
/** Per-model capacities; a null entry selects both original catalog values. */
export type CcModelLimits = Record<string, CcModelLimit | null>;
/** Browser-safe retry-policy vocabulary mirroring `@deepseek-ai/dsh-llm`. */
export declare const RETRY_MODES: readonly ["normal", "always"];
export type RetryMode = typeof RETRY_MODES[number];
export declare const DEFAULT_RETRY_MODE: RetryMode;
export declare const DEFAULT_RETRY_MAX_RETRIES = 5;
export declare const DEFAULT_RETRY_INITIAL_DELAY_MS = 500;
export declare const DEFAULT_RETRY_MAX_DELAY_MS = 30000;
export declare const DEFAULT_RETRY_JITTER_RATIO = 0.1;
export declare const DEFAULT_RETRYABLE_CODES: readonly ["EMPTY_RESPONSE", "RATE_LIMIT", "SERVER", "TIMEOUT", "TRANSPORT"];
export interface CcRetryBackoffConfig {
    initialDelayMs?: number;
    maxDelayMs?: number;
    jitterRatio?: number;
}
export type CcRetryPolicyConfig = {
    mode: 'normal';
    maxRetries?: number;
    retryableCodes?: string[];
    backoff?: CcRetryBackoffConfig;
} | {
    mode: 'always';
    backoff?: CcRetryBackoffConfig;
};
export declare function defaultCcRetryPolicy(): CcRetryPolicyConfig;
export interface ResolvedCcRetryFields {
    mode: RetryMode;
    maxRetries: number;
    initialDelayMs: number;
    maxDelayMs: number;
    jitterRatio: number;
    retryableCodes: string[];
}
export declare function resolveCcRetryFields(policy?: CcRetryPolicyConfig): ResolvedCcRetryFields;
export declare function mergeCcRetryPolicy(base: CcRetryPolicyConfig | undefined, patch: {
    mode?: RetryMode;
    maxRetries?: number;
    maxDelayMs?: number;
    retryableCodes?: readonly string[];
}): CcRetryPolicyConfig;
/** Runtime configuration for one plugin mount. */
export interface CommandCodeConfig {
    /** Master switch for both routes. */
    enabled: boolean;
    /**
     * Explicit opt-in for the dedicated Free model route (`dsh-commandcode-free`).
     * Off by default to match dsh-opencode-go; enabling exposes `:free` and zero-cost
     * Command Code models under their own provider route immediately.
     */
    freeEnabled: boolean;
    /** Opt-in sidebar row and 7-tab Command Code console page. */
    sidebarEntry: boolean;
    /** Enforce Zero Data Retention (`x-cmd-zdr: 1` header) on requests. */
    zdrEnabled: boolean;
    /** Usage pill visibility; auto follows the selected Command Code routes. */
    usageDisplay: UsageDisplayMode;
    /** Show quota card in the sidebar independently of the selected conversation model. */
    showSidebarQuota: boolean;
    /** Show per-model quota consumption multipliers / Free badges in the conversation model picker. */
    showModelMultiplier: boolean;
    /** Appearance of the conversation input's quota trigger. */
    usagePillStyle: UsagePillStyle;
    /** Draw an outer border and background frame around the conversation input's quota trigger. */
    usagePillBorder: boolean;
    /** Global plugin appearance theme. */
    appearanceTheme: CcTheme;
    /** Active Command Code subscription tier for per-model quota estimation and window caps. */
    plan: CcPlan;
    /** Per-model picker switches; absent entries default to enabled unless deprecated. */
    modelVisibility?: Record<string, boolean>;
    /** Legacy credential reference, kept in sync with the first/current account. */
    apiKeyEnv: string;
    /** The first account is current; subsequent accounts are tried in order. */
    accounts?: CcAccount[] | null;
    /** Try other saved accounts on quota/rate-limit/credential rejection before any content is emitted. */
    autoSwitch?: boolean;
    /** Provider API base URL (default: https://api.commandcode.ai/provider/v1). */
    baseURL: string;
    /** Free channel base URL (default: https://api.commandcode.ai/provider/v1). */
    freeBaseURL: string;
    /** Optional custom compatible usage JSON endpoint URL; blank uses the local precision ledger. */
    usageEndpointURL: string;
    /** Optional HTTP(S) or SOCKS5 proxy; blank uses the default network transport. */
    proxyURL: string;
    /** Request/picker cache lifetime in minutes; explicit discovery bypasses it. */
    refreshMinutes: number;
    /** Largest idle gap between stream events before the request fails. */
    streamIdleTimeoutMs: number;
    /** Bound discovery and each attempt's credential/image preparation. */
    requestPreparationTimeoutMs?: number;
    /** Whole dispatch deadline, including discovery and account fallback. */
    requestTimeoutMs?: number;
    /** Host-executed request retry policy (`dsh-llm-retry`). */
    retryPolicy?: CcRetryPolicyConfig;
    /** Optional retained image occurrence cap per request. */
    maxImages?: number | null;
    /** Request-level bound on base64-encoded image payload, in bytes (Command Code API cap is 32 MiB). */
    maxRequestImageBytes: number;
    /** Total-pixel budget for one request image. */
    requestImagePixelBudget: number;
    /** Raw encoded-byte target for one request image before base64 expansion. */
    requestImageMaxBytes: number;
    /** Per-model capacity overrides; an absent field inherits the catalog value. */
    modelLimits: CcModelLimits;
}
export type CommandCodeSettings = Partial<CommandCodeConfig>;
export interface CcModel {
    id: string;
    source?: ModelSource;
    name?: string;
    contextWindow?: number;
    maxTokens?: number;
    /** Token budget controls available to this model, including their catalog bounds. */
    reasoningBudget?: ThinkingBudgetRange;
    deprecated?: boolean;
    releaseDate?: string;
    /** Input modalities declared or inferred from official Command Code metadata. */
    inputModalities?: readonly InputModality[];
    /** List tariff in USD per 1M tokens. */
    price?: CcModelPrice;
    /** Optional MOAT wholesale tariff in USD per 1M tokens when discounted. */
    moatPrice?: CcModelPrice;
    /** Per-plan monthly dollar allowance (Go, GOAT, Pro, Max 10x, Max 20x, Team Pro). */
    planMonthlyUsage?: CcPlanMonthlyUsage;
    /** Minimum subscription tier that serves this model in plan credits. */
    minPlan?: CcPlan;
    /** Free daily request limit (e.g. 1000 req/day for :free models). */
    freeDailyLimit?: number;
    /** Time/date multiplier schedule (e.g. DeepSeek 2x peak UTC schedule). */
    pricingMultipliers?: readonly PriceMultiplier[];
    /** Supported endpoints reported by `/provider/v1/models`. */
    supportedEndpoints?: readonly string[];
    /** Advertised by the gateway but lacking a usable protocol and capability configuration. */
    configurationMissing?: boolean;
}
export interface CcModelPrice {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
    tiers?: readonly CcModelPriceTier[];
    multipliers?: boolean;
}
export interface CcModelPriceTier {
    inputTokensAbove: number;
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
}
export interface ThinkingBudgetRange {
    min: number;
    max: number;
}
export declare function parseCcPlanMonthlyUsage(value: unknown): CcPlanMonthlyUsage | undefined;
export declare const INPUT_MODALITIES: readonly ["text", "image", "audio", "video", "pdf"];
export type InputModality = typeof INPUT_MODALITIES[number];
export declare function normalizeInputModalities(value: unknown): readonly InputModality[] | undefined;
export interface CcCatalogSourceStatus {
    readonly updatedAt?: number;
    readonly error?: string;
    readonly warning?: string;
}
export interface CcModelCatalog {
    readonly models: readonly CcModel[];
    readonly stale: boolean;
    readonly error?: string;
    readonly sources?: {
        readonly main: CcCatalogSourceStatus;
        readonly free: CcCatalogSourceStatus;
    };
}
export declare function isModelEnabled(model: Pick<CcModel, 'id' | 'source' | 'deprecated' | 'configurationMissing'>, modelVisibility?: Readonly<Record<string, boolean>>): boolean;
export declare function isNewModel(model: CcModel, now?: number): boolean;
export declare function sortModels(models: readonly CcModel[], now?: number): CcModel[];
export declare function parseCcModels(value: unknown): CcModel[];
export declare function parseCcModelCatalog(value: unknown): CcModelCatalog;
/** Input to the safe keyless gateway connectivity probe. */
export interface ConnectionProbeInput {
    baseURL?: string;
    freeBaseURL?: string;
    proxyURL?: string;
    includeFree?: boolean;
}
export interface ProbeEndpointResult {
    readonly ok: boolean;
    readonly url?: string;
    readonly status?: number;
    readonly latencyMs: number;
    readonly modelCount?: number;
    readonly error?: string;
}
export interface ConnectionProbeResult {
    readonly main: ProbeEndpointResult;
    readonly free?: ProbeEndpointResult;
}
export declare function parseConnectionProbeInput(value: unknown): ConnectionProbeInput;
export declare function parseConnectionProbeResult(value: unknown): ConnectionProbeResult;
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface TypertRemoteNamespaceMap {
        commandCodeModels: {
            read(): Promise<RemoteResult<CcModelCatalog>>;
            probe(input: ConnectionProbeInput): Promise<RemoteResult<ConnectionProbeResult>>;
        };
    }
}
export declare const modelsRemote: TypertRemoteContribution;
export interface UsageWindow {
    status: 'ok' | 'rate-limited';
    percent: number;
    resetsAt: string;
}
export interface FreeDailyUsage {
    status: 'ok' | 'rate-limited';
    used: number;
    limit: number;
    resetsAt: string;
}
export interface CcUsage {
    /** Opaque Host identity for this endpoint/account; never a credential or its hash. */
    source?: string;
    /** Whether metrics come from the local Host ledger or a configured custom usage endpoint. */
    dataSource?: 'ledger' | 'custom';
    /** Last manual Studio calibration timestamp (Unix ms), when applied. */
    calibratedAt?: number;
    lastSwitch?: CcAccountSwitch;
    rolling: UsageWindow;
    weekly: UsageWindow;
    monthly: UsageWindow;
    /** Per-account UTC daily counter for `:free` models (1,000 req/day). */
    freeDaily?: FreeDailyUsage;
}
export interface UsageCalibrationInput {
    ref: string;
    rollingPercent?: number;
    weeklyPercent?: number;
    monthlyPercent?: number;
    freeDailyUsed?: number;
    resetWindows?: boolean;
}
export declare function parseAccountSwitch(value: unknown): CcAccountSwitch;
export declare function parseCcUsage(value: unknown): CcUsage;
export declare function parseUsageCalibrationInput(value: unknown): UsageCalibrationInput;
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface RemoteErrorDetailsMap {
        'commandcode/usage-unavailable': {
            readonly retryable: boolean;
            readonly retainPrevious: boolean;
            readonly source?: string;
            readonly lastSwitch?: CcAccountSwitch;
        };
    }
    interface TypertRemoteNamespaceMap {
        commandCodeUsage: {
            read(): Promise<RemoteResult<CcUsage>>;
            readAccount(ref: string): Promise<RemoteResult<CcUsage>>;
            calibrate(input: UsageCalibrationInput): Promise<RemoteResult<CcUsage>>;
        };
    }
}
export declare const usageRemote: TypertRemoteContribution;
export type AccountCommand = {
    kind: 'add';
    id: string;
    name: string;
    key: string;
    plan?: CcPlan;
} | {
    kind: 'remove';
    ref: string;
} | {
    kind: 'select';
    ref: string;
} | {
    kind: 'rename';
    ref: string;
    name: string;
} | {
    kind: 'replace-key';
    ref: string;
    key: string;
} | {
    kind: 'move';
    ref: string;
    toIndex: number;
} | {
    kind: 'auto-switch';
    value: boolean;
} | {
    kind: 'set-plan';
    ref: string;
    plan: CcPlan;
};
export declare function parseAccountCommand(value: unknown): AccountCommand;
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface TypertRemoteNamespaceMap {
        commandCodeAccounts: {
            execute(command: AccountCommand): Promise<RemoteResult<SettingsWriteResult>>;
            readSession(sessionId: string): Promise<RemoteResult<CcSessionAccount>>;
            selectSession(sessionId: string, ref: string): Promise<RemoteResult<CcSessionAccount>>;
        };
    }
}
export interface CcSessionAccount {
    ref: string;
    notice?: CcAccountSwitch;
}
export declare const accountsRemote: TypertRemoteContribution;
export type SettingsWriteResult = 'applied' | 'rejected' | 'unknown';
export type AnalyticsRange = 'today' | '7d' | '30d' | '90d';
export interface AnalyticsQuery {
    accountRef: string;
    range: AnalyticsRange;
    refresh?: boolean;
}
/** Exact nonnegative integers on the wire; one USD is 100,000,000 micro cents. */
export interface AnalyticsTotals {
    requests: string;
    inputTokens: string;
    outputTokens: string;
    cacheReadTokens: string;
    cacheWrite5mTokens: string;
    cacheWrite1hTokens: string;
    cacheWriteTokens: string;
    tokens: string;
    costMicroCents: string;
}
export interface AnalyticsModelRow extends AnalyticsTotals {
    provider: string;
    model: string;
}
export interface AnalyticsDayRow extends AnalyticsTotals {
    day: string;
}
export interface AnalyticsReport {
    accountRef: string;
    /** Opaque account, credential and network identity; contains no credential material. */
    source: string;
    generatedAt: number;
    period: AnalyticsRange;
    range: {
        from: number;
        to: number;
    };
    timeZone: 'UTC';
    totals: AnalyticsTotals;
    byModel: AnalyticsModelRow[];
    byDay: AnalyticsDayRow[];
}
export interface AnalyticsExport {
    filename: string;
    csv: string;
}
export type AnalyticsFailureReason = 'invalid-query' | 'unknown-account' | 'missing-credential' | 'credential-unavailable' | 'unsupported-gateway' | 'invalid-proxy' | 'permission-denied' | 'upstream' | 'network' | 'timeout' | 'invalid-response';
export declare function parseAnalyticsQuery(value: unknown): AnalyticsQuery;
export declare function parseAnalyticsReport(value: unknown): AnalyticsReport;
export declare function parseAnalyticsExport(value: unknown): AnalyticsExport;
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface RemoteErrorDetailsMap {
        'commandcode/analytics-unavailable': {
            readonly reason: AnalyticsFailureReason;
            readonly retryable: boolean;
            readonly retainPrevious?: boolean;
            readonly source?: string;
        };
    }
    interface TypertRemoteNamespaceMap {
        commandCodeAnalytics: {
            read(query: AnalyticsQuery, signal?: AbortSignal): Promise<RemoteResult<AnalyticsReport>>;
            exportCsv(query: AnalyticsQuery, signal?: AbortSignal): Promise<RemoteResult<AnalyticsExport>>;
        };
    }
}
export declare const analyticsRemote: TypertRemoteContribution;
/** A registry owns one contribution per package; mount all plugin endpoints together. */
export declare const ccRemote: TypertRemoteContribution;
/** Default image budgets, staying well inside Command Code's 32 MiB Provider API request cap. */
export declare const DEFAULT_MAX_REQUEST_IMAGE_BYTES: number;
export declare const DEFAULT_REQUEST_IMAGE_PIXEL_BUDGET: number;
export declare const DEFAULT_REQUEST_IMAGE_MAX_BYTES: number;
