import type { Context as ClientContext, Context } from '@deepseek-ai/cordis';
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client';
import { type CcModelCatalog } from '../contracts.ts';
import type { PageReaders, PageTab } from './pages/types.ts';
import { type SharedModelCatalog } from './model-catalog-store.ts';
import { type CommandCodeSettings, type ExecuteAccountCommand } from './controller.ts';
import { en } from './presentation.ts';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface SlotMap {
        'sidebar.footer.action': {
            kind: 'list';
            scope: 'root';
            owner: {
                wide: boolean;
            };
        };
    }
    interface LocaleNamespaceMap {
        /** The Command Code settings page and console page copy. */
        'settings.commandcode': keyof typeof en;
    }
}
export type { CommandCodeSectionProps } from './Section.tsx';
export type { CommandCodeSectionState, CommandCodeSettings } from './controller.ts';
export { COMMAND_CODE_NS } from './controller.ts';
export type { CommandCodeKey } from './presentation.ts';
export { PAGE_PANEL_ID, PAGE_SIDEBAR_ORDER } from './host-slots.ts';
export type { PageTab } from './pages/types.ts';
export { setPageTab } from './pages/nav.ts';
export declare const inject: string[];
export declare function apply(ctx: ClientContext): void;
export declare function accountCommands(ctx: Context): ExecuteAccountCommand;
export declare function registerUsagePill(ctx: Context, settings: ConfigForm<CommandCodeSettings>, selectAccount?: (ref: string) => Promise<boolean>, readers?: PageReaders, openPage?: (tab?: PageTab) => void, canOpenPage?: () => boolean, readModels?: () => Promise<CcModelCatalog>, catalog?: SharedModelCatalog): void;
