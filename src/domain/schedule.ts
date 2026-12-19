import { monthlyDate, plusDays, daysBetween } from './dates'
import type { Template } from './model'

export function nextDate(t:Template,from=t.start):string|null {
  if(t.paused)return null
  const step=t.cadence==='weekly'?7:1
  const month=(d:string)=>Number(d.slice(0,4))*12+Number(d.slice(5,7))
  const elapsed=t.cadence==='monthly'?month(from)-month(t.start):Math.ceil(daysBetween(t.start,from)/step)
  const posted=new Set(t.posted)
  for(let i=Math.max(0,elapsed);;i++){
    if(t.cadence==='monthly'?month(t.start)+i>120000:i*step>daysBetween(t.start,'9999-12-31'))return null
    const at=t.cadence==='monthly'?monthlyDate(t.start,i):plusDays(t.start,i*step)
    if(t.end && at>t.end)return null
    if(at>=from && !posted.has(at))return at
  }
}
