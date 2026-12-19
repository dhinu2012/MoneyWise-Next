import type { Workspace } from './model'
import { plusDays } from './dates'
import { weeklyInsights } from './ledger'
import { FinancialError } from './money'

export const rewards = {
  first: [10, 'Recorded a first entry'],
  saving: [15, 'Reserved savings for a goal'],
  reflection: [10, 'Reflected before buying'],
  'learn-scam': [10, 'Recognised time pressure'],
  'learn-budget': [10, 'Explored budget limits'],
  'learn-risk': [10, 'Understood investment risk'],
  week: [20, 'Reviewed seven days'],
} as const
export const step = 50
export function reward(key:string) {
  return key.startsWith('week-') ? rewards.week : rewards[key as keyof typeof rewards]
}
export function progress(w:Workspace) {
  const total=w.points.reduce((n,p)=>n+reward(p.key)[0],0)
  return {total,level:1+Math.floor(total/step),within:total%step}
}
export function weekKey(today:string) {
  const weekday=new Date(today+'T00:00:00Z').getUTCDay()
  return 'week-'+plusDays(today,-((weekday+6)%7))
}
export function direction(w:Workspace,today:string) {
  const {change}=weeklyInsights(w.transactions,today)
  return change===0?'same':change>0?'higher':'lower'
}
export function earn(w:Workspace,key:string,earnedAt:string) {
  if(!w.points.some(p=>p.key===key))w.points=[...w.points,{key,earnedAt}]
}
export function reviewAnswer(w:Workspace,today:string,answer:string,earnedAt:string) {
  if(answer!==direction(w,today))throw new FinancialError('reference','Compare the two expense totals above and try again.')
  earn(w,weekKey(today),earnedAt)
}
export function combinePoints(current:Workspace,incoming:Workspace) {
  const keys=new Set(current.points.map(p=>p.key))
  return [...current.points,...incoming.points.filter(p=>!keys.has(p.key))].sort((a,b)=>a.earnedAt.localeCompare(b.earnedAt))
}
