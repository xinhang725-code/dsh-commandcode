/**
 * Shared contracts between the host slot registration, the page shell and the
 * sub-pages. Kept in one file so `src/client/index.ts` and every page agree on
 * a single injected shape.
 */
import type { InjectFace } from '@deepseek-ai/dsh-client-ui-slots'
import type {
  AnalyticsExport,
  AnalyticsQuery,
  AnalyticsReport,
  ConnectionProbeInput,
  ConnectionProbeResult,
  CcUsage,
  UsageCalibrationInput,
} from '../../contracts.ts'
import type { CommandCodeSectionFace, CommandCodeSectionState } from '../controller.ts'
import type { en } from '../presentation.ts'
import type { CommandCodeSectionInjected } from '../Section.tsx'

/** Tabs of the Command Code console page, in reading order. */
export const PAGE_TABS = ['overview', 'usage', 'accounts', 'models', 'appearance', 'advanced', 'about'] as const

export type PageTab = typeof PAGE_TABS[number]

/** Copy key of each tab's label. */
export const TAB_COPY: Readonly<Record<PageTab, keyof typeof en>> = {
  overview: 'tabOverview',
  usage: 'tabUsage',
  accounts: 'tabAccounts',
  models: 'tabModels',
  appearance: 'tabAppearance',
  advanced: 'tabAdvanced',
  about: 'tabAbout',
}

/** Reader surface the usage dashboard and calibration flow need. */
export interface PageReaders {
  readUsage?: (force?: boolean) => Promise<CcUsage>
  readAccountUsage?: (ref: string, force?: boolean) => Promise<CcUsage>
  calibrateUsage?: (input: UsageCalibrationInput) => Promise<CcUsage>
  readAnalytics?: (query: AnalyticsQuery, signal?: AbortSignal) => Promise<AnalyticsReport>
  exportAnalytics?: (query: AnalyticsQuery, signal?: AbortSignal) => Promise<AnalyticsExport>
}

/** Static injected face of the page slot: the settings face plus the readers. */
export interface PageInjected extends CommandCodeSectionInjected {
  readers: PageReaders
}

/** Props delivered by the host slot outlet (inject face spread flat). */
export type PageShellProps = Partial<InjectFace<PageInjected>>

/** Copy lookup used by the pages (same shape as the settings section's `t`). */
export type PageTranslate = (key: keyof typeof en, params?: Record<string, unknown>) => string

/** Business face every sub-page receives from the shell. */
export interface PageActions extends Omit<CommandCodeSectionFace, 'hooks'> {
  t: PageTranslate
  getLocale?: () => string
  readers?: PageReaders
  openPage?: (tab?: PageTab) => void
  probeConnection?: (input: ConnectionProbeInput) => Promise<ConnectionProbeResult>
}

/** Props every sub-page receives from the shell. */
export interface PageViewProps {
  state: CommandCodeSectionState
  actions: PageActions
  locale?: string
  /** Switch the page tab (the host panel is already open). */
  go: (tab: PageTab) => void
}
