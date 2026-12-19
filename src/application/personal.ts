import { history } from '../domain/ledger'
import type { Workspace,Transaction } from '../domain/model'
import { monthlyDate, ordinal, plusDays } from '../domain/dates'
import { add } from '../domain/money'

export function suggestions(workspace:Workspace,type:Transaction['type']) {
  const active = new Set(workspace.categories.filter(c=>!c.archived).map(c=>c.id))
  const groups=new Map<string,{row:Transaction,count:number}>()
  for(const row of history(workspace.transactions,workspace.categories,{type})){
    if(!active.has(row.categoryId)) continue
    const key=JSON.stringify([row.categoryId,row.amountPaise])
    const existing=groups.get(key)
    if(existing)existing.count++
    else groups.set(key,{row,count:1})
  }
  const options=[...groups.values()]
  const recent=options[0]
  const frequent=options.slice(1).sort((a,b)=>b.count-a.count)[0]
  return recent ? [recent,...(frequent?[frequent]:[])] : []
}

export function calendar(rows:Transaction[],first:string){
  const last=first==='9999-12-01'?'9999-12-31':plusDays(monthlyDate(first,1),-1)
  const amounts=new Map<string,number>()
  for(const r of rows) if(r.type==='expense' && r.date>=first && r.date<=last)
    amounts.set(r.date,add(amounts.get(r.date)??0,r.amountPaise))
  return Array.from({length:ordinal(last)-ordinal(first)+1},(_,i)=>{
    const date=plusDays(first,i)
    return {date,day:i+1,offset:new Date(date+'T00:00:00Z').getUTCDay(),spent:amounts.get(date)??0}
  })
}

export const badges:Record<string,string>={
  first:'First record · saved an entry',
  saving:'Goal builder · set money aside',
  planning:'Planner · chose a spending period',
  learning:'Scam spotter · identified a warning sign',
}
export function award(w:Workspace,kind:keyof typeof badges,now:string) {
  const key='badge:'+kind
  if(!w.achievementEvents.some(e=>e.key===key))w.achievementEvents=[...w.achievementEvents,{key,kind,earnedAt:now}]
}
