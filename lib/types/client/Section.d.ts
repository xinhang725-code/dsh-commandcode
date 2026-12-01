import { type en } from './presentation.ts';
import type { CcAccountsActions, CcAccountsState, CcModelLimit, CcModelLimits, CommandCodeModels, TextField, EditableField, CommandCodeSectionFace, CommandCodeSectionState } from './controller.ts';
import { type ConnectionProbeInput, type ConnectionProbeResult, type ModelSource, type CcPlan } from '../contracts.ts';
import type { InjectFace } from '@deepseek-ai/dsh-client-ui-slots';
export declare function HintMark(props: {
    hint: string;
}): import("react").JSX.Element;
export declare function HintText(props: {
    id: string;
    hint: string;
}): import("react").JSX.Element;
type AccountTranslate = (key: keyof typeof en, params?: Record<string, unknown>) => string;
export declare function AccountsCard({ state, actions, writable, t, locale, fallbackPlan, addRequest, defaultOpen, surface }: {
    state: CcAccountsState;
    actions: CcAccountsActions;
    writable: boolean;
    t: AccountTranslate;
    locale?: string;
    fallbackPlan?: CcPlan;
    /**
     * Rising counter from a page-level "Add account" action. The page owns the
     * button, the card owns the editor: asking through a counter keeps one add
     * form (and its draft state) instead of a second copy on the page.
     */
    addRequest?: number;
    /** The console page shows the rows by default; the settings section keeps its fold. */
    defaultOpen?: boolean;
    /** Settings keeps the hairline card; the console page draws a real card. */
    surface?: 'settings' | 'page';
}): import("react").JSX.Element;
type ModelTranslate = (key: keyof typeof en, params?: Record<string, unknown>) => string;
export declare function hasCapacityOverride(limit: CcModelLimit | null | undefined): boolean;
type ModelSortMode = 'default' | 'multiplier' | 'context' | 'release';
type ModelFilterMode = 'all' | 'enabled' | 'disabled' | 'new' | 'custom' | 'deprecated';
interface BatchUndoState {
    keys: readonly string[];
    restoreTo: boolean;
    action: 'enable' | 'disable';
    count: number;
}
interface ModelViewState {
    query: string;
    filter: ModelFilterMode;
    sortMode: ModelSortMode;
    batchUndo: BatchUndoState | null;
    setQuery: (next: string) => void;
    setFilter: (next: ModelFilterMode) => void;
    setSortMode: (next: ModelSortMode) => void;
    setBatchUndo: (next: BatchUndoState | null) => void;
}
/** Every control here applies immediately; the editor only stages what the
 *  reader is still typing (Capacity commits a settled value). */
export declare function ModelEditor({ source, models, draft, modelVisibility, t, locale, disabled, visibilitySaving, onEdit, onModelEnabled, plan, view }: {
    source?: ModelSource;
    models: CommandCodeModels;
    draft: CcModelLimits;
    modelVisibility: Readonly<Record<string, boolean>>;
    t: ModelTranslate;
    locale?: string;
    disabled: boolean;
    visibilitySaving: boolean;
    onEdit: (next: CcModelLimits) => void;
    onModelEnabled: (id: string | readonly string[], enabled: boolean) => void;
    plan?: CcPlan;
    view?: ModelViewState;
}): import("react").JSX.Element;
export type { CommandCodeSectionState } from './controller.ts';
/** Section copy lookup, including the optional `{name}` template params. */
type SectionTranslate = (key: keyof typeof en, params?: Record<string, unknown>) => string;
/** Injected dependencies of {@link CommandCodeSection} (slot `inject`). */
export interface CommandCodeSectionInjected extends CommandCodeSectionFace {
    /** Section copy. */
    t: SectionTranslate;
    /** Read at render time because the Host caches injected values across locale changes. */
    getLocale?: () => string;
    /**
     * Opens the full sidebar page from the settings section. Optional: hosts that
     * never register the page simply leave the secondary button out.
     */
    openPage?: () => void;
    /** Safely probes gateway reachability from the Host without exposing credentials. */
    probeConnection?: (input: ConnectionProbeInput) => Promise<ConnectionProbeResult>;
}
/** Props delivered by the slot outlet: the inject face spread flat. */
export type CommandCodeSectionProps = Partial<InjectFace<CommandCodeSectionInjected>>;
/**
 * The Appearance tab's card, organized into three clear domains:
 * 1) Global interface theme (with miniature Bento previews),
 * 2) Conversation input bar (display mode + causal muted 3×2 style/sandbox grid + border),
 * 3) Sidebar & model picker toggles.
 */
export declare function AppearanceSettings({ state, t, disabled, saving, onEdit, resetField, surface }: {
    state: CommandCodeSectionState;
    t: SectionTranslate;
    disabled: boolean;
    saving: boolean;
    onEdit: (field: TextField, text: string) => void;
    resetField: (field: EditableField) => void;
    surface?: 'settings' | 'page';
}): import("react").JSX.Element;
/**
 * The Advanced tab's card: connection overrides, cache/timeout tuning and the
 * image budget, closed by the reset-all row. Extracted from `Loaded` unchanged
 * so the full page can carry the same fields.
 */
export declare function AdvancedSettings({ state, t, locale, disabled, saving, invalidLabel, edit, resetField, probeConnection, surface }: {
    state: CommandCodeSectionState;
    t: SectionTranslate;
    locale?: string;
    disabled: boolean;
    saving: boolean;
    invalidLabel: string;
    edit: (field: TextField, text: string) => void;
    resetField: (field: EditableField) => void;
    probeConnection?: (input: ConnectionProbeInput) => Promise<ConnectionProbeResult>;
    surface?: 'settings' | 'page';
}): import("react").JSX.Element;
/**
 * The Models tab's card: the Go/Free source tabs, the listing status and the
 * capacity editor. The selected source is local (as it was in `Loaded`), so the
 * page and the section behave the same on remount.
 */
export declare function ModelsSettings({ state, t, locale, disabled, onEdit, setModelEnabled, loadModels, onEnableFree, surface }: {
    state: CommandCodeSectionState;
    t: SectionTranslate;
    locale?: string;
    disabled: boolean;
    onEdit: (value: CcModelLimits) => void;
    setModelEnabled: (id: string | readonly string[], next: boolean) => void;
    loadModels: () => void;
    onEnableFree?: () => void;
    surface?: 'settings' | 'page';
}): import("react").JSX.Element;
/**
 * Render the Command Code settings page.
 * @param props - locale copy, the page snapshot, and its form actions.
 * @returns the section.
 */
export declare function CommandCodeSection(props: CommandCodeSectionProps): import("react").JSX.Element | null;
