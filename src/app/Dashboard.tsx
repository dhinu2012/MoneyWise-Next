import { GoalEmblem } from './GoalEmblem'
import { MoneyAmount } from './MoneyAmount'
import { EmptyWalletArt } from './VisualArt'
import { useState } from 'react'
import { Sheet } from './Sheet'
import type { Route } from './routes'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, ChartPie, Plus, Sparkles, Target, Wallet, Lightbulb, CalendarDays } from 'lucide-react'
import { Signals } from './Signals'
import { lazy, Suspense } from 'react'
const Hub = lazy(() => import('./Hub'))
import { m, useReducedMotion } from 'motion/react'
import { progressText, displayDate, goalMessage, overview } from '../application/overview'
import type { Overview } from '../application/overview'
import { history } from '../domain/ledger'
import { formatMoney as money } from '../domain/money'
import { Entries, type PageProps } from './Entries'
import type { Action } from './useTracker'

export type Props = PageProps & { view: Overview, today: string }

function shortDate(date: string, today: string) {
  const options: Intl.DateTimeFormatOptions = date.slice(0, 4) === today.slice(0, 4)
    ? { day: 'numeric', month: 'short', timeZone: 'UTC' }
    : { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
  return new Intl.DateTimeFormat('en-GB', options).format(new Date(date + 'T00:00:00Z'))
}

function Balance({ workspace, view, open, today, demo, act }: Props & { demo?: boolean | undefined, act?: Action | undefined }) {
  const { funds, ledger } = view
  const [show, set] = useState(false)
  const [skipError, setSkipError] = useState('')
  const reduced = useReducedMotion()
  const empty = !workspace.transactions.length && !workspace.plan && !workspace.debts.length
  const hasDebts = workspace.debts.length > 0 && (ledger.debtIn > 0 || ledger.debtOut > 0)
  const netLoans = ledger.debtIn - ledger.debtOut
  const end = funds.period.end
  const endDate = end ? shortDate(end, today) : ''
  const showWelcome = empty && !demo && !workspace.preferences.onboardingCompleted

  if (empty) {
    return (
      <section className="balance-card balance-empty" aria-label="Balance">
        <div className="line">
          <h2>{showWelcome ? 'Where does your pocket money go?' : 'Available to spend'}</h2>
          <Wallet aria-hidden size={22} />
        </div>
        <EmptyWalletArt />
        <m.strong key={funds.flexible} className="hero-money mw-money"
          initial={reduced ? false : { opacity: 0.72, y: 4 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.16 }}>
          <MoneyAmount value={money(funds.flexible)} />
        </m.strong>
        <p className="hero-sub">
          {showWelcome
            ? 'Start with fictional pocket money or explore the demo.'
            : 'Add pocket money to see what you can spend.'}
        </p>
        <div className="actions hero-actions">
          <button
            className="lime"
            onClick={() => {
              if (showWelcome && act) {
                const issue = act({ kind: 'onboard' }, 'Ready to track')
                if (issue) return setSkipError(issue)
              }
              open({ kind: 'entry', type: 'income' })
            }}
          >
            {showWelcome ? 'Start tracking' : 'Add money'}
          </button>
          <button className="hero-outline" onClick={() => open({ kind: 'entry' })}>
            Record expense
          </button>
        </div>
        {showWelcome && act && (
          <button
            type="button"
            className="hero-skip"
            onClick={() => setSkipError(act({ kind: 'onboard' }, 'Ready to track'))}
          >
            Skip
          </button>
        )}
        {skipError && <p role="alert" className="hero-error">{skipError}</p>}
      </section>
    )
  }

  return <>
    <section className="balance-card" aria-label="Balance">
      <div className="line"><h2>Available to spend</h2><Wallet aria-hidden size={22} /></div>
      <m.strong
        key={funds.flexible}
        className="hero-money mw-money"
        initial={reduced ? false : { opacity: 0.72, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.16 }}
      >
        <MoneyAmount value={money(funds.flexible)} />
      </m.strong>
      {funds.daily !== null && endDate && (
        <a className="daily-link" href="#/spending">
          About {money(funds.daily)} a day through {endDate} <ArrowRight size={15} aria-hidden />
        </a>
      )}
      {!funds.shortfall && ledger.balance > 0 && view.slices.some(s => s.width > 0) && (
        <div className="hero-ribbon" aria-hidden="true">
          <div className="hero-ribbon-track">
            {view.slices.map((s) => s.width > 0 && (
              <span
                key={s.label}
                style={{
                  width: `${s.width}%`,
                  background:
                    s.label === 'Saved for goals' ? 'var(--mw-alloc-reserved)' :
                    s.label === 'Money to repay' ? 'var(--mw-alloc-owed)' :
                    s.label === 'Upcoming costs' ? 'var(--mw-alloc-essentials)' :
                    'var(--mw-alloc-flexible)',
                }}
              />
            ))}
          </div>
          <div className="hero-ribbon-legend">
            {view.slices.filter(s => s.value > 0).map(s => (
              <span key={s.label}>
                <i style={{
                  background:
                    s.label === 'Saved for goals' ? 'var(--mw-alloc-reserved)' :
                    s.label === 'Money to repay' ? 'var(--mw-alloc-owed)' :
                    s.label === 'Upcoming costs' ? 'var(--mw-alloc-essentials)' :
                    'var(--mw-alloc-flexible)',
                }} />
                {s.label === 'Saved for goals' ? 'Saved' :
                  s.label === 'Money to repay' ? 'To repay' :
                  s.label === 'Upcoming costs' ? 'Upcoming' : 'Free'}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="line total-money">
        <span>
          Total money
          {hasDebts && (
            <small className="loan-note">
              {' '}· incl. {netLoans >= 0 ? '+' : '−'}{money(Math.abs(netLoans))} loans
            </small>
          )}
        </span>
        <strong className="balance-value mw-money">{money(ledger.balance)}</strong>
      </div>
      {ledger.balance < 0 && <p className="hero-sub">{workspace.debts.length ? 'Cash out exceeds cash in.' : 'Spending exceeds recorded income.'}</p>}
      <div className="totals">
        <div><span><ArrowDownLeft size={15} aria-hidden /> Received</span><strong className="mw-money">{money(ledger.income)}</strong></div>
        <div><span><ArrowUpRight size={15} aria-hidden /> Spent</span><strong className="mw-money">{money(ledger.spent)}</strong></div>
      </div>
      <button className="line reconcile" onClick={() => set(true)}>My money breakdown <ArrowRight size={17} aria-hidden /></button>
    </section>
    {show && <Sheet title="My money breakdown" close={() => set(false)}>
      <dl className="facts">
        <dt>Received</dt><dd>{money(ledger.income)}</dd>
        <dt>Spent</dt><dd>−{money(ledger.spent)}</dd>
        {!!workspace.debts.length && <><dt>Borrowed or returned to me</dt><dd>+{money(ledger.debtIn)}</dd>
          <dt>Lent or paid back</dt><dd>−{money(ledger.debtOut)}</dd></>}
        <dt>Total money</dt><dd>{money(ledger.balance)}</dd>
        <dt>Saved for goals</dt><dd>{money(funds.reserved)}</dd>
        <dt>Money to repay</dt><dd>{money(funds.owed)}</dd>
        <dt>Upcoming costs</dt><dd>{money(funds.essentials)}</dd>
        <dt>Available to spend</dt><dd>{money(funds.flexible)}</dd>
      </dl>
      <a className="outline" href="#/wallets">Wallets</a>
      <a className="outline" href="#/spending">Spending plan</a>
    </Sheet>}
  </>
}

export function Goal({ workspace, view, open, manage }: Props & { manage: boolean }) {
  const { goal } = workspace
  const { status, maxReserve } = view
  const reduced = useReducedMotion()
  if (!goal || !status) return (
    <section className="panel empty-state">
      <div className="empty-goal-row">
        <span className="symbol"><Target size={22} aria-hidden /></span>
        <div>
          <h2>{workspace.completedGoals?.length ? 'What’s your next goal?' : 'No savings goal'}</h2>
          <p>Set a target and date to see your daily saving pace.</p>
        </div>
      </div>
      {!!workspace.completedGoals?.length && <a className="back-link" href="#/goals">Completed goals · {workspace.completedGoals.length}</a>}
      <button className="primary" onClick={() => open({ kind: 'goal' })}><Plus size={18} aria-hidden />Set a goal</button>
    </section>
  )
  const progress = progressText(status.progress)
  return (
    <section className="panel goal">
      <div className="line section-title">
        <span className="with-icon"><Target size={18} aria-hidden />Savings goal</span>
        {manage ? <button className="text-button" onClick={() => open({ kind: 'goal' })}>Edit goal</button> :
          <a href="#/plan">Manage <ArrowRight size={15} aria-hidden /></a>}
      </div>
      <div className="ambition">
        {!manage ? (
          <div
            role="progressbar"
            aria-label="Savings progress"
            aria-valuenow={status.progress}
            aria-valuetext={progress + ' saved'}
          >
            <GoalEmblem title={goal.title} progress={status.progress} />
          </div>
        ) : (
          <GoalEmblem title={goal.title} progress={status.progress} />
        )}
        <div>
          <h2>{goal.title || 'My savings'}</h2>
          <div className="goal-gap-line">
            {status.gap > 0 ? <strong>{money(status.gap)} to go</strong> : <strong>Target met</strong>}
            <span className="goal-pct">{progress}</span>
          </div>
          <p className="with-icon muted">
            <CalendarDays aria-hidden size={15} />
            {money(status.reserved)} of {money(goal.targetPaise)} · Due {displayDate(goal.deadline)}
          </p>
        </div>
      </div>
      {manage && (
        <div className="goal-progress">
          <div role="progressbar" aria-label="Savings progress" aria-valuenow={status.progress}
            aria-valuetext={progress + ' saved'} className="track">
            <m.span initial={false} animate={{ width: status.progress + '%' }} transition={{ duration: reduced ? 0 : 0.24 }} />
          </div>
        </div>
      )}
      <div className="tip"><Lightbulb aria-hidden size={17} /><span>{goalMessage(status)}</span></div>
      {!manage && status.gap > 0 && (view.funds.shortfall || !view.funds.flexible
        ? <a className="goal-next" href="#/spending">Check my spending plan →</a>
        : status.status === 'overdue' ? <a className="goal-next" href="#/plan">Review my deadline →</a> :
          <button className="outline" onClick={() => open({ kind: 'reserve' })}>Add to my savings</button>)}
      {!status.gap && <a className="primary" href="#/goals">Complete in My goals</a>}
      {manage && <>
        <a className="line" style={{ minHeight: '44px' }} href="#/goals">My goals ({1 + workspace.otherGoals.length}) <ArrowRight size={17} aria-hidden /></a>
        <div className="actions">
          <button className="primary" disabled={!maxReserve} onClick={() => open({ kind: 'reserve' })}>Add to savings</button>
          <button className="outline" disabled={!status.reserved} onClick={() => open({ kind: 'release' })}>Use savings</button>
        </div>
      </>}
    </section>
  )
}

function Spending({ view, home }: { view: Overview, home: boolean }) {
  const { spending, ledger } = view
  const reduced = useReducedMotion()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const activeId = hoverId ?? selectedId
  const top = spending[0]
  if (!top) return (
    <section className="open-section">
      <h2>{home ? 'Spending by category' : 'No spending insights'}</h2>
      <div className="blank"><ChartPie size={26} aria-hidden /><p>No expenses to chart yet.</p></div>
    </section>
  )
  const colors = new Map(spending.map(({ categoryId }, index) => {
    const slot = index === spending.length - 1 && index % 5 === 0 && index > 0 ? 2 : index % 5 + 1
    return [categoryId, 'var(--mw-chart-' + slot + ')']
  }))
  const color = (id: string) => colors.get(id)
  const active = spending.find(s => s.categoryId === activeId) ?? null
  const centerValue = active ? money(active.spent) : money(ledger.spent)
  const centerSub = active ? active.shareText : 'All time'
  return (
    <section className="open-section spending" aria-label="Spending breakdown">
      <div className="line section-title">
        <h2>Spending by category</h2>
        {home && <a href="#/breakdown" aria-label="All-time spending"><ArrowRight size={19} aria-hidden /></a>}
      </div>
      {money(ledger.spent).length > 7 && <p className="muted">All time · {money(ledger.spent)} spent</p>}
      <div className="chart" onMouseLeave={() => setHoverId(null)}>
        <svg className="donut-svg" viewBox="0 0 120 120" role="img" aria-label={'Expenses by category, ' + money(ledger.spent) + ' total. ' + spending.map(s => s.name + ' ' + s.shareText).join(', ')}>
          {spending.map(item => {
            const isSel = activeId === item.categoryId
            const isDim = activeId !== null && !isSel
            const dash = Math.max(0.5, item.share - 0.8)
            return (
              <m.circle
                key={item.categoryId}
                className={isSel ? 'is-active' : isDim ? 'is-dim' : undefined}
                fill="none"
                stroke={color(item.categoryId)}
                strokeWidth="15"
                cx="60" cy="60" r="48" pathLength="100" transform="rotate(-90 60 60)"
                initial={false}
                animate={{ strokeDasharray: dash + ' 100', strokeDashoffset: -item.start }}
                transition={{ duration: reduced ? 0 : 0.24 }}
                onMouseEnter={() => setHoverId(item.categoryId)}
                onClick={() => setSelectedId(prev => prev === item.categoryId ? null : item.categoryId)}
              />
            )
          })}
          {centerValue.length <= 7 && <>
            <text x="60" y="57" textAnchor="middle" fill="var(--mw-ink)" fontSize="14" fontWeight="650">{centerValue}</text>
            <text x="60" y="72" textAnchor="middle" fill="var(--mw-muted)" fontSize="10">{centerSub}</text>
          </>}
        </svg>
        <ul className="legend">
          {(home ? spending.slice(0, 3) : spending).map(item => {
            const isSel = activeId === item.categoryId
            const isDim = activeId !== null && !isSel
            return (
              <li
                key={item.categoryId}
                className={`is-interactive${isSel ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                onMouseEnter={() => setHoverId(item.categoryId)}
                onClick={() => setSelectedId(prev => prev === item.categoryId ? null : item.categoryId)}
              >
                <i style={{ backgroundColor: color(item.categoryId) }} />
                <span>{item.name}</span><span>{item.shareText}</span><strong>{money(item.spent)}</strong>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="tip"><Lightbulb aria-hidden size={17} />
        <span>{active ? `${active.name}: ${money(active.spent)} (${active.shareText}).` : <>{top.name} made up <strong>{top.shareText}</strong> of your spending.</>}</span>
      </p>
    </section>
  )
}

export function PurchaseLink({ subtle = false }: { subtle?: boolean }) {
  return (
    <a className={subtle ? 'buy-shortcut buy-shortcut-subtle' : 'buy-shortcut'} href="#/buy">
      <span className="with-icon"><Sparkles size={18} aria-hidden />Before you buy</span>
      <ArrowRight size={18} aria-hidden />
    </a>
  )
}

export function Dashboard({ workspace, open, today, route, demo, act }: PageProps & {
  today: string, route: Route, demo?: boolean | undefined, act?: Action | undefined
}) {
  const view = overview(workspace, today)
  const props = { workspace, view, open, today }
  const empty = !workspace.transactions.length && !workspace.plan && !workspace.debts.length

  if (route === 'breakdown') return <section className="panel single"><a className="back-link" href="#/insights">← Review</a><Spending view={view} home={false} /></section>
  if (route === 'observations') return <section className="panel single"><a className="back-link" href="#/insights">← Review</a><Signals {...props} /></section>
  if (route !== 'home') return <Suspense fallback={<div className="route-placeholder" aria-busy="true"><span className="skeleton skeleton-card" aria-hidden /></div>}><Hub route={route} {...props} /></Suspense>
  const recent = history(workspace.transactions, workspace.categories).slice(0, 3)
  return (
    <div className="home-layout">
      <Balance {...props} demo={demo} act={act} />
      <PurchaseLink subtle={empty} />
      <Goal {...props} manage={false} />
      <Signals {...props} compact />
      <Spending view={view} home />
      {!!recent.length && <section className="open-section recent">
        <div className="line section-title"><h2>Recent history</h2><a href="#/activity">View all <ArrowRight size={16} aria-hidden /></a></div>
        <Entries {...props} rows={recent} />
      </section>}
    </div>
  )
}
