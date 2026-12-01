import type { Context as ClientContext } from '@deepseek-ai/cordis';
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol';
import { type SnapshotStore } from '@deepseek-ai/dsh-client-store';
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client';
import { type ModelSource, type CcTheme, type CcPlan, type CommandCodeSettings, type CcModelLimits, type CcAccount, type CcModel, type CcModelCatalog, type CcUsage, type UsageCalibrationInput, type AccountCommand, type SettingsWriteResult } from '../contracts.ts';
export type { CommandCodeSettings, CcModelLimit, CcModelLimits } from '../contracts.ts';
export declare const COMMAND_CODE_NS = "llm-commandcode";
/**
 * Fields that apply the moment they change. Every non-advanced surface is
 * immediate, so the form has exactly one save gesture: the Advanced tab.
 */
export declare const IMMEDIATE_TEXT_FIELDS: readonly ["usageDisplay", "usagePillStyle", "usagePillBorder", "appearanceTheme", "plan", "showSidebarQuota", "showModelMultiplier", "freeEnabled", "zdrEnabled"];
export type ImmediateTextField = typeof IMMEDIATE_TEXT_FIELDS[number];
/** Fields the Advanced tab keeps behind Save/Discard. */
export declare const STAGED_TEXT_FIELDS: readonly ["baseURL", "freeBaseURL", "usageEndpointURL", "proxyURL", "refreshMinutes", "streamIdleTimeoutMs", "requestPreparationTimeoutMs", "requestTimeoutMs", "retryMode", "retryMaxRetries", "retryMaxDelayMs", "maxImages", "maxRequestImageBytes", "requestImagePixelBudget", "requestImageMaxBytes"];
export type StagedTextField = typeof STAGED_TEXT_FIELDS[number];
export declare const TEXT_FIELDS: readonly ["usageDisplay", "usagePillStyle", "usagePillBorder", "appearanceTheme", "plan", "showSidebarQuota", "showModelMultiplier", "freeEnabled", "zdrEnabled", "baseURL", "freeBaseURL", "usageEndpointURL", "proxyURL", "refreshMinutes", "streamIdleTimeoutMs", "requestPreparationTimeoutMs", "requestTimeoutMs", "retryMode", "retryMaxRetries", "retryMaxDelayMs", "maxImages", "maxRequestImageBytes", "requestImagePixelBudget", "requestImageMaxBytes"];
export type TextField = typeof TEXT_FIELDS[number];
/** An immediate field also covers the per-model capacity map. */
export type ImmediateField = ImmediateTextField | 'modelLimits';
export declare const editableKeys: readonly ["usageDisplay", "usagePillStyle", "usagePillBorder", "appearanceTheme", "plan", "showSidebarQuota", "showModelMultiplier", "freeEnabled", "zdrEnabled", "baseURL", "freeBaseURL", "usageEndpointURL", "proxyURL", "refreshMinutes", "streamIdleTimeoutMs", "requestPreparationTimeoutMs", "requestTimeoutMs", "retryMode", "retryMaxRetries", "retryMaxDelayMs", "maxImages", "maxRequestImageBytes", "requestImagePixelBudget", "requestImageMaxBytes", "modelLimits"];
export type EditableField = typeof editableKeys[number];
export interface FieldState {
    text: string;
    overridden: boolean;
    invalid: boolean;
}
export interface FormActions {
    edit(field: TextField, text: string): void;
    editModelLimits(value: CcModelLimits): void;
    resetField(field: EditableField): void;
    save(): void;
    discard(): void;
}
/** Settings-document availability, as the Host ConfigForm reports it. */
export type SettingsStatus = 'loading' | 'ready' | 'unavailable';
interface FormShell {
    status: SettingsStatus;
    writable: boolean;
    dirty: boolean;
    invalid: boolean;
    saving: boolean;
    failed: boolean;
}
export interface NumericFieldLimit {
    integer: boolean;
    min: number;
    max?: number;
}
export declare const NUMERIC_FIELD_LIMITS: Partial<Record<TextField, NumericFieldLimit>>;
/** The gateway's model listing as the page reports it. */
export type CommandCodeModels = {
    readonly status: 'idle';
} | {
    readonly status: 'loading';
} | {
    readonly status: 'ready';
    readonly count: number;
    readonly preview: readonly string[];
    readonly entries: readonly CcModel[];
    readonly stale?: boolean;
    readonly message?: string;
    readonly refreshing?: boolean;
    readonly sources?: CcModelCatalog['sources'];
} | {
    readonly status: 'failed';
    readonly message?: string;
    readonly sources?: CcModelCatalog['sources'];
};
/** A failure on one source must not hide the other source's usable models. */
export declare function modelsForSource(models: CommandCodeModels, source: ModelSource): CommandCodeModels;
export type ExecuteAccountCommand = (command: AccountCommand) => Promise<SettingsWriteResult>;
export interface CcAccountView extends CcAccount {
    configured?: boolean;
    writable?: boolean;
    usage?: CcUsage;
    updatedAt?: number;
    stale?: boolean;
    loading?: boolean;
    failed?: boolean;
    /** Why the last quota read failed, safe to show: carries no credential value. */
    problem?: string;
}
export interface CcAccountsState {
    entries: readonly CcAccountView[];
    activeRef: string;
    autoSwitch: boolean;
    busy: boolean;
    blocked: boolean;
    refreshing: boolean;
    failure?: 'write' | 'cleanup' | 'remove' | 'read';
}
export interface CcAccountsActions {
    loadAccounts: () => void;
    addAccount: (name: string, key: string, plan?: CcPlan) => Promise<boolean>;
    resetAddition?: () => void;
    renameAccount: (ref: string, name: string) => Promise<boolean>;
    removeAccount: (ref: string) => Promise<boolean>;
    selectAccount: (ref: string) => Promise<boolean>;
    setAutoSwitch: (next: boolean) => Promise<boolean>;
    replaceAccountKey: (ref: string, key: string) => Promise<boolean>;
    moveAccount: (ref: string, toIndex: number) => Promise<boolean>;
    setAccountPlan?: (ref: string, plan: CcPlan) => Promise<boolean>;
    /** Calibrate one account's local quota windows against Command Code Studio. */
    calibrateUsage?: (input: UsageCalibrationInput) => Promise<CcUsage | null>;
}
export interface CommandCodeSectionState extends FormShell {
    accounts: CcAccountsState;
    enabled: boolean;
    sidebarEntry: boolean;
    sidebarEntryFailed: boolean;
    writeFailed?: ImmediateField;
    usageDisplay: FieldState;
    showSidebarQuota: FieldState;
    showModelMultiplier: FieldState;
    freeEnabled: FieldState;
    zdrEnabled: FieldState;
    usagePillStyle: FieldState;
    usagePillBorder: FieldState;
    appearanceTheme: FieldState;
    plan: FieldState;
    appliedAppearanceTheme: CcTheme;
    modelVisibility: Readonly<Record<string, boolean>>;
    pickerSaving: boolean;
    pickerFailed: boolean;
    enabledFailed: boolean;
    baseURL: FieldState;
    freeBaseURL: FieldState;
    usageEndpointURL: FieldState;
    proxyURL: FieldState;
    refreshMinutes: FieldState;
    streamIdleTimeoutMs: FieldState;
    requestPreparationTimeoutMs: FieldState;
    requestTimeoutMs: FieldState;
    retryMode: FieldState;
    retryMaxRetries: FieldState;
    retryMaxDelayMs: FieldState;
    maxImages: FieldState;
    maxRequestImageBytes: FieldState;
    requestImagePixelBudget: FieldState;
    requestImageMaxBytes: FieldState;
    models: CommandCodeModels;
    modelLimits: Omit<FieldState, 'text'>;
    modelLimitDraft: CcModelLimits;
}
export interface CommandCodeSectionFace extends FormActions, CcAccountsActions {
    hooks: {
        commandCode: SnapshotStore<CommandCodeSectionState>;
    };
    loadModels(): void;
    setEnabled(next: boolean): void;
    setSidebarEntry(next: boolean): void;
    setModelEnabled(id: string | readonly string[], next: boolean): void;
}
/** One controller owns the page's typed drafts and immediate account operations. */
export declare class CommandCodeSectionController {
    private readonly scope;
    private readonly ctx;
    private readonly readModels;
    private readonly readUsage;
    private readonly executeAccountCommand;
    private readonly calibrateUsageRemote?;
    private readonly drafts;
    private readonly store;
    private readonly unsubscribe;
    private saving;
    private failed;
    private pickerSaving;
    private pickerFailed;
    private enabledFailed;
    private sidebarEntryFailed;
    private writeFailed;
    private immediateSaving;
    private models;
    private modelsRequest;
    private face;
    private accountRows;
    private accountBusy;
    private accountRefreshing;
    private accountFailure;
    private accountEpoch;
    private accountsIdentity;
    private accountsLoaded;
    private disposed;
    private addition;
    constructor(scope: ConfigForm<CommandCodeSettings>, ctx: ClientContext, readModels?: () => Promise<RemoteResult<CcModelCatalog>>, readUsage?: (ref: string) => Promise<CcUsage>, executeAccountCommand?: ExecuteAccountCommand, calibrateUsageRemote?: ((input: UsageCalibrationInput) => Promise<CcUsage>) | undefined);
    dispose(): void;
    private publish;
    private blocked;
    private stored;
    private value;
    private retrySnapshotPlan;
    private field;
    private plan;
    private projection;
    private edit;
    private editStaged;
    private writeImmediate;
    editModelLimits(value: CcModelLimits): void;
    private resetField;
    save(): Promise<void>;
    setEnabled(next: boolean): Promise<void>;
    setSidebarEntry(next: boolean): Promise<void>;
    setModelEnabled(id: string | readonly string[], next: boolean): Promise<void>;
    private writePickerSetting;
    inject(): CommandCodeSectionFace;
    loadModels(): void;
    accountState(): CcAccountsState;
    syncAccounts(): void;
    refreshCredential(ref: string): void;
    refreshAccounts(): Promise<void>;
    private markUnreadable;
    calibrateAccountUsage(input: UsageCalibrationInput): Promise<CcUsage | null>;
    accountActions(): CcAccountsActions;
    private runAccountAction;
}
