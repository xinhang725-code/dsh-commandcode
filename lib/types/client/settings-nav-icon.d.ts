/**
 * The Command Code glyph in the settings dialog's navigation.
 *
 * Prefers the DSH 0.2.2+ `settings.section.icon` slot seat and falls back to
 * a clean CSS-masked DOM stand-in on older shells until the seat is declared.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
/** Marks the one settings-navigation row this plugin owns. */
export declare const SETTINGS_NAV_MARKER = "data-commandcode-nav-icon";
/** The settings dialog's section rows rendered inside the settings panel `<nav>`. */
export declare const SETTINGS_NAV_ROW_SELECTOR = "[role=\"dialog\"] nav button";
/**
 * Whether one nav row is this plugin's own row.
 * An empty label matches nothing so an unresolved locale never claims rows.
 */
export declare function isOwnSettingsNavRow(rowText: string | null | undefined, wantedLabel: string): boolean;
/** The glyph as a CSS `mask-image` URL (pure black alpha mask). */
export declare function settingsNavMaskUrl(svg?: string): string;
/** Stylesheet for the marked row: hide the shell's default glyph and draw ours. */
export declare function settingsNavIconCss(maskUrl: string): string;
/**
 * Claim the settings nav row on hosts that never declare the icon seat.
 * Returns a cleanup that removes the marker, stylesheet and observer.
 */
export declare function startSettingsNavStandIn(resolveLabel: () => string): () => void;
/**
 * Mount the settings-navigation glyph: the host icon seat when it exists, the
 * DOM stand-in until then (and never after the seat appears).
 */
export declare function installSettingsNavIcon(ctx: ClientContext, resolveLabel: () => string): void;
