/** Request snapshots, SDK dispatch, deadlines, ledger recording and seamless account fallback. */
import { type CcModelLimits, type CcAccountSwitch, type ModelSource } from './contracts.ts';
import { type ResolvedRetryPolicy, type GenerateOptions, type ImageAttachmentAccess, type StreamChunk, LlmAdapter, type LlmModelInfo, type LlmResolvedModelInfo } from '@deepseek-ai/dsh-llm';
import type { AttachmentStore, ImageAttachmentRef } from '@deepseek-ai/dsh-attachment';
import type { Api, Model, Provider } from './sdk-types.ts';
import { type CommandCodeConfig } from './config.ts';
import { type CompatibleImageRequestTarget } from './conversion.ts';
import { ProxyTransport } from './transport.ts';
import { CommandCodeCatalog } from './catalog.ts';
import { FreeChannelState } from './free-channel.ts';
import type { UsageLedgerRecord } from './usage-ledger.ts';
/**
 * Whether the Free route may reuse saved Command Code credentials.
 * Saved keys are bound strictly to `https://api.commandcode.ai` (default port)
 * or a `freeBaseURL` sharing `baseURL`'s exact origin.
 */
export declare function freeReusesSavedKeys(config: Pick<CommandCodeConfig, 'baseURL' | 'freeBaseURL'>): boolean;
/** Cap large models at 64k unless the caller or settings specify an allowance. */
export declare function requestMaxTokens(model: {
    id: string;
    maxTokens: number;
    source?: ModelSource;
}, limits: CcModelLimits, requested?: number): number | undefined;
export interface CommandCodeImageAccess {
    resolveAttachments: () => AttachmentStore | undefined;
    resolveImageAccess: (attachments: AttachmentStore, ref: ImageAttachmentRef) => ImageAttachmentAccess | undefined;
}
export interface CommandCodeRequestExecutorOptions {
    freeChannel?: FreeChannelState;
    resolveApiKey: (config: CommandCodeConfig, signal?: AbortSignal) => Promise<string | undefined>;
    imageAccess?: CommandCodeImageAccess;
    onReplayDegrade?: (reason: string) => void;
    onModelWarning?: (detail: {
        model: string;
        reason: string;
    }) => void;
}
export interface CommandCodeRequestSnapshot {
    config: CommandCodeConfig;
    model: Model<Api>;
    provider: Provider;
    sessionId: string;
    apiKey?: string;
}
/** Shares the adapter's transport without owning its lifetime or retrying accounts. */
export declare class CommandCodeRequestExecutor {
    private readonly options;
    private readonly transport;
    constructor(options: CommandCodeRequestExecutorOptions, transport: ProxyTransport);
    stream(options: GenerateOptions, snapshot: CommandCodeRequestSnapshot): AsyncIterable<StreamChunk>;
    private attempt;
}
export interface CcAccountSettlement {
    seq: number;
    generation: number;
    sessionId?: string;
    sessionRevision?: number;
    config: CommandCodeConfig;
    ref: string;
    notice?: CcAccountSwitch;
}
export interface CommandCodeAdapterOptions extends CommandCodeRequestExecutorOptions {
    source?: ModelSource;
    transport?: ProxyTransport;
    catalog?: (config: CommandCodeConfig) => CommandCodeCatalog;
    config: () => CommandCodeConfig;
    onFallback?: (detail: {
        url: string;
        error: unknown;
        kept: number;
    }) => void;
    onOmitted?: (ids: readonly string[]) => void;
    onCatalogWarning?: (warning: string) => void;
    onCatalogRefresh?: () => void;
    onBadgeStale?: () => void;
    accountGeneration?: () => number;
    sessionAccount?: (sessionId: string, config: CommandCodeConfig) => {
        ref: string;
        revision: number;
    };
    nextCallSequence?: () => number;
    onAccountSettled?: (event: CcAccountSettlement) => void;
    onAccountSwitch?: (notice: CcAccountSwitch | undefined, config: CommandCodeConfig, seq: number) => void;
    onFreeCredentialWithheld?: (detail: {
        reason: 'unbound-free-endpoint';
        freeBaseURL: string;
    }) => void;
    /** Persist exact request token usage and cost into the local Host ledger. */
    onUsageRecorded?: (record: UsageLedgerRecord) => void;
}
export declare class CommandCodeAdapter extends LlmAdapter {
    private readonly options;
    private readonly source;
    private readonly resolveCatalog;
    private readonly transport;
    private readonly ownsTransport;
    private readonly requestExecutor;
    private readonly freeChannel;
    private readonly rejectedKeys;
    private readonly credentialVersions;
    private credentialEpoch;
    private callSeq;
    private badgeClock;
    private badgeSchedules;
    private nextCallSequence;
    constructor(options: CommandCodeAdapterOptions);
    dispose(): Promise<void>;
    catalogOf(config: CommandCodeConfig): CommandCodeCatalog;
    providerInfo(provider: string): {
        id: string;
        name: string;
    };
    providerRetryPolicy(_provider: string): ResolvedRetryPolicy | undefined;
    imageRequestTarget(_provider: string, _model: string, image: ImageAttachmentRef): CompatibleImageRequestTarget;
    listModels(_provider: string): Promise<readonly LlmModelInfo[]>;
    private badgePublisherOf;
    private armBadgeClock;
    resolveModel(_provider: string, model: string, signal?: AbortSignal): Promise<LlmResolvedModelInfo>;
    private modelSnapshot;
    prepareCall(_provider: string, model: string, signal?: AbortSignal): Promise<{
        model: LlmResolvedModelInfo;
        stream: (options: GenerateOptions) => AsyncIterable<StreamChunk>;
    }>;
    private modelInfo;
    stream(options: GenerateOptions): AsyncIterable<StreamChunk>;
    private streamWithSnapshot;
    private dispatch;
    private recordTurnUsage;
    private streamAccounts;
    private accountCandidates;
    private pruneRejectedKeys;
    private rememberRejectedKey;
    forgetRejectedKey(ref: string): void;
    private pruneCredentialVersions;
}
