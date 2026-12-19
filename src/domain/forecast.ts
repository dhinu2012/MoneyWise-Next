import { accounts,goals,outstanding } from './accounts'
import { add,subtract,parseMoney,FinancialError } from './money'
import type { Workspace } from './model'
import { nextDate } from './schedule'
import { plusDays,validDate } from './dates'

export function forecast(w:Workspace,today:string,days:number,amount='',date='',cautious=false){
  if(![7,30,90].includes(days))throw new FinancialError('date','Use 7, 30 or 90 days.')
  const end=plusDays(today,days-1)
  const extra=amount?parseMoney(amount,true):0
  if(extra && (!validDate(date)||date<today||date>end))throw new FinancialError('date','Choose an allowance date in this period.')
  const actual=accounts(w)
  const essentials=w.plan?.remainingEssentialPaise??0
  const series=Array.from({length:days},(_,i)=>({date:plusDays(today,i),income:0,spend:0,repay:0,collect:0}))
  const timeline=new Map(series.map(s=>[s.date,s]))
  for(const t of w.templates){
    let day=nextDate(t,today)
    while(day && day<=end){
      const point=timeline.get(day)!
      const field=t.type==='income'?'income':'spend'
      point[field]=add(point[field],t.amountPaise)
      if(day===end)break
      day=nextDate(t,plusDays(day,1))
    }
  }
  for(const d of w.debts){
    if(!d.due||d.due>end)continue
    const point=timeline.get(d.due<today?today:d.due)!
    const field=d.direction==='borrow'?'repay':'collect'
    point[field]=add(point[field],outstanding(d))
  }
  let cash=actual.balance,owed=actual.owed,incoming=0,outgoing=0,principalIn=0,principalOut=0
  const points=series.map(day=>{
    incoming=add(incoming,day.income)
    outgoing=add(outgoing,day.spend)
    principalIn=add(principalIn,day.collect)
    principalOut=add(principalOut,day.repay)
    if(!cautious) cash=add(cash,add(add(day.income,day.collect),day.date===date?extra:0))
    cash=subtract(cash,add(day.spend,day.repay))
    owed=subtract(owed,day.repay)
    const free=subtract(subtract(subtract(cash,owed),essentials),actual.reserved)
    return {...day,cash,free}
  })
  const last=points.at(-1)!
  // Only allocate money available by the deadline and still covered on every subsequent day.
  let allocated=0
  const targets=goals(w).map((g,i)=>{
    const cutoff=g.deadline<end?g.deadline:end
    const guaranteedRoom=points.filter(p=>p.date>=cutoff).reduce((n,p)=>Math.min(n,p.free),last.free)
    const extra=g.deadline<today?0:Math.min(subtract(g.targetPaise,g.reservedPaise),Math.max(0,subtract(guaranteedRoom,allocated)))
    allocated=add(allocated,extra)
    const projected=add(g.reservedPaise,extra)
    return {id:g.id,name:g.title||'Goal '+(i+1),projected,gap:subtract(g.targetPaise,projected),deadline:g.deadline}
  })
  const minimum=Math.min(...points.map(p=>p.free))
  return {actual,last,points,targets,incoming,outgoing,principalIn,principalOut,essentials,extra,
    shortfall:Math.max(0,-minimum),end,projected:add(actual.reserved,allocated)}
}
