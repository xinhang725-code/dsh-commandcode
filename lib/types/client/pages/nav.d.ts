import type { PageTab } from './types.ts';
export declare const pageTabStore: import("@deepseek-ai/dsh-client-store").SnapshotStore<"models" | "accounts" | "usage" | "about" | "overview" | "appearance" | "advanced">;
/** Select one tab for the next render (also used before the panel is opened). */
export declare function setPageTab(tab: PageTab): void;
/** Reset the selected tab back to Overview (used by tests between cases). */
export declare function resetPageTab(): void;
/** Read the selected tab; re-renders on change. */
export declare function usePageTab(): PageTab;
