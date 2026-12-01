/**
 * Host slot declarations this plugin adds to the client SlotMap.
 *
 * The declarations mirror the published DSH host contracts verbatim, so the
 * plugin can use `main`, `sidebar.panellist` and `settings.section.icon`
 * without depending on unpublished host UI packages.
 */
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
    }
}
/** Identity shared by the sidebar row and the `main` panel it opens. */
export declare const PAGE_PANEL_ID = "commandcode";
/** Settings-section key: the nav row, the settings page and its icon all share it. */
export declare const SETTINGS_SECTION_ID = "commandcode";
/** Host slot that supplies a settings-section nav glyph (DSH 0.2.2+). */
export declare const SETTINGS_SECTION_ICON_SLOT = "settings.section.icon";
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
