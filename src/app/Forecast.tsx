import { Segmented } from './Segmented'
import { useDraft } from './useDraft'
import { useState, useId } from 'react'
import type { Workspace } from '../domain/model'
import { forecast } from '../domain/forecast'
import { displayDate, amountInput } from '../application/overview'
import { formatMoney as money } from '../domain/money'
import { Sheet, walletNames } from './Sheet'
import { wallets } from '../domain/accounts'

function Projection({ result: r }: { result: ReturnType<typeof forecast> }) {
  const gradId = useId()
  const high = Math.max(1, ...r.points.map(p => p.cash)), low = Math.min(0, ...r.points.map(p => p.cash))
  const y = (value: number) => 150 - 134 * (value - low) / (high - low)
  const path = r.points.map((p, i) => (i / (r.points.length - 1) * 560) + ',' + y(p.cash)).join(' ')
  const zeroY = y(0)
  const area = `${path} 560,${zeroY} 0,${zeroY}`
  const isShort = r.shortfall > 0
  const stroke = isShort ? 'var(--mw-warning-fill)' : 'var(--mw-success-fill)'

  return <section className="projection" aria-live="polite">
    <span className="muted">Possible total · {displayDate(r.end)}</span>
    <strong className="mw-money">{money(r.last.cash)}</strong>
    <p className={isShort ? 'tone-warning' : 'muted'}>
      {isShort ? 'Biggest shortfall · ' + money(r.shortfall) : money(r.last.free) + ' available to spend before saving more'}
    </p>
    <svg viewBox="-10 0 584 168" role="img" aria-label={'Daily cash projection from ' + money(r.points[0]!.cash) + ' to ' + money(r.last.cash)}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.24" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={'M0 ' + zeroY + 'h560'} stroke="var(--mw-control)" strokeDasharray="4 5" strokeWidth="1.2" />
      <polygon points={area} fill={`url(#${gradId})`} />
      <polyline fill="none" points={path} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="0" cy={y(r.points[0]!.cash)} r="5.5" fill={stroke} stroke="var(--mw-surface)" strokeWidth="2" />
      <circle cx="560" cy={y(r.last.cash)} r="10" fill={stroke} fillOpacity="0.2" />
      <circle cx="560" cy={y(r.last.cash)} r="5.5" fill={stroke} stroke="var(--mw-surface)" strokeWidth="2" />
    </svg>
    <div className="line forecast-axis">
      <span>Today · <b className="mw-money">{money(r.points[0]!.cash)}</b></span>
      <span>Day {r.points.length} · <b className="mw-money">{money(r.last.cash)}</b></span>
    </div>
  </section>
}

function Timeline({ r, cautious }: { r: ReturnType<typeof forecast>, cautious: boolean }) {
  return <>
    <section className="story"><h2>Scheduled amounts</h2>
      <dl className="facts">
        <dt>Scheduled income {cautious && '(excluded)'}</dt><dd>{money(r.incoming)}</dd>
        <dt>Scheduled expenses</dt><dd>{money(r.outgoing)}</dd>
        <dt>Repayments due from me</dt><dd>{money(r.principalOut)}</dd>
        <dt>Owed to me {cautious && '(excluded)'}</dt><dd>{money(r.principalIn)}</dd>
        <dt>Extra allowance {cautious && '(excluded)'}</dt><dd>{money(r.extra)}</dd>
      </dl>
      <h3>Daily money</h3>
      {r.points.map(p => <div key={p.date} className="item line"><span>{displayDate(p.date)}</span><b className="mw-money">{money(p.cash)}</b>
        {p.spend > 0 && <small>{money(p.spend)} scheduled expense</small>}</div>)}
    </section>
    <section className="story"><h2>What could reach your goals?</h2>
      {r.targets.length ? <p>Up to {money(r.projected)} saved in total if you set available funds aside in priority order. Your current savings stay set aside.</p> : <p>Create a goal in Plan to check what could be covered.</p>}
      {r.targets.map(g => <div key={g.id} className="item">
        <h3>{g.name} · {money(g.projected)}</h3><p>{money(g.gap)} remaining · {g.deadline < r.points[0]!.date ? 'Deadline passed' : g.deadline > r.end ? 'Deadline beyond forecast' : 'Due ' + displayDate(g.deadline)}</p>
      </div>)}
    </section>
    <section className="story"><h3>How the estimate works</h3>
      <p>Starting wallets · {wallets.map(k => walletNames[k] + ' ' + money(r.actual.balances[k])).join(' · ')}.</p>
      <p>Starts today. Only upcoming schedules count. Dated debts settle on their due date or today if overdue. Undated borrowing stays protected.</p>
      <p>We protect {money(r.essentials)} for costs, unpaid borrowing and {money(r.actual.reserved)} for goals. Count each payment once. Goal estimates use only money available by the earlier of the deadline or forecast end that stays available throughout. Plan’s savings estimate is excluded.</p>
    </section>
  </>
}

export default function Forecast({ workspace: w, today }: { workspace: Workspace, today: string }) {
  const [days, setDays] = useDraft('days', 30)
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today)
  const [applied, apply] = useDraft('forecast', { amount, date, separate: false })
  const [sheet, show] = useState('')
  const [cautious, set] = useDraft('cautious', false)
  const [separate, confirmSeparate] = useState(false)
  const plan = w.plan
  function calculate(value: string, on: string, distinct: boolean) {
    try {
      const r = forecast(w, today, days, value, on, cautious)
      if (!distinct && r.extra && r.points.some(p => p.date === on && (p.income || p.collect))) {
        return { overlap: true, error: 'Money is already expected that day. Leave the amount blank if it’s the same payment.' }
      }
      return { result: r }
    } catch (e) { return { error: e instanceof Error ? e.message : 'Check your assumptions.' } }
  }
  const { result, error } = calculate(applied.amount, applied.date, applied.separate)
  const draft = calculate(amount, date, separate)
  return <section className="single panel story">
    <a className="back-link" href="#/plan">← Back to Plan</a>
    {result ? <><span className="muted">Actual money today · <b className="mw-money">{money(result.actual.balance)}</b></span><Projection result={result} /></> : <p role="alert">{error}</p>}
    <Segmented
      label="Forecast horizon"
      value={String(days)}
      onChange={v => setDays(Number(v))}
      options={[
        { value: '7', label: '7 days' },
        { value: '30', label: '30 days' },
        { value: '90', label: '90 days' },
      ]}
    />
    <Segmented
      label="Expected money mode"
      value={cautious ? 'exclude' : 'include'}
      onChange={v => set(v === 'exclude')}
      options={[
        { value: 'include', label: 'Include expected money' },
        { value: 'exclude', label: 'Without expected money' },
      ]}
    />
    <p className="muted">{cautious ? 'Excludes' : 'Assumes you receive'} scheduled income, dated repayments to you and extra allowance. No entries created.</p>
    {result && <p className="muted">Upcoming costs {money(result.essentials)} · To repay {money(result.actual.owed)} · Scheduled spending {money(result.outgoing)}
      {!cautious && !!result.extra && ' · Extra allowance ' + money(result.extra) + ' on ' + displayDate(applied.date)}</p>}
    <div className="actions">
      <button className="outline" onClick={() => { setAmount(applied.amount); setDate(applied.date); confirmSeparate(applied.separate); show('Change assumptions') }}>Change assumptions</button>
      {result && <button className="text-button" onClick={() => show('Daily path & goals')}>Daily path & goals</button>}
    </div>
    {sheet && <Sheet title={sheet} close={() => show('')}>
      {sheet === 'Change assumptions' ? <>
        <div className="pair"><label>Extra allowance (₹)<input inputMode="decimal" value={amount} placeholder="Optional" onChange={e => { confirmSeparate(false); setAmount(e.target.value) }} /></label>
          <label>Expected on<input type="date" value={date} onChange={e => { confirmSeparate(false); setDate(e.target.value) }} /></label></div>
        {plan?.expectedAllowancePaise !== undefined && <button className="text-button" onClick={() => {
          confirmSeparate(false)
          setAmount(amountInput(plan.expectedAllowancePaise!))
          setDate('nextRefillDate' in plan.horizon ? plan.horizon.nextRefillDate : today)
        }}>Use plan amount once · {money(plan.expectedAllowancePaise)}</button>}
        <p>Only include extra money. Leave out scheduled payments and repayments. Enter upcoming costs separately in Plan.</p>
        {draft.error && <p role="alert">{draft.error}</p>}
        {(draft.overlap || separate) && <button className="outline" aria-pressed={separate} onClick={() => confirmSeparate(!separate)}>This is a separate payment</button>}
        <button className="primary" disabled={!!draft.error} onClick={() => { apply({ amount, date, separate }); show('') }}>Apply</button>
      </> : result && <Timeline r={result} cautious={cautious} />}
    </Sheet>}
  </section>
}
