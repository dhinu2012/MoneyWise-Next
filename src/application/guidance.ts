import {overview} from './overview'
import {review} from './review'
import {formatMoney,subtract} from '../domain/money'
import type {Workspace} from '../domain/model'

export function followUp(w:Workspace,rowId:string,today:string){
  const row=w.transactions.at(-1)
  if(!row||row.id!==rowId||row.date!==today)return
  if(row.type==='expense' && w.plan?.remainingEssentialPaise){
    const prior=w.plan.remainingEssentialPaise
    const paid=Math.min(row.amountPaise,prior)
    return {kind:'cost' as const,prior,paid,plan:{...w.plan,remainingEssentialPaise:subtract(prior,paid)}}
  }
  if(row.type!=='income'||!w.goal)return
  const {funds,maxReserve,status}=overview(w,today)
  const amount=Math.min(row.amountPaise,funds.flexible,maxReserve)
  if(amount && status?.status!=='overdue')return {kind:'save' as const,title:w.goal.title||'your goal'}
  return undefined
}

export function weeklyAction(w:Workspace,today:string){
  const {funds,status}=overview(w,today)
  if(funds.uncoveredPrincipal)return {href:'#/debts',label:'Check what you owe'}
  if(funds.shortfall)return {href:'#/spending',label:'Review upcoming costs'}
  if(status?.status==='overdue'||status?.status==='today')return {href:'#/plan',label:'Check your goal date'}
  const {limits,week}=review(w,today)
  const limit=limits.find(b=>b.status!=='below')
  if(limit)return {href:'#/limits',label:'Check the '+limit.name+' limit'}
  if(status?.status==='achieved')return {href:'#/goals',label:'Finish your goal'}
  if(status)return {href:'#/what-if',label:'Explore saving '+formatMoney(status.gap)+' for '+(w.goal?.title||'your goal')}
  if(week.repeated.length)return {href:'#/activity',label:'Review repeated purchases'}
  return w.completedGoals?.length?{href:'#/goals',label:'See completed goals'}:{href:'#/plan',label:'Choose a savings goal'}
}
