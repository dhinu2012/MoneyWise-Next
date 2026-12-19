import { Segmented } from './Segmented'
import { MoneyAmount } from './MoneyAmount'
import { useDraft } from './useDraft'
import type { Action } from './useTracker'
import { Sheet } from './Sheet'
import { ArrowUpRight, TrendingDown, ShieldCheck, Scale, ChartLine, Timer, BookOpen, Coins, CircleAlert } from 'lucide-react'
import { alternatives, scenario, simulated } from '../application/scenarios'
import { Lessons } from './Lessons'
import { lazy, Suspense, useId, useState, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useGSAP, gsap } from './timeline'
import { amountInput } from '../application/overview'
import type { Mode } from '../storage/repository'

const Practice = lazy(() => import('./Practice'))

function durationLabel(months: number) {
  const years = Math.floor(months / 12), remaining = months % 12
  return [years ? years + (years === 1 ? ' year' : ' years') : '', remaining ? remaining + (remaining === 1 ? ' month' : ' months') : ''].filter(Boolean).join(' ')
}

function lastCoord(line: string) {
  const last = line.trim().split(/\s+/).at(-1) ?? '600,176'
  const [x = '600', y = '176'] = last.split(',')
  return { x: Number(x), y: Number(y) }
}

function coordAt(line: string, index: number) {
  const part = line.trim().split(/\s+/)[index] ?? '0,176'
  const [x = '0', y = '176'] = part.split(',')
  return { x: Number(x), y: Number(y) }
}

function TopicTile({ name, Icon, hint, tone, onClick }: { name: string, Icon: React.ComponentType<{ size?: number }>, hint: string, tone: string, onClick: () => void }) {
  const hintId = useId()
  return (
    <button type="button" className="topic-tile" aria-label={name} aria-describedby={hintId} onClick={onClick}>
      <span className={`topic-icon ${tone}`} aria-hidden="true"><Icon size={18} /></span>
      <span className="topic-copy">
        <strong>{name}</strong>
        <small id={hintId}>{hint}</small>
      </span>
      <ArrowUpRight size={15} className="topic-arrow" aria-hidden="true" />
    </button>
  )
}

function Chart({ data, unit, durationText }: { data: NonNullable<ReturnType<typeof scenario>>, unit: string, durationText: string }) {
  const scope = useRef<SVGSVGElement>(null)
  const gradId = useId()
  const [cursor, inspect] = useState<number | null>(null)
  const count = data.points.length
  const step = Math.max(1, Math.min(cursor ?? count, count))
  const point = data.points[step - 1]!
  const loss = data.final.gain < 0
  const strokeColor = loss ? 'var(--mw-danger-fill)' : 'var(--mw-success-fill)'
  const gapPoly = data.valueLine + ' ' + data.paidLine.trim().split(/\s+/).reverse().join(' ')
  const endPt = lastCoord(data.valueLine)
  const activePt = cursor !== null ? coordAt(data.valueLine, step) : endPt
  const peakVal = Math.max(data.final.value, data.final.contributions, ...data.points.flatMap(p => [p.value, p.contributions]))

  function pointAt(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    inspect(Math.max(1, Math.min(count, Math.round(count * (e.clientX - box.left) / box.width))))
  }

  const reduced = useReducedMotion()
  useGSAP(() => {
    if (!reduced) {
      gsap.timeline()
        .fromTo('.future-line',
          { strokeDasharray: '1 1', strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: .26, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' })
        .from('.gap-area', { opacity: 0, duration: .22 }, .08)
        .from('.contribution-line', { opacity: 0, duration: .16 }, .06)
    }
  }, { scope, dependencies: [reduced, unit], revertOnUpdate: true })
  useGSAP(() => {
    if (!reduced) gsap.fromTo(['polyline', '.gap-area'], { opacity: .62 }, { opacity: 1, duration: .18, overwrite: 'auto' })
  }, { scope, dependencies: [data.valueLine, data.paidLine, reduced], revertOnUpdate: true })

  return <div className="grow-chart-wrap">
    <div className="chart-axis-top line">
      <span>{simulated(peakVal)}</span>
      <span>{loss ? 'Gap = loss' : data.final.gain > 0 ? 'Shaded = possible gain' : 'Flat'}</span>
    </div>
    <svg className="curve" ref={scope} tabIndex={0} aria-describedby="chart-reading"
      onPointerMove={pointAt} onPointerDown={pointAt} onPointerLeave={e => { if (e.pointerType === 'mouse') inspect(null) }}
      onBlur={() => inspect(null)} onKeyDown={e => {
        if (e.key === 'Escape') inspect(null)
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          inspect(Math.max(1, Math.min(count, step + (e.key === 'ArrowLeft' ? -1 : 1))))
        }
      }} viewBox="-8 0 622 192" role="img" aria-label={'Simulated value ' + simulated(data.final.value) + ' and contributions ' + simulated(data.final.contributions)}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity={loss ? 0.28 : 0.24} />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {[12, 94, 176].map(y => <path key={y} d={'M0 ' + y + 'H600'} stroke="var(--mw-border)" strokeWidth="1" />)}
      <polygon className="gap-area" points={gapPoly} fill={`url(#${gradId})`} />
      <polyline className="contribution-line" points={data.paidLine} stroke="var(--mw-chart-2)" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
      <polyline className="future-line" points={data.valueLine} pathLength="1" stroke={strokeColor} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      {cursor !== null && <path d={'M' + activePt.x + ' 8v168'} stroke="var(--mw-muted)" strokeDasharray="3 5" strokeWidth="1.5" />}
      <circle cx={activePt.x} cy={activePt.y} r="11" fill={strokeColor} fillOpacity="0.2" />
      <circle cx={activePt.x} cy={activePt.y} r="6" fill={strokeColor} stroke="var(--mw-surface)" strokeWidth="2.5" />
    </svg>
    <div className="chart-axis-bottom line">
      <span>Start</span>
      <span>End · {durationText}</span>
    </div>
    <div id="chart-reading" className="readout" aria-live="polite">
      {cursor === null ? 'Tap chart or press ← → to inspect' :
        (unit === 'month' ? 'Month ' : 'Year ') + step + ' · ' + simulated(point.value) + ' · ' + simulated(point.contributions) + ' put in'}
    </div>
  </div>
}

export default function Grow({ seed, act, earned, mode }: { mode: Mode, seed: number | undefined, act: Action, earned: boolean }) {
  const [lesson, show] = useState('')
  const [monthly, setMonthly] = useDraft('monthly', seed === undefined)
  const [amount, setAmount] = useDraft('growAmount', seed === undefined ? '500' : amountInput(seed))
  const months = useDraft('duration', '120')
  const years = useDraft('growYears', '10')
  const [duration, setDuration] = monthly ? months : years
  const [annual, setAnnual] = useDraft('annual', '8')
  const data = scenario(amount, duration, annual, monthly)
  const period = Number(duration)
  const durationText = monthly ? durationLabel(period) : period + (period === 1 ? ' year' : ' years')
  const maxPeriod = monthly ? 360 : 30
  const validPeriod = /^\d+$/.test(duration) && period >= 1 && period <= maxPeriod
  const isLoss = Boolean(data && data.final.gain < 0)

  const topics = [
    ['Start earlier', Timer, 'Time vs cash', 'tone-1'],
    ['What if it loses value?', TrendingDown, 'See down years', 'tone-2'],
    ['Ways to save and invest', BookOpen, 'Compare options', 'tone-3'],
    ['Prices rise over time', Coins, 'Inflation check', 'tone-4'],
    ['Spread your money', Scale, 'Mix examples', 'tone-3'],
    ['Spot a scam', ShieldCheck, 'Red flags quiz', 'tone-2'],
    ['Practice investing', ChartLine, 'Fake ₹10,000', 'tone-1'],
  ] as const

  return <div className="hub growth">
    <section className="panel story">
      {data ? <>
        <div className={isLoss ? 'projection projection-loss' : 'projection'} aria-live="polite">
          <span className="muted">Possible value in {durationText} at {annual}% a year</span>
          <strong className="mw-money"><MoneyAmount value={simulated(data.final.value)} /></strong>
          <div className="proj-metrics">
            <div className="line"><span>Money put in</span><b className="mw-money">{simulated(data.final.contributions)}</b></div>
            <div className="line">
              <span>{data.final.gain < 0 ? 'Loss' : data.final.gain ? 'Possible gain' : 'No change'}</span>
              <b className={data.final.gain < 0 ? 'mw-money tone-danger' : data.final.gain > 0 ? 'mw-money tone-success' : 'mw-money'}>
                {data.final.gain > 0 ? '+' : ''}{simulated(data.final.gain)}
              </b>
            </div>
          </div>
          <p className="risk-note with-icon"><CircleAlert size={15} aria-hidden="true" /><span>Example only. You could lose money.</span></p>
        </div>
        <div className="chart-key">
          <span className={isLoss ? 'key-loss' : undefined}>Possible value</span>
          <span>Money put in</span>
        </div>
        <Chart key={monthly ? 'months' : 'years'} data={data} unit={monthly ? 'month' : 'year'} durationText={durationText} />
      </> : <p role="alert">Use ₹0–₹1,00,000, {monthly ? '1–360 whole months' : '1–30 whole years'} and −50% to 30%.</p>}
      <label className="horizon">
        <span className="line">Time <b>{validPeriod ? durationText : 'Check duration'}</b></span>
        <input type="range" className="styled-range" min="1" max={maxPeriod} value={validPeriod ? period : 1}
          aria-label="Time" aria-valuetext={validPeriod ? durationText : 'Check duration'}
          onChange={e => setDuration(e.target.value)} />
      </label>
      <div className="contribution">
        <label>Amount (₹)<input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} /></label>
        <Segmented
          label="How often"
          value={monthly ? 'monthly' : 'once'}
          onChange={v => setMonthly(v === 'monthly')}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'once', label: 'Once' },
          ]}
        />
      </div>
      <fieldset>
        <legend>Yearly change</legend>
        <div className="choices scenarios">
          {(['-5', '0', '8'] as const).map((v, i) => (
            <button
              key={v}
              type="button"
              className={v === '-5' ? 'scenario-loss' : v === '8' ? 'scenario-gain' : 'scenario-flat'}
              aria-pressed={v === annual}
              onClick={() => setAnnual(v)}
            >
              {['Loss', 'Flat', 'Gain'][i]} {v}%
            </button>
          ))}
        </div>
      </fieldset>
      <details className="precise">
        <summary>Exact time & custom rate{!['-5', '0', '8'].includes(annual) && annual ? ' · ' + annual + '%' : ''}</summary>
        <div className="pair">
          <label>{monthly ? 'Months' : 'Years'}<input inputMode="numeric" value={duration} onChange={e => setDuration(e.target.value)} /></label>
          <label>Example yearly change (%)<input value={annual} onChange={e => setAnnual(e.target.value)} /></label>
        </div>
      </details>
      <p className="muted">{monthly ? 'Payments at month-end. Each month compounds at one twelfth of the yearly rate.' :
        'One payment, compounded yearly.'} Excludes fees, taxes and inflation.</p>
    </section>
    <div className="stack">
      {seed !== undefined && <section className="panel story examples"><h2>Instead of spending {simulated(seed)}</h2>
        <p className="muted">One amount over 10 years. You could lose money.</p>
        {alternatives(seed).map(a => <div className="line" key={a.percent}><span>{a.percent}% per year</span><b className="mw-money">{simulated(a.result.value)}</b></div>)}
      </section>}
      <section className="story grow-topics-wrap">
        <h2>Try an idea</h2>
        <div className="topic-grid">
          {topics.map(([name, Icon, hint, tone]) => (
            <TopicTile key={name} name={name} Icon={Icon} hint={hint} tone={tone} onClick={() => show(name)} />
          ))}
        </div>
      </section>
      <a className="back-link" href="#/plan">← Back to Plan</a>
    </div>
    {lesson && <Sheet title={lesson} close={() => show('')}>
      {lesson === 'Practice investing' ? <Suspense fallback={<p>Opening practice…</p>}><Practice mode={mode} /></Suspense> :
        <Lessons topic={lesson} act={(cmd, text) => act(cmd, text, () => show(''))} earned={earned} />}
    </Sheet>}
  </div>
}
