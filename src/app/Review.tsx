import { Choice } from './Choice'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { useState } from 'react'
import type { Workspace } from '../domain/model'
import type { Action } from './useTracker'
import { budgetText, review } from '../application/review'
import { formatMoney as money, parseMoney } from '../domain/money'
import { amountInput, displayDate } from '../application/overview'
import { m, useReducedMotion } from 'motion/react'

type Props = { workspace: Workspace, today: string }

export function Budgets({ workspace, today, act }: Props & { act: Action }) {
  const { limits } = review(workspace, today)
  const categories = workspace.categories.filter(c => c.type === 'expense' && !c.archived)
  const [id, choose] = useState(categories[0]?.id ?? '')
  const current = limits.find(b => b.categoryId === id)
  const [value, set] = useState(current ? amountInput(current.limit) : '')
  const [error, fail] = useState('')
  function select(next: string) {
    const item = limits.find(b => b.categoryId === next)
    choose(next)
    set(item ? amountInput(item.limit) : '')
    fail('')
  }
  return <section className="story budgets">
    <h2>Monthly spending limits</h2>
    <p className="muted">{new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(today))} · Limits don’t set money aside.</p>
    {limits.map(item => {
      const pct = Math.min(100, item.limit > 0 ? (item.spent / item.limit) * 100 : 0)
      const tone = item.status === 'over' ? 'var(--mw-danger-fill)' : item.status === 'near' || item.status === 'at' ? 'var(--mw-warning-fill)' : 'var(--mw-success-fill)'
      return <div className="budget-row" key={item.categoryId}>
        <div className="line"><strong>{item.name}</strong><span className="budget-state">{budgetText(item)}</span></div>
        <div className="track" role="progressbar" aria-label={item.name + ' budget'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-valuetext={money(item.spent) + ' spent of ' + money(item.limit)}>
          <span style={{ width: pct + '%', background: tone }} />
        </div>
        <div className="line"><small>{money(item.spent)} spent of {money(item.limit)}</small> <button className="text-button" onClick={() => select(item.categoryId)}>Edit limit</button></div>
      </div>
    })}
    <form className="story" onSubmit={event => {
      event.preventDefault()
      try {
        const issue = act({ kind: 'budget', categoryId: id, monthlyLimitPaise: parseMoney(value) }, 'Spending limit saved')
        fail(issue)
      } catch { fail('Choose a positive amount up to ₹10 lakh.') }
    }}>
      <div className="pair"><label>Spending category<Choice value={id} onChange={e => select(e.target.value)}>
        {categories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}
      </Choice></label>
      <label>Monthly limit (₹)<input inputMode="decimal" value={value} onChange={e => set(e.target.value)} /></label></div>
      <div className="actions"><button className="outline">{current ? 'Update limit' : 'Set limit'}</button>
        {current && <button type="button" className="danger" onClick={() => {
          fail(act({ kind: 'removeBudget', categoryId: id }, 'Limit removed', () => set('')))
        }}>Remove limit</button>}</div>
      {error && <p role="alert">{error}</p>}
    </form>
  </section>
}

export function Weekly({ workspace, today }: Props) {
  const reduced = useReducedMotion()
  const { week, names } = review(workspace, today)
  const { periods, currentTotals, previousTotals, change, changePercent, classifications, categories } = week
  const max = Math.max(1, currentTotals.spent, previousTotals.spent)
  const topCat = categories[0]
  const totalClassified = classifications.need + classifications.want + classifications.unclassified
  const split = [
    { key: 'need', label: 'Needs', value: classifications.need, color: 'var(--mw-chart-1)' },
    { key: 'want', label: 'Wants', value: classifications.want, color: 'var(--mw-chart-2)' },
    { key: 'unclassified', label: 'Not labelled', value: classifications.unclassified, color: 'var(--mw-chart-5)' },
  ]

  const storyLine = topCat
    ? `${names.get(topCat.categoryId)} led at ${topCat.shareText} (${money(topCat.spent)}).`
    : 'Record an expense to see your weekly pattern.'

  return <section className="story weekly">
    <div className="weekly-head">
      <span className="muted">Last 7 days · {displayDate(periods.current.from)} – {displayDate(today)}</span>
      <h2 className="weekly-hero mw-money">
        {currentTotals.spent > 0 ? `${money(currentTotals.spent)} spent` : 'No spending this week'}
      </h2>
      <p className="muted">{storyLine}</p>
      <small className="muted">{money(currentTotals.income)} received · {money(currentTotals.spent)} spent</small>
    </div>

    <div className="week-compare">
      {([previousTotals, currentTotals]).map((t, i) => (
        <div key={i}>
          <div className="line">
            <span>{i ? 'This week' : 'Previous week'}</span>
            <b className="mw-money">{money(t.spent)}</b>
          </div>
          <div className={i ? 'track' : 'track prior'}>
            <m.span initial={reduced ? false : { width: 0 }} animate={{ width: t.spent / max * 100 + '%' }} transition={{ duration: reduced ? 0 : .24 }} />
          </div>
        </div>
      ))}
      {previousTotals.spent === 0 ? (
        currentTotals.spent > 0 && <small className="muted">No previous spending.</small>
      ) : (
        <span className={`week-delta-pill ${change < 0 ? 'is-less' : change > 0 ? 'is-more' : 'is-same'}`}>
          {change < 0 ? <ArrowDownRight size={14} aria-hidden /> : change > 0 ? <ArrowUpRight size={14} aria-hidden /> : <Minus size={14} aria-hidden />}
          {money(Math.abs(change))} {change < 0 ? 'less' : change > 0 ? 'more' : 'same'}{changePercent !== null ? ` (${changePercent.toFixed(1)}%)` : ''}
        </span>
      )}
    </div>

    {categories.length > 0 && (
      <div className="weekly-cats" role="img" aria-label={'Expenses by category, last seven days. ' + categories.map(c => names.get(c.categoryId) + ' ' + c.shareText + ' ' + money(c.spent)).join(', ')}>
        {categories.map((c, i) => (
          <div className="category-bar" key={c.categoryId}>
            <div className="line">
              <span>{names.get(c.categoryId)}</span>
              <b className="mw-money">{money(c.spent)} · {c.shareText}</b>
            </div>
            <div className="track"><span style={{ width: c.share + '%', background: 'var(--mw-chart-' + (i % 5 + 1) + ')' }} /></div>
          </div>
        ))}
      </div>
    )}

    {totalClassified > 0 && (
      <div className="need-want-box">
        <div className="stacked-bar" aria-hidden="true">
          {split.map(s => s.value > 0 && (
            <span key={s.key} style={{ width: (s.value / totalClassified) * 100 + '%', background: s.color }} />
          ))}
        </div>
        <dl className="facts split-inline">
          {split.map(s => (
            <div key={s.key} className="split-inline-item">
              <dt><i className="legend-dot" style={{ background: s.color }} aria-hidden="true" />{s.label}</dt>
              <dd className="mw-money">{money(s.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    )}

    <a className="back-link" href="#/breakdown">All-time spending →</a>
  </section>
}
