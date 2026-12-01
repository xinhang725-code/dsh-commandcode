import { type ReactNode } from 'react';
import type { PageViewProps } from './types.ts';
/** Build a safe, credential-free Markdown diagnostics block for issue reports. */
export declare function buildDiagnosticsMarkdown(state: PageViewProps['state'], historyAvailable: boolean): string;
export declare function AboutPage({ state, actions, locale }: PageViewProps): ReactNode;
