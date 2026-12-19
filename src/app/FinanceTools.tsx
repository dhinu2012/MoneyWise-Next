import {GoalEmblem} from './GoalEmblem'
import {Banknote,Smartphone,Wallet as Purse} from 'lucide-react'
import {Choice} from './Choice'
import {useMoneyKeys} from './MoneyKeys'
import { useState, useEffect, useRef } from 'react'
import { accounts, goals, outstanding, wallets } from '../domain/accounts'
import {walletNames} from './Sheet'
import { nextDate } from '../domain/schedule'
import { goalStatus } from '../domain/planning'
import { formatMoney as money,parseMoney } from '../domain/money'
import { amountInput, displayDate, goalMessage, progressText } from '../application/overview'
import type { Wallet, Workspace, Debt, Template } from '../domain/model'
import type { Action,Editor } from './useTracker'
import type { Command } from '../application/commands'

type Props={workspace:Workspace,act:Action,today:string,open:(editor:Editor)=>void}
type Fields=(key:string)=>string
function RecordForm({act,submit,title,children}:{act:Action,submit:(value:Fields)=>Command,title:string,children:React.ReactNode}){
  const [error,set]=useState('')
  return <form className="story" onSubmit={e=>{
    e.preventDefault()
    const form=e.currentTarget
    const data=new FormData(form)
    try{
      const command=submit(key=>String(data.get(key)??''))
      const issue=act(command,title+' · saved',()=>form.reset())
      set(issue)

    }catch{set('Enter a positive amount up to ₹10 lakh with up to two decimals.')}
  }}>{children}<button className="outline">{title}</button>{error && <p role="alert">{error}</p>}</form>
}
function WalletInput({name='wallet',label='Wallet',initial='general'}:{name?:string,label?:string,initial?:Wallet|undefined}){
  return <label>{label}<Choice name={name} defaultValue={initial}>{wallets.map(w=><option key={w} value={w}>{walletNames[w]}</option>)}</Choice></label>
}
function Amount({value,label='Amount (₹)'}:{value?:number|undefined,label?:string}){
  const initial=value?amountInput(value):''
  const [text,set]=useState(initial)
  const ref=useRef<HTMLInputElement>(null)
  const keys=useMoneyKeys(ref,text,set)
  useEffect(()=>{
    const form=ref.current?.form
    const reset=()=>set(initial)
    form?.addEventListener('reset',reset)
    return ()=>form?.removeEventListener('reset',reset)
  },[ref,initial])
  return <><label>{label}<input required name="amount" ref={ref} {...keys.props} value={text} onChange={e=>set(e.target.value)}/></label>{keys.pad}</>
}
function Wallets({workspace:w,act}:Props){
  const a=accounts(w)
  return <section className="story">
    <div className="projection wallet-balances">{wallets.map(k=>{
      const Icon={cash:Banknote,digital:Smartphone,general:Purse}[k]
      return <div className="line" key={k}><span><Icon aria-hidden size={20}/>{walletNames[k]}</span><b>{money(a.balances[k])}</b></div>
    })}
      <div className="line"><strong>Total money</strong><b>{money(a.balance)}</b></div></div>
    <p>“No wallet” includes older entries without a wallet. Moving money between wallets isn’t spending.</p>
    <RecordForm act={act} title="Move money" submit={v=>({kind:'transfer',from:v('from') as Wallet,to:v('to') as Wallet,amountPaise:parseMoney(v('amount'))})}>
      <div className="pair"><WalletInput name="from" label="Move money from"/><WalletInput name="to" label="Move money to" initial="cash"/></div>
      <Amount label="Transfer amount (₹)"/>
    </RecordForm>
    {w.transfers.slice().reverse().map(t=><div className="line item" key={t.id}><span>{walletNames[t.from]} → {walletNames[t.to]} · {displayDate(t.date)}</span><b>{money(t.amountPaise)}</b></div>)}
  </section>
}
function GoalList({workspace:w,open,act,today}:Props){
  const all=goals(w)
  const [error,fail]=useState('')
  return <section className="story">
    <p>Saved across goals · <b>{money(accounts(w).reserved)}</b>. The primary goal is protected first. Change priority before recording a purchase.</p>
    {all.map((g,i)=>{
      const s=goalStatus(g,today)!
      return <section className="projection goal-row-card" key={g.id}>
        <div className="ambition goal-row-head">
          <GoalEmblem title={g.title} progress={s.progress} />
          <div>
            <h3>{i + 1}. {g.title || 'Savings goal'} {i === 0 ? '· Primary' : ''}</h3>
            <span>{money(g.reservedPaise)} of {money(g.targetPaise)} · {progressText(s.progress)}</span>
          </div>
        </div>
        <div className="track" role="progressbar" aria-label={'Goal ' + (i + 1) + ' progress'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.progress} aria-valuetext={progressText(s.progress) + ' saved'}>
          <span style={{ width: s.progress + '%' }} />
        </div>
        <span className="muted">{displayDate(g.deadline)} · {money(s.gap)} remaining</span>
        <p>{goalMessage(s)}</p>
        {!s.gap&&<button className="primary" onClick={()=>fail(act({kind:'complete',id:g.id},'Goal completed · money still saved'))}>Complete goal</button>}
        {!!g.milestonesEarned.length && <small>Milestones · {g.milestonesEarned.join('% · ')}%</small>}
        <div className="actions">{i>0 && <button className="outline" onClick={()=>fail(act({kind:'primary',id:g.id},'Primary goal updated'))}>Make primary</button>}
          <button className="text-button" onClick={()=>open({kind:'goal',goalId:g.id})}>Edit</button>
          <button disabled={!s.gap} className="text-button" onClick={()=>open({kind:'reserve',goalId:g.id})}>Add to savings</button>
          <button disabled={!g.reservedPaise} className="text-button" onClick={()=>open({kind:'release',goalId:g.id})}>Use savings</button>
        </div>
      </section>
    })}
    {error && <p role="alert">{error}</p>}
    <button className="outline" onClick={()=>open({kind:'goal',additional:true})}>{all.length?'Add another goal':'Create a goal'}</button>
    {!!w.completedGoals?.length&&<section className="story completed">
      <h2>Completed goals</h2>
      {[...w.completedGoals].reverse().map(g=><article className="projection" key={g.id}>
        <div className="ambition"><GoalEmblem symbol={g.symbol} progress={100}/>
          <div><h3>{g.title||'Savings goal'}</h3>
            <span>{money(g.savedAtCompletion)} saved · {displayDate(g.completedOn)}</span>
            <p>Target {money(g.targetPaise)}</p>
          </div></div>
        <strong>{money(g.reservedPaise)} still protected</strong>
        {!!g.reservedPaise&&<button className="outline" onClick={()=>open({kind:'release',goalId:g.id})}>Release savings</button>}
      </article>)}
    </section>}
    {all.length>1 && <RecordForm key={all.map(g=>g.id).join()} act={act} title="Move savings" submit={v=>({kind:'shift',from:v('from'),to:v('to'),amountPaise:parseMoney(v('amount'))})}>
      <div className="pair">{['from','to'].map((key,i)=><label key={key}>{i?'To goal':'From goal'}<Choice name={key} defaultValue={all[i]!.id}>
        {all.map((g,j)=><option key={g.id} value={g.id}>{j+1}. {g.title||'Savings goal'}</option>)}</Choice></label>)}</div>
      <Amount label="Savings to move (₹)"/>
    </RecordForm>}
  </section>
}
function DebtForm({act,today,d,direction}:{act:Action,today:string,d?:Debt,direction:Debt['direction']}){
  const [side,choose]=useState(direction)
  return <RecordForm act={act} title={d?'Save changes':side==='borrow'?'Save borrowing':'Save lending'} submit={v=>({
    kind:'debt',id:d?.id,label:v('label'),direction:side,wallet:v('wallet') as Wallet,
    amountPaise:parseMoney(v('amount')),date:v('date'),due:v('due')||undefined,
  })}>
    {d&&<label>Direction<Choice value={side} onChange={e=>choose(e.target.value as Debt['direction'])}><option value="borrow">I borrowed</option><option value="lend">I lent</option></Choice></label>}
    <label>Fictional label<input name="label" maxLength={40} placeholder="e.g. Team A" required defaultValue={d?.label}/></label>
    <div className="pair"><Amount value={d?.amountPaise} label={side==='borrow'?'Amount borrowed (₹)':'Amount lent (₹)'}/><WalletInput initial={d?.wallet}/></div>
    <div className="pair"><label>Start date<input type="date" required name="date" max={today} defaultValue={d?.date??today}/></label>
    <label>Due date (optional)<input type="date" name="due" defaultValue={d?.due}/></label></div>
  </RecordForm>
}
function Debts({workspace:w,today,act}:Props){
  const a=accounts(w)
  const [error,fail]=useState('')
  const [task,set]=useState('')
  const perform:Action=(command,text,done)=>act(command,text,()=>{done?.();set('')})
  return <section className="story">
    <p>Repayments update wallets. Don’t add them again as spending or upcoming costs.</p>
    {(['borrow','lend'] as const).map(side=>{
      const mine=side==='borrow'
      return <section className="stack" key={side}>
        <h2>{mine?'I owe '+money(a.owed):'Owed to me '+money(a.due)}</h2>
        {w.debts.filter(d=>d.direction===side).map(d=>{
          const left=outstanding(d)
          return <section key={d.id} className="projection">
            <h3>{d.label} · {left?money(left)+(mine?' still to repay':' still due'):'Settled'}</h3>
            <p>{mine?'Borrowed':'Lent'} {money(d.amountPaise)} · {walletNames[d.wallet]} · {displayDate(d.date)}</p>
            {d.due && left>0 && <b>{d.due<today?'Overdue':d.due===today?'Due today':'Due'} · {displayDate(d.due)}</b>}
            {d.payments.map(p=><p key={p.id}>{mine?'Paid back':'Returned'} {money(p.amountPaise)} · {walletNames[p.wallet]} · {displayDate(p.date)}</p>)}
            <div className="actions">
              {left>0&&<button className="primary" onClick={()=>set('pay'+d.id)}>{mine?'Pay back':'Record money returned'}</button>}
              <button className="text-button" onClick={()=>set('edit'+d.id)}>Edit record</button>
            </div>
            {task==='pay'+d.id&&<RecordForm act={perform} title="Save repayment" submit={v=>({kind:'repay',id:d.id,date:v('date'),wallet:v('wallet') as Wallet,amountPaise:parseMoney(v('amount'))})}>
              <Amount label="Repayment (₹)"/><WalletInput initial={d.wallet}/>
              <label>Payment date<input type="date" required name="date" min={d.date} max={today} defaultValue={today}/></label>
            </RecordForm>}
            {task==='edit'+d.id&&<><DebtForm act={perform} today={today} d={d} direction={side}/>
              <button className="danger" onClick={()=>fail(perform({kind:'removeDebt',id:d.id},'Record removed'))}>Delete record and repayments</button></>}
            {(task==='pay'+d.id||task==='edit'+d.id)&&<button onClick={()=>set('')}>Cancel</button>}
          </section>
        })}
        <button className="outline" onClick={()=>set(side)}>{mine?'Borrowed money':'Lent money'}</button>
        {task===side&&<><DebtForm today={today} direction={side} act={perform}/><button onClick={()=>set('')}>Cancel</button></>}
      </section>
    })}
    {error&&<p role="alert">{error}</p>}
  </section>
}
function TemplateForm({workspace:w,act,today,t}:Props & {t?:Template}){
  const [type,set]=useState(t?.type??'expense')
  return <RecordForm act={act} title={t?'Save schedule':'Create schedule'} submit={v=>({
    kind:'template',id:t?.id,type,amountPaise:parseMoney(v('amount')),wallet:v('wallet') as Wallet,
    categoryId:v('category'),start:v('start'),end:v('end')||undefined,cadence:v('cadence') as Template['cadence'],note:v('note')||undefined
  })}>
    <div className="pair"><label>Entry type<Choice value={type} onChange={e=>set(e.target.value as Template['type'])}>
      <option value="expense">Expense</option><option value="income">Income</option></Choice></label>
    <label>Frequency<Choice name="cadence" defaultValue={t?.cadence}>
      {['daily','weekly','monthly'].map(c=><option key={c} value={c}>{c}</option>)}</Choice></label></div>
    <label>Schedule category<Choice key={type} name="category" required defaultValue={t?.type===type?t.categoryId:""}>
      <option value="">Choose a category</option>
      {w.categories.filter(c=>c.type===type && !c.archived).map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</Choice></label>
    <div className="pair"><Amount label="Scheduled amount (₹)" value={t?.amountPaise}/><WalletInput initial={t?.wallet}/></div>
    <div className="pair"><label>First date<input required type="date" name="start" defaultValue={t?.start??today}/></label>
      <label>End date (optional)<input type="date" name="end" defaultValue={t?.end}/></label></div>
    <label>Description (optional)<input name="note" maxLength={120} defaultValue={t?.note}/></label>
  </RecordForm>
}
function Schedules(props:Props){
  const {workspace:w,act,today}=props
  const [task,set]=useState('')
  const perform:Action=(cmd,text,done)=>act(cmd,text,()=>{done?.();set('')})
  const [error,fail]=useState('')
  return <section className="story">
    <p>Record only payments you made or money you received. Nothing is added automatically.</p>
    {w.templates.map(t=>{
      const date=nextDate(t)
      return <section key={t.id} className="projection">
        <h3>{t.note||w.categories.find(c=>c.id===t.categoryId)?.name} · {money(t.amountPaise)}</h3>
        <span>{t.type} · {t.cadence} · {walletNames[t.wallet]}</span>
        <b>{date?(date<=today?'Due · ':'Upcoming · ')+displayDate(date):t.paused?'Paused':'Schedule finished'}</b>
        {date && date<=today && <button className="outline" onClick={()=>fail(act({kind:'post',id:t.id,date},'Scheduled entry saved'))}>Record now</button>}
        <div className="actions"><button className="text-button" onClick={()=>fail(act({kind:'pause',id:t.id},'Schedule updated'))}>{t.paused?'Resume':'Pause'}</button>
          <button className="danger" onClick={()=>fail(act({kind:'removeTemplate',id:t.id},'Schedule removed'))}>Delete schedule</button></div>
        <button className="text-button" onClick={()=>set(task===t.id?'':t.id)}>{task===t.id?'Cancel':'Edit schedule'}</button>
        {task===t.id&&<TemplateForm {...props} act={perform} t={t}/>}
      </section>
    })}
    {error && <p role="alert">{error}</p>}
    <button className="primary" onClick={()=>set(task==='new'?'':'new')}>{task==='new'?'Cancel':'New schedule'}</button>
    {task==='new'&&<TemplateForm {...props} act={perform}/>}
  </section>
}
export default function FinanceTools(props:Props & {tool:string}){
  if(props.tool==='Wallets')return <Wallets {...props}/>
  if(props.tool==='Goal priority and transfers')return <GoalList {...props}/>
  if(props.tool==='Borrow and lend')return <Debts {...props}/>
  return <Schedules {...props}/>
}
