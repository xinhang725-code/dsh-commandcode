/** Sidebar page tab: the full usage dashboard extracted from AnalyticsDialog. */
import type { CcAccount } from '../../contracts.ts'
import { AnalyticsDashboard } from '../AnalyticsDialog.tsx'
import type { PageViewProps } from './types.ts'
import css from './UsagePage.module.css'

function toAccounts(entries: PageViewProps['state']['accounts']['entries']): CcAccount[] {
  return entries.map(({ id, name, apiKeyEnv }) => ({ id, name, apiKeyEnv }))
}

export function UsagePage(props: PageViewProps) {
  const { state, actions } = props
  const { readAnalytics, exportAnalytics, readAccountUsage } = actions.readers ?? {}
  if (readAnalytics === undefined) {
    return (
      <div className={css.page}>
        <section className={css.unavailable} role="status">
          <p>{actions.t('analyticsUnavailable')}</p>
        </section>
      </div>
    )
  }
  return (
    <div className={css.page}>
      <AnalyticsDashboard
        variant="page"
        readAnalytics={readAnalytics}
        exportAnalytics={exportAnalytics}
        readQuota={readAccountUsage}
        accounts={toAccounts(state.accounts.entries)}
        activeRef={state.accounts.activeRef}
        theme={state.appliedAppearanceTheme}
        t={actions.t}
        getLocale={actions.getLocale}
      />
    </div>
  )
}
