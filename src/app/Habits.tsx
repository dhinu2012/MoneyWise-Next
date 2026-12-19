import {GoalEmblem} from './GoalEmblem'
import { useState } from 'react'
import { m,useReducedMotion } from 'motion/react'
import { weeklyInsights } from '../domain/ledger'
import { progress,reward,rewards,step,weekKey } from '../domain/points'
import { formatMoney } from '../domain/money'
import type { Workspace } from '../domain/model'
import type { Action } from './useTracker'
import { displayDate } from '../application/overview'
import { badges } from '../application/personal'

const emblems: Record<string, string> = {
  first: 'M14 12h20v25l-5-3-5 3-5-3-5 3z M19 19h10 M19 24h7',
  saving: 'M24 36V20 M24 28Q10 29 10 17Q24 16 24 28 M24 22Q24 9 38 10Q38 22 24 22 M14 37Q24 32 34 37',
  planning: 'M10 15h28v22H10z M10 21h28 M17 11v7 M31 11v7 M18 28l4 4 8-8',
  learning: 'M24 9l13 6v9q0 10-13 15-13-5-13-15v-9z M18 24l4 4 8-9',
}

function Achievements({workspace}: {workspace: Workspace}) {
  const events = workspace.achievementEvents
  return <section className="collection">
    <h2>Achievements</h2>
    <ul className="badges">
      {Object.entries(emblems).map(([kind, path]) => {
        const earned = events.find(event => event.kind === kind)
        const [name, action] = badges[kind]!.split(' · ')
        return <li key={kind} className={earned ? 'earned' : 'locked'}>
          <svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="var(--medal)" />
            <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeOpacity={earned ? 0.16 : 0.12} strokeWidth="1.2" strokeDasharray={earned ? undefined : '2.5 2.5'} />
            <path d={path} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <strong>{name}</strong>
          <small className={earned ? 'badge-state is-earned' : 'badge-state'}>{earned ? 'Earned · ' + displayDate(earned.earnedAt.slice(0,10)) : 'Not earned yet'}</small>
          <small>{earned ? action : objectives[kind]}</small>
        </li>
      })}
    </ul>
    {events.filter(event => !Object.hasOwn(emblems, event.kind)).map(event =>
      <p className="line item" key={event.key}>
        {event.kind === 'milestone' ? 'Goal milestone · '+event.periodKey+'%' : 'Recorded achievement'}
        <small>{displayDate(event.earnedAt.slice(0,10))}</small>
      </p>)}
  </section>
}

const objectives: Record<string,string> = {
  first: 'Record your first entry',
  saving: 'Add to a goal',
  planning: 'Choose a spending period',
  learning: 'Spot pressure in the scam check',
}

const questions=[
  {key:'budget',question:'What does a category budget set?',right:'A spending limit',answer:'limit',wrong:'Money aside',hint:'Adding to savings sets money aside.'},
  {key:'risk',question:'Can two investments both lose money?',right:'Yes, both assets can fall',answer:'loss',wrong:'No, it is protected',hint:'Different assets can lose value together.'},
] as const

export default function Habits({workspace:w,today,act}:{workspace:Workspace,today:string,act:Action}){
  const [hint,set]=useState('')
  const {total,level,within}=progress(w)
  const reduced=useReducedMotion()
  const done=(key:string)=>w.points.some(p=>p.key===key)
  const {currentTotals,previousTotals}=weeklyInsights(w.transactions,today)
  return <section className="story habits">
    <section className="level-card">
      <div className="line">
        <svg width="58" height="62" viewBox="0 0 36 40" fill="none" aria-hidden>
          <path d="M18 1.5 34.5 9.8V29.2L18 38.5 1.5 29.2V9.8Z" fill="var(--mw-accent)" stroke="var(--mw-accent-stroke)" strokeWidth="1.2"/>
          <path d="M18 4.5 31.5 11.4V27.6L18 35.4 4.5 27.6V11.4Z" stroke="var(--mw-on-accent)" strokeOpacity="0.14" strokeWidth="1"/>
          <path d="M18 28V16Q27 5 29 10Q29 19 18 19Q7 20 7 13Q14 11 18 19M10 28H26" stroke="var(--mw-on-accent)" strokeWidth="2.6" strokeLinecap="round"/>
        </svg>
        <div><span>Habit Points</span><h2>Level {level}</h2></div>
        <strong>{total} HP</strong>
      </div>
      <div className="track" role="progressbar" aria-label="Habit level" aria-valuenow={within} aria-valuemax={step}>
        <m.span initial={false} animate={{width:within/step*100+'%'}} transition={{duration:reduced?0:.42}}/>
      </div>
      <p>{step-within} HP to level {level+1} · Earned from entries, saving, reviews & quizzes</p>
    </section>
    <details><summary>Review and learn</summary>
      <div className="story">
        {done(weekKey(today))?<p>Review complete this week.</p>:<div>
          <h3>Review spending · {rewards.week[0]} HP</h3>
          <p>Last seven days including today · {formatMoney(currentTotals.spent)}. Previous seven · {formatMoney(previousTotals.spent)}.</p>
          <p>How did expenses change? One review per week, Monday to Sunday.</p>
          <div className="actions">{(['lower','same','higher'] as const).map(answer=>
            <button className="outline" key={answer} onClick={()=>set(act({kind:'weekly',answer},'Review complete'))}>
              {answer==='same'?'Same':answer==='lower'?'Lower':'Higher'}</button>)}</div>
        </div>}
        <p>Income is money received. Expenses are payments. A budget warns you from 80%. Saving sets money aside. Upcoming costs reduce what’s available each day.</p>
        {questions.map(q=>done('learn-'+q.key)?null:<div key={q.key}>
          <h3>{q.question}</h3>
          <div className="actions">{(q.key==='risk'?[false,true]:[true,false]).map(right=>
            <button className="outline" key={String(right)} onClick={()=>set(right?act({kind:'learn',answer:q.answer},'Learning saved'):q.hint)}>
              {right?q.right:q.wrong}</button>)}</div>
        </div>)}
        {hint && <p role="status">{hint}</p>}
        <p>Try the scam check in <a href="#/grow">Grow</a> or reflect in <a href="#/buy">Before you buy</a>. Each check earns 10 HP once.</p>
        <p className="muted">First entry · {rewards.first[0]} HP. First time saving · {rewards.saving[0]} HP. The amount makes no difference.</p>
      </div>
    </details>
    {!!w.completedGoals?.length&&<a className="path" href="#/goals">
      <GoalEmblem symbol={w.completedGoals.at(-1)!.symbol} progress={100}/>
      <span>Completed goals · {w.completedGoals.length}<br/>{w.completedGoals.at(-1)!.title||'My savings'}</span></a>}
    <Achievements workspace={w}/>
    <p className="muted">Points never expire and have no cash value.</p>
    {w.points.length>0 && <section><h3>Points history</h3>
      {w.points.slice().reverse().map(p=><div className="line item" key={p.key}>
        <span>{reward(p.key)[1]}{p.key.startsWith('week-')?' · week of '+displayDate(p.key.slice(5)):''}</span>
        <strong>+{reward(p.key)[0]} HP</strong>
      </div>)}
    </section>}
  </section>
}
