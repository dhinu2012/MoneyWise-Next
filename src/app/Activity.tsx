import { ArrowLeftRight, ChevronRight, HandCoins } from 'lucide-react'
import { Choice } from './Choice'
import { Entries, type PageProps } from './Entries'
import { principalRows,wallets } from '../domain/accounts'
import {Sheet,walletNames} from './Sheet'
import {useDraft} from './useDraft'
import { Calendar } from './Personal'
import { useState } from 'react'
import { displayDate } from '../application/overview'
import { history } from '../domain/ledger'
import { formatMoney } from '../domain/money'

const initial = {wallet:'', search: '', type: '', categoryId: '', from: '', to: '' }

export function Activity({ workspace, open, today }: PageProps & {today:string}) {
  const [filters, setFilters] = useDraft('history',initial)
  const { search, type, categoryId, from, to } = filters
  const [sheet,show]=useState('')
  const [draft,setDraft]=useState(initial)
  const invalid=!!(draft.to && draft.from && draft.from>draft.to)
  const chips=(Object.keys(filters) as (keyof typeof filters)[]).filter(k=>k!=='search'&&filters[k])
  function chip(k:keyof typeof filters){
    if(k==='categoryId')return workspace.categories.find(c=>c.id===categoryId)?.name
    if(k==='wallet')return walletNames[filters.wallet as keyof typeof walletNames]
    return k==='from'?'From '+displayDate(from):k==='to'?'To '+displayDate(to):type==='income'?'Received':'Spent'
  }
  const active = Object.values(filters).some(Boolean)
  const rows = history(workspace.transactions, workspace.categories, {
    search, categoryId,
    ...(type === 'income' || type === 'expense' ? { type } : {}),
    ...(from && { from }), ...(to && { to }),
  }).filter(row=>!filters.wallet || (row.wallet??'general')===filters.wallet)
  function field(name: keyof typeof filters) {
    return {
      value: draft[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setDraft({ ...draft, [name]: event.target.value }),
    }
  }
  const movements=categoryId||type?[]:[
    ...principalRows(workspace).map(p=>({...p,text:({'Repaid out':'Paid back','Repaid in':'Money returned','Borrowed in':'Borrowed','Lent out':'Lent'}[p.type]??p.type)+' · '+p.label})),
    ...workspace.transfers.filter(t=>!filters.wallet||t.from===filters.wallet||t.to===filters.wallet)
      .map(t=>({...t,wallet:filters.wallet,text:'Moved money · '+walletNames[t.from]+' → '+walletNames[t.to]}))]
      .filter(p=>(!filters.wallet||p.wallet===filters.wallet)&&(!from||p.date>=from)&&(!to||p.date<=to)&&p.text.toLowerCase().includes(search.trim().toLowerCase()))
  // One pass per collection keeps the date groups in newest-first order.
  function group<T extends {date:string}>(items:T[]){
    const byDate=new Map<string,T[]>()
    for(const row of items){
      if(!byDate.has(row.date))byDate.set(row.date,[])
      byDate.get(row.date)!.push(row)
    }
    return byDate
  }
  const ordinary=group(rows), other=group(movements)
  const dates=[...new Set([...ordinary.keys(),...other.keys()])].sort().reverse()
  return (
    <section className="panel activity">
      <div role="search">
        <input type="search" aria-label="Search transactions" placeholder="Search name, category or note" value={search} onChange={e=>setFilters({...filters,search:e.target.value})}/>
        <div className="line toolbar">
          <button onClick={()=>{setDraft(filters);show('Filters')}}>Filters{chips.length?' ('+chips.length+')':''}</button>
          <button onClick={()=>show('Calendar')}>Calendar</button>
          <a href="#/wallets">Wallets</a>
        </div>
        {sheet==='Calendar' && <Sheet title="Calendar" close={()=>show('')}>
          <Calendar selected={from===to?from:''} workspace={workspace} today={today} select={date=>{setFilters({...initial,from:date,to:date});show('')}}/>
        </Sheet>}
        {sheet==='Filters' && <Sheet title="Filters" close={()=>show('')}>
          <div className="filters">
        <label>Type<Choice {...field('type')}>
          <option value="">All types</option><option value="income">Income</option><option value="expense">Expense</option>
        </Choice></label>
        <label>Category<Choice {...field('categoryId')}>
          <option value="">All categories</option>
          {workspace.categories.map(item => <option key={item.id} value={item.id}>
            {item.name} · {item.type}
          </option>)}
        </Choice></label>
        <label>Wallet<Choice {...field('wallet')}><option value="">All wallets</option>
          {wallets.map(k=><option key={k} value={k}>{walletNames[k]}</option>)}</Choice></label>
        <label>From<input type="date" {...field('from')} /></label>
        <label>To<input type="date" {...field('to')} /></label>
          </div>
          {invalid && <p role="alert">Choose an end date on or after the start date.</p>}
          <div className="actions"><button className="outline" onClick={()=>setDraft({...initial,search})}>Clear</button>
            <button disabled={invalid} className="primary" onClick={()=>{setFilters(draft);show('')}}>Apply</button></div>
        </Sheet>}
      </div>
      <div className="actions">{chips.map(k=><button className="outline" key={k} onClick={()=>setFilters({...filters,[k]:''})}>{chip(k)} ×</button>)}
        {active && <button className="text-button" onClick={()=>setFilters(initial)}>Reset filters</button>}</div>
      {!dates.length && <h2>{active?'No matches':'No transactions'}</h2>}
      {!active&&!dates.length&&<button className="primary" onClick={()=>open({kind:'entry',type:'income'})}>Add money</button>}
      {dates.map(date=><section className="day" key={date}>
        <h2>{date === today && <span className="day-pill">Today</span>}{displayDate(date)}</h2>
        <Entries workspace={workspace} open={open} grouped rows={ordinary.get(date)??[]}/>
        {other.get(date)?.map(m => {
          const isMove = m.text.startsWith('Moved money')
          const MoveIcon = isMove ? ArrowLeftRight : HandCoins
          return <a className="line item movement-row" key={m.id} href={isMove ? '#/wallets' : '#/debts'}>
            <span className="entry-icon movement-icon" aria-hidden="true"><MoveIcon size={17} /></span>
            <span className="movement-text">{m.text}</span>
            <strong className="mw-money">{formatMoney(m.amountPaise)}</strong>
            <ChevronRight size={16} className="movement-chevron" aria-hidden="true" />
          </a>
        })}
      </section>)}
      {workspace.plan && <button className="text-button" onClick={()=>open({kind:'plan'})}>Update upcoming costs</button>}
    </section>
  )
}
