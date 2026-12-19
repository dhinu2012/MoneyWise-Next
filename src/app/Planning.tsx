import {Choice} from './Choice'
import {useDraft} from './useDraft'
import { outlook } from '../application/planner'
import type { PageProps } from './Entries'
import { displayDate, goalMessage, progressText } from '../application/overview'
import { goalStatus } from '../domain/planning'
import { formatMoney as money, parseMoney } from '../domain/money'
import { weeklyInsights, categoryShares, history } from '../domain/ledger'
import { whatIf } from '../domain/simulations'
import { m, useReducedMotion } from 'motion/react'

type Props = PageProps & { today: string }
export function Outlook({ workspace, today }: Props) {
  const { plan, goal } = workspace
  const estimate = outlook(goal,plan,today)
  return <div className="annotation">
    {plan && <p>{plan.mode === 'irregular' ? 'Irregular allowance' : 'Allowance · ' + plan.mode}
      {plan.expectedAllowancePaise != null && ' · ' + money(plan.expectedAllowancePaise) + ' expected'}</p>}
    {goal&&<h3>Goal estimate</h3>}
    {estimate ? <>
      <h3>{estimate.shortfall ? 'You may be '+money(estimate.shortfall) + ' short by '+displayDate(goal!.deadline) :
        estimate.surplus ? 'You could have '+money(estimate.surplus) + ' extra' : 'Projected to meet your goal'}</h3>
      <p>You need {money(estimate.gap)} more. Your estimate adds {money(estimate.projected)} by the deadline
        {plan?.netSavingAssumption?.kind === 'recurring' && ' across ' + estimate.count + ' planned payments'}.</p>
      {estimate.shortfall > 0 && <p>This could cover a target of {money(estimate.coveredTarget)} by that date.</p>}
    </> : goalStatus(goal,today)?.status === 'active' && <p>Enter how much you can save after costs to check.</p>}
  </div>
}

export function SmallSpending({ workspace, today }: Props) {
  const { small, periods } = weeklyInsights(workspace.transactions,today)
  const groups = categoryShares(history(workspace.transactions,workspace.categories,periods.current)
    .filter(t => t.type === 'expense' && t.amountPaise <= small.threshold))
  return <section className="story">
    <h2>Small purchases</h2>
    <p className="muted">{displayDate(periods.current.from)} – {displayDate(today)} · up to {money(small.threshold)} each</p>
    <h3>{small.count} {small.count === 1 ? 'purchase' : 'purchases'} · {money(small.spent)}</h3>
    {groups.map(g => <div key={g.categoryId}>
      <div className="line"><span>{workspace.categories.find(c => c.id === g.categoryId)?.name}</span><strong>{money(g.spent)}</strong></div>
      <div className="track"><span style={{ width: g.share + '%' }} /></div>
    </div>)}
    <p className="muted">Includes everyday costs.</p>
  </section>
}

export function WhatIf({ workspace, today, open }: Props) {
  const [value,setValue] = useDraft('whatAmount','20')
  const [days,setDays] = useDraft('whatDays','20')
  const [daily,setDaily] = useDraft('whatDaily',true)
  const reduced = useReducedMotion()
  const status = goalStatus(workspace.goal,today)
  let result
  try {
    if (/^\d{1,7}$/.test(days)) result = whatIf(workspace.goal,today,daily ? 'daily' : 'total',parseMoney(value,true),Number(days))
  } catch { result = undefined }
  return <section className="single story panel">
    <a className="back-link" href="#/plan">← Back to Plan</a>
    <h2>{workspace.goal?.title || 'Your savings goal'}</h2>
    {status?.status !== 'active' ? <><p>{status ? goalMessage(status) : 'Set a dated goal to explore extra savings.'}</p>
      <button className="outline" onClick={() => open({kind:'goal'})}>{status ? 'Edit goal' : 'Set a goal'}</button></> :
      <>
        <label>Extra savings<Choice value={daily ? 'daily':'total'} onChange={e => setDaily(e.target.value === 'daily')}>
          <option value="daily">Each day</option><option value="total">One time</option></Choice></label>
        <div className="pair"><label>Additional amount (₹)<input inputMode="decimal" value={value} onChange={e=>setValue(e.target.value)} /></label>
          <label>Days to explore<input inputMode="numeric" value={days} onChange={e=>setDays(e.target.value)} /></label></div>
        {result?.result ? <div className="projection" aria-live="polite">
          <p>If you save {money(parseMoney(value,true))} more {daily?'each day':'once'}</p>
          <strong>{money(result.result.reserved)} saved in {result.horizon} days · {progressText(result.result.progress)}</strong>
          <div className="track"><m.span initial={false} animate={{width:result.result.progress+'%'}} transition={{duration:reduced ? 0 : .2}} /></div>
          <p>By {displayDate(status.deadline)} · {money(result.result.gap)} left to save</p>
        </div> : <p role="alert">Enter a nonnegative amount up to ₹10 lakh and whole days above zero.</p>}
        <p className="muted">Example only. Stops at the target or deadline. No money moves.</p>
        <a className="path" href="#/grow">Explore longer-term examples →</a>
      </>}
  </section>
}
