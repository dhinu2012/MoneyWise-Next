import {Choice} from './Choice'
import {Sheet} from './Sheet'
import { useState } from 'react'
import { ArrowLeft,ArrowRight } from 'lucide-react'
import { calendar } from '../application/personal'
import { monthlyDate } from '../domain/dates'
import { formatMoney as money, parseMoney } from '../domain/money'
import { displayDate,amountInput } from '../application/overview'
import type { Workspace } from '../domain/model'
import type { Action } from './useTracker'

type Props={workspace:Workspace, act:Action}
export function Categories({workspace,act}:Props){
  const [type,choose]=useState<'income'|'expense'>('expense')
  const [name,setName]=useState('')
  const [id,edit]=useState('')
  const [error,fail]=useState('')
  function reset(){setName('');edit('');fail('')}
  return <details className="setting"><summary>Custom categories</summary>
    <form className="story" onSubmit={e=>{
      e.preventDefault()
      const issue=act({kind:'category',name,type,...(id && {id})},id?'Category updated':'Category created')
      if(issue)fail(issue)
      else reset()
    }}>
      <label>Category type<Choice disabled={!!id} value={type} onChange={e=>{reset();choose(e.target.value as typeof type)}}>
        <option value="expense">Expense</option><option value="income">Income</option>
      </Choice></label>
      <label>Category name<input required maxLength={40} value={name} onChange={e=>setName(e.target.value)}/></label>
      <div className="actions"><button className="outline">{id?'Save name':'Create category'}</button>
        {id && <button type="button" onClick={reset}>Cancel</button>}</div>
      {error && <p role="alert">{error}</p>}
    </form>
    {workspace.categories.filter(c=>c.type===type && c.origin==='custom').map(c=><div className="line item" key={c.id}>
      <strong>{c.name}</strong>{c.archived?'Archived':<div className="actions">
        <button className="text-button" onClick={()=>{edit(c.id);setName(c.name);fail('')}}>Rename</button>
        <button className="text-button" onClick={()=>{
          fail(act({kind:'archive',id:c.id},'Category archived',reset))
        }}>Archive</button></div>}</div>)}
  </details>
}

export function Calendar({workspace,today,selected,select}:{workspace:Workspace,today:string,selected:string,select:(date:string)=>void}){
  const [month,move]=useState(today.slice(0,7)+'-01')
  return <section className="calendar">
    <div className="line">
      <button className="icon-button" aria-label="Previous month" disabled={month==='0001-01-01'} onClick={()=>move(monthlyDate(month,-1))}><ArrowLeft/></button>
      <strong>{displayDate(month).replace(/^\d+ /,'')}</strong>
      <button className="icon-button" aria-label="Next month" disabled={month==='9999-12-01'} onClick={()=>move(monthlyDate(month,1))}><ArrowRight/></button>
    </div>
    <div className="month">
      {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><small key={d}>{d}</small>)}
      {calendar(workspace.transactions,month).map(d=><button key={d.date}
        style={d.day===1?{gridColumnStart:d.offset+1}:undefined}
        aria-pressed={d.date===selected} aria-label={displayDate(d.date)+' spent '+money(d.spent)}
        onClick={()=>select(d.date)}>
        {d.day}<b>{d.spent?money(d.spent):'–'}</b>
      </button>)}
    </div>
    <p className="muted">Choose a day to see entries. A dash means no spending.</p>
  </section>
}
type Wish=Workspace['wishlist'][number]
export function WishForm({act,price=0,note=''}:{act:Action,price?:number,note?:string}) {
  const [error,fail]=useState('')
  const [show,set]=useState(false)
  return <><button className="outline" onClick={()=>set(true)}>Save for later</button>
    {show&&<Sheet title="Save for later" close={()=>set(false)}>
    <form className="story" onSubmit={e=>{
      e.preventDefault()
      const data=new FormData(e.currentTarget)
      const date=String(data.get('revisit'))
      try {
        const issue=act({kind:'wish',label:String(data.get('label')),amountPaise:parseMoney(String(data.get('price'))),
          ...(date && {reconsiderDate:date})},'Saved to wishlist')
        fail(issue)
        if(!issue)set(false)
      }catch{fail('Enter a positive price up to ₹10 lakh.')}
    }}>
      <label>Item name<input required name="label" maxLength={40} defaultValue={note.slice(0,40)}/></label>
      <label>Estimated price (₹)<input required name="price" inputMode="decimal" defaultValue={price?amountInput(price):''}/></label>
      <label>Reconsider on (optional)<input type="date" name="revisit"/></label>
      <p className="muted">A reminder here only. No money is spent or reserved.</p>
      <button className="outline">Add to wishlist</button>
      {error && <p role="alert">{error}</p>}
    </form>
  </Sheet>}</>
}
export function Wishlist({workspace,act,today,preview}:Props & {today:string,preview:(w:Wish)=>void}){
  const [error,fail]=useState('')
  return <section className="story wishlist">{!workspace.wishlist.some(w=>w.state==='planned')&&<p>No items yet. Save an idea to check later.</p>}
    {workspace.wishlist.filter(w=>w.state==='planned').map(w=><div className="item" key={w.id}>
      <strong>{w.label} · {money(w.amountPaise)}</strong>
      {w.reconsiderDate && <p>{w.reconsiderDate<=today?'Ready to reconsider':'Revisit'} · {displayDate(w.reconsiderDate)}</p>}
      <div className="actions"><button className="text-button" onClick={()=>preview(w)}>Check impact</button>
        <button className="text-button" onClick={()=>fail(act({kind:'closeWish',id:w.id},'Item closed'))}>Close item</button></div>
    </div>)}
    {error && <p role="alert">{error}</p>}
    <WishForm act={act}/>
  </section>
}
