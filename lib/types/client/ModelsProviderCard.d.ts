/**
 * Adapter extension strip rendered inside Command Code's cards in DSH Settings → Models.
 *
 * Surfaces live route/key/Free status and provides a one-click jump into the
 * full Command Code settings section (since DSH's generic Models editor only
 * has curated forms for DeepSeek and pi-ai).
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client';
import type { CommandCodeSettings } from './controller.ts';
import { type ModelsProviderCardOwnerProps } from './host-slots.ts';
import { type CommandCodeKey } from './presentation.ts';
export interface ModelsProviderCardProps extends ModelsProviderCardOwnerProps {
    readonly settings: ConfigForm<CommandCodeSettings>;
    readonly t: (key: CommandCodeKey, params?: Record<string, unknown>) => string;
    readonly openSettings: () => boolean;
}
/**
 * Switch the Settings dialog directly to the Command Code section.
 *
 * Prefers DSH's `sidebar.settings` store seat (`actions.openSection`) and falls
 * back to clicking the plugin's own nav row inside the currently open Settings
 * dialog. Never throws if the host shell uses an unfamiliar structure.
 */
export declare function openCommandCodeSettingsSection(ctx: Pick<ClientContext, 'slots'>, resolveLabel: () => string, sectionId?: string, doc?: Document | undefined): boolean;
export declare function ModelsProviderCard({ provider, keyConfigured, settings, t, openSettings, }: ModelsProviderCardProps): import("react").JSX.Element;
