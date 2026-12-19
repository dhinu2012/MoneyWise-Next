import { useRef, useState } from 'react'
import { backup, csv, maxBytes } from '../application/transfer'
import type { Store, Saved } from './useTracker'
import { formatMoney } from '../domain/money'
import { WorkspaceError } from '../storage/repository'

function download(text:string,file:string,type:string){
  const anchor=document.createElement('a')
  anchor.href=URL.createObjectURL(new Blob([text],{type}))
  anchor.download=file
  anchor.click()
  setTimeout(()=>URL.revokeObjectURL(anchor.href),1000)
}
export default function Transfer({store,data,saved,report}:{store:Store,data:Saved,saved:(s:Saved,text:string)=>void,report:(e:WorkspaceError)=>void}){
  const [from,setFrom]=useState('')
  const [to,setTo]=useState('')
  const [error,fail]=useState('')
  const [pending,preview]=useState<ReturnType<Store['prepareRestore']>|null>(null)
  const ticket=useRef(0)
  const {workspace:w}=data
  const prefix='moneywise-'+store.mode
  function failed(e:unknown){
    if(e instanceof WorkspaceError && e.code==='stale')report(e)
    fail(e instanceof Error?e.message:'Could not open the file.')
  }
  function saveBackup(){
    try { download(backup(w,store.mode,new Date()),prefix+'.json','application/json');fail('') }
    catch(e){failed(e)}
  }
  return <section className="story">
    <h2>My records</h2>
    <p className="muted">Downloads contain your records. Keep them private.</p>
    <details className="setting"><summary>Download spending report</summary>
      <div className="pair"><label>Report start<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label>
      <label>Report end<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label></div>
      <p className="muted">Leave both blank for every entry. Open as text to preserve amounts and notes.</p>
      <button className="outline" onClick={()=>{
        try{ download(csv(w,store.mode,from,to),prefix+'-'+(from||'start')+'-'+(to||'end')+'.csv','text/csv;charset=utf-8');fail('') }
        catch(e){failed(e)}
      }}>Download CSV</button>
    </details>
    <button className="outline" onClick={saveBackup}>Back up my records</button>
    <details className="setting"><summary>Restore records</summary>
    <p>Choose a {store.mode} JSON backup to preview. Earned Habit Points are kept once.</p>
    <label>Preview backup<input type="file" accept=".json,application/json" onChange={async e=>{
      const file=e.target.files?.[0]
      const token=++ticket.current
      preview(null); fail('')
      e.target.value=''
      if(!file)return
      if(file.size>maxBytes)return fail('Backup exceeds 2 MiB.')
      try{
        const raw=await file.text()
        if(ticket.current===token)preview(store.prepareRestore(raw,w.revision))
      }catch(e){if(ticket.current===token)failed(e)}
    }}/></label>
    {pending && <div className="projection">
      <h3>Replace {store.mode} records?</h3>
      <p>From {pending.exportedAt.slice(0,10)} · {pending.count} entries · balance {formatMoney(pending.summary.balance)}</p>
      <p>{formatMoney(pending.summary.reserved)} saved for goals · {formatMoney(pending.summary.owed)} owed · {formatMoney(pending.summary.due)} due to you.</p>
      <p>Current goal · {pending.goal || 'None'}{pending.completedGoalCount>0&&' · '+pending.completedGoalCount+' completed'}. This replaces all {w.transactions.length} current entries, plan, categories, goals, wallet transfers, debts, schedules, wishlist and awards. Download your current backup first.</p>
      <div className="actions">
        <button className="outline" onClick={()=>preview(null)}>Cancel restore</button>
        <button className="danger" onClick={()=>{
          try{saved(pending.replace(true),'Backup restored');preview(null);fail('')}catch(e){failed(e)}
        }}>Confirm replacement</button>
      </div>
    </div>}
    </details>
    {error && <p role="alert">{error}</p>}
  </section>
}
