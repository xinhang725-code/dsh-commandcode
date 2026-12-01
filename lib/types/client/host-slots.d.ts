/**
 * Host slot declarations this plugin adds to the client SlotMap.
 *
 * The declarations mirror the published DSH host contracts verbatim, so the
 * plugin can use `main`, `sidebar.panellist` and `settings.section.icon`
 * without depending on unpublished host UI packages.
 */
/** Directory entry passed to the host `settings.models.provider-card` keyed slot. */
export interface ModelsProviderDirectoryEntry {
    readonly provider: string;
    readonly displayName: string;
    readonly settingsNs: string;
    readonly settingsPath: readonly string[];
    readonly active: boolean;
    readonly declared?: boolean;
    readonly defaultBaseURL?: string;
    readonly baseURLEnv?: readonly string[];
    readonly error?: string;
}
/** Owner props delivered by `@deepseek-ai/dsh-client-ui-settings-models` to `settings.models.provider-card`. */
export interface ModelsProviderCardOwnerProps {
    readonly provider: ModelsProviderDirectoryEntry;
    readonly configured: boolean;
    readonly keyConfigured: boolean;
}
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface SlotMap {
        /** Central panel selected by the matching sidebar entry id. */
        'main': {
            kind: 'keyed';
            scope: 'root';
        };
        /** Global panel rows under the host's Plugins row. */
        'sidebar.panellist': {
            kind: 'list';
            scope: 'root';
            owner: {
                size: number;
                active: boolean;
            };
        };
        /**
         * The glyph shown beside one settings section in the settings dialog's
         * navigation (DSH 0.2.2+). Older hosts fall back to the DOM stand-in.
         */
        'settings.section.icon': {
            kind: 'list';
            scope: 'root';
            owner: {
                size?: number;
            };
        };
        /**
         * One provider card's adapter extension area inside Settings → Models,
         * dispatched with `entryKey = settingsNs`.
         */
        'settings.models.provider-card': {
            kind: 'keyed';
            scope: 'root';
            owner: ModelsProviderCardOwnerProps;
        };
    }
}
/** Identity shared by the sidebar row and the `main` panel it opens. */
export declare const PAGE_PANEL_ID = "commandcode";
/** Settings-section key: the nav row, the settings page and its icon all share it. */
export declare const SETTINGS_SECTION_ID = "commandcode";
/** Host slot that supplies a settings-section nav glyph (DSH 0.2.2+). */
export declare const SETTINGS_SECTION_ICON_SLOT = "settings.section.icon";
/** Host keyed slot inside Settings → Models provider cards (entryKey = settingsNs). */
export declare const SETTINGS_MODELS_PROVIDER_CARD_SLOT = "settings.models.provider-card";
/** Host slot whose store seat owns the settings dialog section state. */
export declare const SIDEBAR_SETTINGS_SLOT = "sidebar.settings";
/** Directly below the plugin market (order 1) and above Scheduled tasks (order 10). */
export declare const PAGE_SIDEBAR_ORDER = 2;
/** Root-scoped navigation state the host exposes through `ctx.layout`. */
export interface CcPanelInfo {
    readonly activePanelId: string | null;
}
/** Host observable surface (snapshot + subscribe), as used by React consumers. */
export interface CcHostObservable<T> {
    getSnapshot(): T;
    subscribe(listener: () => void): () => void;
}
/** The subset of the host `ctx.layout` service this plugin uses. */
export interface CcLayoutService {
    readonly panelInfo: CcHostObservable<CcPanelInfo>;
    selectPanel(id: string | null): void;
}
