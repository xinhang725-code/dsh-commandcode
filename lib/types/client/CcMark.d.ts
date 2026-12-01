/** Sidebar row icon and page brand mark for Command Code. */
import type { ReactElement } from 'react';
/**
 * The Command Code `>_` terminal mark inside a rounded frame. Kept as data so
 * the React row icon, the settings-navigation CSS mask and the package icon
 * (`assets/icon.svg`, pinned by `tests/icon.client.spec.tsx`) cannot drift apart.
 */
export declare const CC_ROW_GEOMETRY: {
    readonly viewBox: 24;
    readonly strokeWidth: 2;
    readonly frame: {
        readonly x: 2.75;
        readonly y: 4;
        readonly width: 18.5;
        readonly height: 16;
        readonly rx: 4;
    };
    readonly chevron: "M7.25 9.25L10.75 12l-3.5 2.75";
    readonly cursor: "M12.75 14.75h4.25";
    readonly cursorStrokeWidth: 2.2;
};
/**
 * The row mark as one standalone black SVG, for a CSS `mask-image`.
 * A mask reads alpha only, so every paint is pure black; the visible colour
 * comes from the masked element's `background-color: currentColor`.
 * @returns the self-contained SVG source (needs `xmlns` as a data URI document).
 */
export declare function ccRowMaskSvg(): string;
/** Monochrome chevron-cursor mark inside the colored page logo. */
export declare function CcMark(props: {
    size?: number;
    className?: string;
}): ReactElement;
/** Colored square mark used by the page header and the About page. */
export declare function CcLogo(props: {
    size?: number;
    className?: string;
}): ReactElement;
/**
 * Sidebar row occupant: the host supplies the square edge and the active flag;
 * the icon inherits currentColor so the host's selected colour applies.
 * @param owner - slot owner props (the settings nav icon seat passes `size` too).
 * @returns the monochrome mark.
 */
export declare function CcRowIcon(owner: {
    size?: number;
    active?: boolean;
}): ReactElement;
