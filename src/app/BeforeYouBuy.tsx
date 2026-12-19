import {Choice} from './Choice'
import {useMoneyKeys} from './MoneyKeys'
import {useDraft} from './useDraft'
import { budgetText } from '../application/review'
import {Sheet} from './Sheet'
import { WishForm } from './Personal'
import type { Action } from './useTracker'
import { amountInput } from '../application/overview'
import { useState,useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { ArrowLeft, CircleAlert, Sprout, Target, Wallet } from 'lucide-react'
import { displayDate, goalMessage, progressText } from '../application/overview'
import { previewPrice } from '../application/purchase'
import type { Purchase } from '../application/purchase'
import { formatMoney } from '../domain/money'
import type { PageProps } from './Entries'

// Keep paise visible in comparisons such as ₹67.50/day.
function money(value: number) {
  return formatMoney(value).replace(/\.\d$/, digits => digits + '0')
}

function Bar({ value, label }: { value: number, label: string }) {
  const reduced = useReducedMotion()
  return <div className="track" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuetext={progressText(value)}>
    <m.span initial={false} animate={{ width: value + '%' }} transition={{ duration: reduced ? 0 : .18 }} />
  </div>
}

function Outcome({ result }: { result: Purchase }) {
  const reduced = useReducedMotion()
  const { before, after, outcome, extraUncovered, release } = result
  const impact = outcome === 'unfunded' ? 'insufficient' : after.shortfall || release ? 'caution' : 'safe'
  const Icon = impact === 'safe' ? Wallet : CircleAlert
  return <m.div key={outcome+result.price} className={'verdict line ' + impact} initial={reduced ? false : { y: 5 }}
    animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .18 }}>
    <div>
      <strong>{outcome==='neutral'?'No purchase · no change':impact==='safe'?'You can cover this':after.unfunded?'Not enough money':'Your plans would change'}</strong>
      <h2>{after.unfunded?'You’d be '+money(after.unfunded)+' short':release?'You’d use '+money(release)+' from your savings':
        after.uncoveredPrincipal?'You’d be '+money(after.uncoveredPrincipal)+' short for repayments':
        after.uncoveredEssentials?'You’d be '+money(after.uncoveredEssentials)+' short for upcoming costs':
        'You’d have '+money(after.flexible)+' left to spend'}</h2>
      {after.unfunded>0 && <p>If recorded, your total would be {money(after.balance)}.{release>0?' You would use '+money(release)+' from savings.':''}</p>}
      {before.unfunded>0 && <p>You’re already below zero by {money(before.unfunded)}.</p>}
      {!!after.uncoveredPrincipal&&!!(after.unfunded||release)&&<p>You’d be {money(after.uncoveredPrincipal)} short for repayments.</p>}
      {!!after.uncoveredEssentials&&!!(after.unfunded||release||after.uncoveredPrincipal)&&<p>You’d be {money(after.uncoveredEssentials)} short for upcoming costs.</p>}
      {before.uncoveredEssentials>0&&<p>Upcoming costs are already short by {money(before.uncoveredEssentials)}. This adds {money(extraUncovered)} more.</p>}
      {impact !== 'safe' && <p>You’d have {money(after.flexible)} left to spend</p>}
      {result.price > 0 && (
        <div className="before-after-pill" aria-hidden="true">
          <span>Available</span>
          <b>{money(before.flexible)}</b>
          <span>→</span>
          <b className="ba-after">{money(after.flexible)}</b>
        </div>
      )}
      {result.price > 0 && (before.flexible > 0 || after.unfunded > 0 || release > 0) && (() => {
        const buyFromFree = Math.max(0, Math.min(result.price, before.flexible))
        const leftFree = Math.max(0, after.flexible)
        const total = Math.max(1, buyFromFree + leftFree + release + after.unfunded)
        return (
          <div className="impact-bar-wrap" aria-hidden="true">
            <div className="impact-bar">
              {leftFree > 0 && <span className="impact-seg-left" style={{ width: `${(leftFree / total) * 100}%` }} />}
              {buyFromFree > 0 && <span className="impact-seg-buy" style={{ width: `${(buyFromFree / total) * 100}%` }} />}
              {release > 0 && <span className="impact-seg-save" style={{ width: `${(release / total) * 100}%` }} />}
              {after.unfunded > 0 && <span className="impact-seg-short" style={{ width: `${(after.unfunded / total) * 100}%` }} />}
            </div>
            <div className="impact-bar-legend">
              {leftFree > 0 && <span><i className="impact-seg-left" />{money(leftFree)} left</span>}
              {buyFromFree > 0 && <span><i className="impact-seg-buy" />{money(buyFromFree)} from free</span>}
              {release > 0 && <span><i className="impact-seg-save" />{money(release)} from savings</span>}
              {after.unfunded > 0 && <span><i className="impact-seg-short" />{money(after.unfunded)} short</span>}
            </div>
          </div>
        )
      })()}
    </div>
    <span className="sign"><Icon size={21} aria-hidden /></span>
  </m.div>
}

function Impact({ result, workspace, open, grow }: PageProps & { result: Purchase, grow:(amount:number)=>void }) {
  const reduced = useReducedMotion()
  const [show,set]=useState(false)
  const lost=result.releases.find(r=>r.id===workspace.goal?.id)
  const { goal, dailyChange, alternative, price, before, after } = result
  const name = workspace.goal?.title || 'My savings'
  const alt = alternative.goal
  return <>
    <Outcome result={result} />
    {result.budget && <m.p key={result.budget.after.spent+result.budget.after.status+result.budget.after.limit} initial={reduced?false:{y:3}} animate={{y:0}} transition={{duration:reduced?0:.18}} className="budget-impact">Monthly limit · {budgetText(result.budget.after)}</m.p>}
    {result.budget&&<a className="goal-next" href="#/limits">Review this spending limit →</a>}
    {after.uncoveredPrincipal>0 ? <a className="goal-next" href="#/debts">Review what you owe →</a> :
      after.uncoveredEssentials>0&&<a className="goal-next" href="#/spending">Review upcoming costs →</a>}
    <section className="goal-impact">
      {goal && workspace.goal ? <>
        <div className="line">
          <span className="sign"><Target size={20} aria-hidden /></span>
          <div className="impact-name"><h3>{name}</h3></div>
          <strong>{progressText(goal.progress)}</strong>
        </div>
        <Bar value={goal.progress} label="Goal after purchase" />
        <div className="line reserve-line">
          <span>You’d {lost?'':'still '}have <strong>{money(goal.reserved)}</strong> saved toward {money(workspace.goal.targetPaise)}.</span>
          {lost&&<small>{money(lost.release)} used from this goal</small>}
        </div>
        <m.div className="timing" key={goal.daily ?? goal.gap} initial={reduced?false:{y:3}} animate={{y:0}} transition={{duration:reduced?0:.18}}>
          <div><strong>{goal.days > 0 ? goal.days + (goal.days === 1 ? ' day left' : ' days left') :
            goal.days === 0 ? 'Due today' : 'Deadline passed'}</strong>
            <small>{displayDate(goal.deadline)}</small></div>
          <div><strong>{goal.status === 'achieved' ? 'Goal funded' : goal.daily !== null ? money(goal.daily) + '/day' : money(goal.gap)}</strong>
            <small>{dailyChange?money(dailyChange)+'/day extra needed':goal.status==='achieved'?'':goal.daily===null?'Still to save':'Save each day'}</small></div>
        </m.div>
        {lost&&<a className="goal-next" href="#/goals">Review this goal →</a>}
      </> : <>
        <p>Set a goal to see how buying this would affect your savings.</p>
        <button className="text-button" onClick={() => open({ kind: 'goal' })}>Set a goal</button>
      </>}
    </section>
    {(workspace.otherGoals.length>0 || !!workspace.completedGoals?.length) && <button className="text-button" onClick={()=>set(true)}>{after.reserved ? money(after.reserved)+' still saved across your goals' : 'No savings would remain across your goals'}</button>}
    {price > 0 && <section className="alternative">
      <h3 className="with-icon"><Sprout size={20} aria-hidden />Save it instead</h3>
      {alt && alternative.extra > 0 ? <>
        <p>Saving {money(alternative.extra)} more would bring you to <strong>{money(alt.reserved)} ({progressText(alt.progress)})</strong>. {alt.daily===null?alt.status==='achieved'?'You’d reach your goal.':goalMessage(alt):'You’d need '+money(alt.daily)+' a day.'}</p>
        <a className="goal-next" href="#/what-if">Try another saving amount →</a>
        <Bar label="Goal if you save instead" value={alt.progress} />
        {alternative.extra < price && <small>Limited to available money and your goal.</small>}
      </> : <p>{!goal ? 'You would still have ' + money(before.flexible) + '.' :
        alt?.status === 'achieved' ? 'Your goal would stay funded.' : 'No money available to add right now.'}</p>}
      {alternative.growthPrincipal>0&&<button className="text-button" onClick={()=>grow(alternative.growthPrincipal)}>See how {money(alternative.growthPrincipal)} could grow →</button>}
    </section>}
    <button className="text-button" onClick={()=>set(true)}>Money details</button>
    {show&&<Sheet title="Money details" close={()=>set(false)}>
      <div className="numbers">
      {(workspace.otherGoals.length>0 || !!workspace.completedGoals?.length)&&<>
        <p>Active goals are protected first, then completed goals. You must confirm any use of savings.</p>
        {result.allocations.map((g,i)=><p key={g.id}>{i+1}. {g.title||'Savings goal'} · {money(g.reservedPaise)} kept · {money(result.releases.find(r=>r.id===g.id)?.release??0)} used</p>)}
      </>}
      {result.budget&&<p>Monthly spending would go from {money(result.budget.before.spent)} to {money(result.budget.after.spent)}.</p>}
      <dl className="facts">
        <dt>Balance now</dt><dd>{money(before.balance)}</dd>
        <dt>Balance after purchase</dt><dd>{money(after.balance)}</dd>
        <dt>Available now</dt><dd>{money(before.flexible)}</dd>
        <dt>Available after</dt><dd>{money(after.flexible)}</dd>
        {before.owed>0 && <><dt>Money to repay</dt><dd>{money(before.owed)}</dd></>}
        <dt>Upcoming costs</dt><dd>{money(before.essentials)}</dd>
        <dt>Costs left unpaid</dt><dd>{money(after.uncoveredEssentials)}</dd>
        {goal && <><dt>Goal gap after purchase</dt><dd>{money(goal.gap)}</dd></>}
      </dl>
      {!!result.allocations.length&&<a className="path" href="#/goals">Review savings goals →</a>}
      <p>Assumes an extra purchase. Upcoming costs stay the same.</p>
      </div>
    </Sheet>}
  </>
}

function Reflection({price,act}:{price:number,act:Action}){
  const [hint,set]=useState('')
  return <details><summary>Reflect on this choice</summary>
    <p>You can spend this or keep it for another goal. Does previewing {money(price)} change your actual balance?</p>
    <div className="actions">
      <button className="outline" onClick={()=>set('The preview shows a possible future. Only saving a purchase changes your records.')}>Yes</button>
      <button className="outline" onClick={()=>set(act({kind:'reflection',price,answer:'unchanged'},'Reflection complete'))}>No · save reflection</button>
    </div>
    {hint && <p role="status">{hint}</p>}
  </details>
}

export default function BeforeYouBuy({ workspace, today, open, grow, act, wish }: PageProps & {
  today: string, grow: (amount: number) => void, act: Action, wish: { label: string, amountPaise: number } | undefined
}) {
  const [input, setInput] = useDraft(wish ? 'wish:' + wish.label + wish.amountPaise : 'price', wish ? amountInput(wish.amountPaise) : '')
  const [note, setNote] = useState(wish?.label ?? '')
  const [categoryId, setCategory] = useState('')
  const priceRef = useRef<HTMLInputElement>(null)
  const keys = useMoneyKeys(priceRef, input, setInput, false, { showPreview: false })
  const { prompt, error, preview } = previewPrice(workspace, input, today, categoryId)
  const presets = [50, 100, 250, 500]
  return <div className="buy">
    <a href="#/plan" className="back-link"><ArrowLeft size={16} aria-hidden />Back to Plan</a>
    <div className="buy-heading">
      <h1>Before you buy</h1>
      <p>Preview only · Nothing saved.</p>
    </div>
    <section className="panel decision-card">
      <div className="price">
        <label>What is the price?
          <span>
            <b aria-hidden>₹</b>
            <input
              ref={priceRef}
              {...keys.props}
              placeholder="0"
              value={input}
              aria-invalid={Boolean(error)}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  priceRef.current?.blur()
                  keys.hide()
                }
              }}
            />
          </span>
        </label>
        <div className="preset-row" role="group" aria-label="Try a sample price">
          {presets.map(p => (
            <button
              key={p}
              type="button"
              className="preset-chip"
              aria-pressed={input === String(p)}
              onClick={() => {
                setInput(String(p))
                keys.hide()
              }}
            >
              ₹{p}
            </button>
          ))}
        </div>
        {keys.pad}
        <details>
          <summary>Check a spending limit or add a note</summary>
          <label>Description<input onFocus={keys.hide} maxLength={120} value={note} onChange={e => setNote(e.target.value)} /></label>
          <label>Category<Choice value={categoryId} onChange={e => setCategory(e.target.value)}>
            <option value="">Choose when recording</option>
            {workspace.categories.filter(c => c.type === 'expense' && !c.archived)
              .map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Choice></label>
        </details>
      </div>
      <div aria-live="polite" onClick={() => { if (keys.isOpen && input) keys.hide() }}>
        {error && <p role="alert">{error}</p>}
        {prompt && <p>{prompt}</p>}
        {preview && <Impact grow={grow} result={preview} workspace={workspace} open={open} />}
      </div>
      {preview && preview.price > 0 && !preview.after.unfunded && <button className={preview.after.shortfall || preview.release ? 'outline' : 'primary'}
        onClick={() => open({ kind: 'entry', purchase: { price: preview.price, note, categoryId } })}>
        Record purchase</button>}
    </section>
    {preview && preview.price > 0 && !workspace.points.some(p => p.key === 'reflection') && <Reflection key={preview.price} price={preview.price} act={act} />}
    {preview && preview.price > 0 && <WishForm key={JSON.stringify([preview.price, note])} act={act} price={preview.price} note={note} />}
  </div>
}
