/** Serialized account commands, primary selection, local ledger + optional custom usage reads. */
import { type SettingsWriteResult, type CcAccountSwitch, type CcSessionAccount, type AccountCommand, type CcUsage, type UsageCalibrationInput } from './contracts.ts';
import { type CredentialProvider } from '@deepseek-ai/dsh-credentials';
import type { CcAccountSettlement } from './adapter.ts';
import { type CommandCodeConfig } from './config.ts';
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { ProxyTransport } from './transport.ts';
import type { UsageLedger } from './usage-ledger.ts';
export interface AccountSettingsWriter {
    describe(): readonly {
        ns: string;
        revision: number;
        value: unknown;
    }[];
    mutate(ns: string, ops: readonly {
        op: 'set';
        path: string[];
        value: unknown;
    }[], expectedRevision?: number): Promise<unknown>;
}
export declare function accountSettingsRow(settings: AccountSettingsWriter): {
    ns: string;
    revision: number;
    value: unknown;
} | undefined;
export interface AttemptOutcome {
    failure?: {
        code: string;
    };
    emitted: boolean;
    totalTokens: number;
    aborted: boolean;
    hasNext: boolean;
}
/** Switching accounts must never replay output, charged work or model permission failures. */
export declare function accountFallback(outcome: AttemptOutcome): CcAccountSwitch['reason'] | undefined;
export declare const REJECTED_KEY_TTL_MS: number;
export declare const DEFAULT_RATE_LIMIT_KEY_TTL_MS = 15000;
export declare const MIN_RATE_LIMIT_KEY_TTL_MS = 1000;
export declare function isGatewayKeyRejection(failure: {
    code: string;
}): boolean;
export declare function gatewayKeyRejectionTtlMs(failure: {
    code: string;
    providerRetryAfterMs?: number;
}): number | undefined;
type AccountCredentials = Pick<CredentialProvider, 'describe' | 'resolve' | 'set' | 'unset'>;
export declare class CcAccountManager {
    private readonly config;
    private readonly logger;
    private connection;
    private queue;
    private generation;
    private signature;
    private credentialGeneration;
    private settingsGeneration;
    private latestSeq;
    private notice;
    private sessionRevision;
    private readonly sessions;
    constructor(config: () => CommandCodeConfig, logger: {
        warn(message: string): void;
    });
    connect(settings: AccountSettingsWriter, credentials: AccountCredentials): () => void;
    private enqueue;
    private read;
    private write;
    execute(raw: AccountCommand): Promise<SettingsWriteResult>;
    private executeCommand;
    settingsChanged(): void;
    capture(): number;
    credentialChanged(): void;
    lastSwitch(): CcAccountSwitch | undefined;
    sessionAccount(sessionId: string, config?: CommandCodeConfig): CcSessionAccount & {
        revision: number;
    };
    selectSession(sessionId: string, ref: string): CcSessionAccount;
    removeSession(sessionId: string): void;
    settle(event: CcAccountSettlement): void;
}
export declare class CcAccountsService extends TypertRemoteService {
    private readonly options;
    constructor(ctx: Context, options: {
        manager: CcAccountManager;
    });
    execute(command: AccountCommand): Promise<SettingsWriteResult>;
    readSession(sessionId: string): CcSessionAccount;
    selectSession(sessionId: string, ref: string): CcSessionAccount;
    private requireOwner;
}
interface UsageOptions {
    usageEndpointURL: () => string;
    proxyURL?: () => string;
    transport?: ProxyTransport;
    ledger: UsageLedger;
    resolveApiKey: (ref?: string) => Promise<string | undefined>;
    activeRef?: () => string;
    accountRefs?: () => readonly string[];
    lastSwitch?: () => CcAccountSwitch | undefined;
}
/**
 * Serves per-account quota from the local precision ledger by default, or from
 * an optional user-configured compatible usage endpoint when `usageEndpointURL`
 * is set. Supports manual Studio window calibration via `calibrate()`.
 */
export declare class CcUsageService extends TypertRemoteService {
    private readonly options;
    private readonly identities;
    private readonly pending;
    private readonly transport;
    constructor(ctx: Context, options: UsageOptions);
    read(): Promise<CcUsage>;
    readAccount(ref: string): Promise<CcUsage>;
    calibrate(raw: UsageCalibrationInput): Promise<CcUsage>;
    private readRef;
    private fetchCustomUsage;
}
export {};
