/** Accounts sub-page of the Command Code console. */
import { AccountsCard } from '../Section.tsx'
import { CC_PLANS, DEFAULT_CC_PLAN, type CcPlan } from '../../contracts.ts'
import type { PageViewProps } from './types.ts'
import css from './SettingsPages.module.css'

export function AccountsPage({ state, actions, locale }: PageViewProps) {
  const t = actions.t
  const fallbackPlan: CcPlan = (CC_PLANS as readonly string[]).includes(state.plan?.text ?? '')
    ? (state.plan.text as CcPlan) : DEFAULT_CC_PLAN
  return <div className={css.page}>
    <AccountsCard state={state.accounts} actions={actions} writable={state.writable} t={t} locale={locale}
      fallbackPlan={fallbackPlan} defaultOpen surface="page" />
    <p className={css.footnote}>{t('accountsPageHint')}</p>
  </div>
}
