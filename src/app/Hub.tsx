import { outlook } from '../application/planner'
import { ExploreMotif } from './VisualArt'
import { weeklyAction } from '../application/guidance'
import { Path } from './Paths'
import { ArrowRight, CalendarCheck, ChartLine, Coins, ListChecks, Heart, ShoppingBag, Sprout, CalendarDays, Target, Wallet, Sparkles } from 'lucide-react'
import { Goal, PurchaseLink, type Props } from './Dashboard'
import { displayDate, goalMessage, progressText } from '../application/overview'
import { formatMoney as money } from '../domain/money'
import { Outlook, SmallSpending } from './Planning'
import { Signals } from './Signals'
import { Weekly } from './Review'
import type { Route } from './routes'
import { routeHref, routeTitles } from './routes'

const sliceColors = [
  'var(--mw-chart-1)',
  'var(--mw-chart-2)',
  'var(--mw-chart-3)',
  'var(--mw-chart-4)',
]

function Planner({ view: { funds, slices, status }, open, workspace, today }: Props) {
  const { period, daily, flexible, balance, uncoveredEssentials, unfunded } = funds
  const estimate = outlook(workspace.goal, workspace.plan, today)
  const showSplit = !funds.shortfall && balance > 0
  return <section className="panel goal planner single" aria-label="Daily spending allowance">
    <div className="planner-hero">
      <strong className="balance-value mw-money">{money(flexible)}</strong>{' '}
      <span className="muted">available to spend</span>
      {daily !== null && period.end && (
        <p className="planner-daily">
          <strong>{money(daily)}/day</strong> · through {displayDate(period.end)}
        </p>
      )}
    </div>
    {unfunded > 0 && <p className="warning">{workspace.debts.length ? 'Cash short by ' : 'Spending exceeds income by '}{money(unfunded)}.</p>}
    {funds.uncoveredPrincipal > 0 && <p className="warning">Short for repayments · {money(funds.uncoveredPrincipal)}</p>}
    {uncoveredEssentials > 0 && <p className="warning">Upcoming costs short by {money(uncoveredEssentials)}.</p>}
    <div className="funds-map">
      {showSplit && (
        <div className="stacked-bar" role="img" aria-label={'Money split out of ' + money(balance) + ': ' + slices.map(s => s.label + ' ' + money(s.value)).join(', ')}>
          {slices.map((s, i) => s.width > 0 && (
            <span
              key={s.label}
              style={{
                width: s.width + '%',
                background: sliceColors[i % sliceColors.length],
              }}
            />
          ))}
        </div>
      )}
      <ul className="split-legend">
        {slices.map((s, i) => (
          <li key={s.label} className="line">
            <span className="with-icon">
              <i className="legend-dot" style={{ background: sliceColors[i % sliceColors.length] }} aria-hidden="true" />
              {s.label}
            </span>
            <b className="mw-money">{money(s.value)}</b>
          </li>
        ))}
        {!workspace.plan && <li className="line muted"><span>Upcoming costs</span><span>Not set</span></li>}
        <li className="line split-total"><strong>Total money</strong><b className="mw-money">{money(balance)}</b></li>
      </ul>
    </div>
    {daily === null && <p className="muted">{period.status === 'review' ? 'Review your planning period.' : 'Set a period and upcoming costs for a daily estimate.'}</p>}
    <button className="primary" onClick={() => open({ kind: 'plan' })}>{workspace.plan ? 'Update upcoming costs' : 'Set spending plan'}</button>
    {status && <a className="path" href="#/feasibility"><Target size={20} aria-hidden /><span>{workspace.goal?.title || 'Goal'} · {progressText(status.progress)} saved</span>
      {estimate ? <small>{estimate.shortfall ? money(estimate.shortfall) + ' short' : estimate.surplus ? money(estimate.surplus) + ' extra' : 'On target'}</small> : <small>Check goal →</small>}</a>}
    <a className="back-link" href="#/buy">Before you buy <ArrowRight size={15} aria-hidden /></a>
  </section>
}

function WeeklyStep({ workspace, today }: Props) {
  const action = weeklyAction(workspace, today)
  return (
    <a className="next-step-card line" href={action.href}>
      <span className="with-icon">
        <Sparkles size={18} aria-hidden="true" />
        <span><small className="next-step-eyebrow">Suggested next step</small><strong>{action.label}</strong></span>
      </span>
      <span aria-hidden="true">→</span>
    </a>
  )
}

export default function Hub({ route, ...props }: Props & { route: Route }) {
  const { view, workspace, open } = props
  if (route === 'spending') return <Planner {...props} />
  if (route === 'feasibility') return <div className="planner panel story single">
    <a className="back-link" href="#/plan">← Back to Plan</a>
    {!view.status ? <button className="primary" onClick={() => open({ kind: 'goal' })}>Set a goal</button> : <>
      <h2>{workspace.goal?.title || 'My savings'}</h2>
      <p>{goalMessage(view.status)}</p>
      <Outlook {...props} />
      <button className="outline" onClick={() => open({ kind: 'plan' })}>Edit savings estimate</button>
      <Path to="what-if" icon={Coins} />
    </>}
  </div>
  if (route === 'plan') {
    const hasDebts = view.ledger.owed > 0 || view.ledger.due > 0
    const hasTemplates = workspace.templates.length > 0
    const debtHint = hasDebts ? money(view.ledger.owed) + ' / ' + money(view.ledger.due) : undefined
    const regularHint = hasTemplates ? String(workspace.templates.length) : undefined
    return <div className="hub">
      <div className="stack">
        <Goal {...props} manage />
        {!workspace.goal && <Path to="goals" icon={Target} />}
        <PurchaseLink />
        <section className="explore-grid" aria-label="Explore and learn">
          <a className="explore-tile is-grow" href={routeHref('grow')} aria-label={routeTitles.grow}>
            <span className="explore-icon is-grow" aria-hidden="true"><Sprout size={20} /></span>
            <strong>Grow</strong>
            <small>Compounding & risk</small>
            <ExploreMotif kind="grow" />
          </a>
          <a className="explore-tile is-wish" href={routeHref('wishlist')} aria-label={routeTitles.wishlist}>
            <span className="explore-icon is-wish" aria-hidden="true"><Heart size={20} /></span>
            <strong>Things I want</strong>
            <small>{workspace.wishlist.filter(w => w.state === 'planned').length || 'Save ideas'}</small>
            <ExploreMotif kind="wish" />
          </a>
        </section>
      </div>
      <div className="stack">
        <section className="directory">
          <div className="line dir-head">
            <h2>Your spending</h2>
            <span className="available">{money(view.funds.flexible)} available to spend</span>
          </div>
          {view.funds.shortfall > 0 && <p className="warning">Short by {money(view.funds.shortfall)} across your plans</p>}
          <Path to="spending" icon={CalendarDays} hint={view.funds.daily === null ? undefined : money(view.funds.daily) + '/day'} />
          <Path to="limits" icon={ShoppingBag} />
          <Path to="forecast" icon={ChartLine} />
          <Path to="feasibility" icon={Target} />
          <Path to="what-if" icon={Coins} />
        </section>
        <section className="directory directory-quiet">
          <h2>Money records</h2>
          <Path to="wallets" icon={Wallet} hint={view.ledger.balance !== 0 ? money(view.ledger.balance) : undefined} />
          <Path to="debts" icon={ListChecks} label="I owe / Owed to me" {...(debtHint ? { hint: debtHint } : {})} />
          <Path to="regular" icon={CalendarCheck} {...(regularHint ? { hint: regularHint } : {})} />
        </section>
      </div>
    </div>
  }
  if (route === 'progress') return <a className="back-link progress-back" href="#/insights">← Review</a>
  if (route === 'insights') return <div className="hub">
    <div className="panel"><Weekly {...props} /></div>
    <div className="stack">
      <WeeklyStep {...props} />
      <Signals {...props} compact />
      <div className="directory">
        <Path to="progress" icon={Target} label="My progress" hint="Habit Points" />
        <Path to="plan" icon={Coins} label="My savings" hint={view.status ? progressText(view.status.progress) + ' saved' : 'Set a goal'} />
        <Path to="grow" icon={Sprout} />
      </div>
      <SmallSpending {...props} />
    </div>
  </div>

  return null
}
