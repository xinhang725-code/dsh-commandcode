import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client';
import type { CommandCodeSettings } from './controller.ts';
import type { SharedModelCatalog } from './model-catalog-store.ts';
import { type MultiplierTranslate } from './quota-badge.ts';
export interface ModelLabelInjected {
    settings: ConfigForm<CommandCodeSettings>;
    catalog: SharedModelCatalog;
    t: MultiplierTranslate;
    getLocale?: () => string;
}
export type ModelLabelProps = PropsRuntime<'conversation.input.model.label'> & Partial<ModelLabelInjected>;
/**
 * Render Command Code (`dsh-commandcode` and `dsh-commandcode-free`) option
 * labels with their live quota multiplier or green Free badge, while preserving
 * other providers' native `model.badge`.
 */
export declare function ModelLabel({ provider, model, placement, settings, catalog, t, getLocale }: ModelLabelProps): import("react").JSX.Element;
