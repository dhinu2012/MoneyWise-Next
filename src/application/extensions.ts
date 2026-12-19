import { z } from 'zod'
import { debtFields,id,movement,templateFields,transferFields,date,positive } from '../domain/model'
import type { Workspace } from '../domain/model'
import { accounts,goals,outstanding } from '../domain/accounts'
import { nextDate } from '../domain/schedule'
import { FinancialError,subtract,add } from '../domain/money'

export const extensionCommands=[
  z.strictObject({kind:z.literal('primary'),id}),
  z.strictObject({kind:z.literal('shift'),from:id,to:id,amountPaise:positive}),
  z.strictObject({kind:z.literal('transfer'),...transferFields}),
  z.strictObject({kind:z.literal('debt'),id:id.optional(),...debtFields}),
  z.strictObject({kind:z.literal('repay'),id,...movement}),
  z.strictObject({kind:z.literal('removeDebt'),id}),
  z.strictObject({kind:z.literal('template'),id:id.optional(),...templateFields}),
  z.strictObject({kind:z.literal('pause'),id}),
  z.strictObject({kind:z.literal('removeTemplate'),id}),
  z.strictObject({kind:z.literal('post'),id,date}),
] as const
type Extra=z.infer<(typeof extensionCommands)[number]>
function requireValid(ok:unknown,message:string):asserts ok {
  if(!ok)throw new FinancialError('reference',message)
}
export function extend(next:Workspace,command:Extra,{today,now,newId}:{today:string,now:string,newId:string}){
  const {kind}=command
  if(kind==='primary'){
    const list=goals(next)
    const selected=list.find(g=>g.id===command.id)
    requireValid(selected,'Select a goal.')
    next.goal=selected
    next.otherGoals=list.filter(g=>g!==selected)
  }else if(kind==='shift'){
    const {from,to,amountPaise:n}=command
    const list=goals(next)
    const source=list.find(g=>g.id===from),dest=list.find(g=>g.id===to)
    requireValid(source && dest && from!==to && source.reservedPaise>=n && add(dest.reservedPaise,n)<=dest.targetPaise,
      'Choose two different goals and stay within your saved amount and target.')
    const moved=list.map(g=>({...g,reservedPaise:g===source?subtract(g.reservedPaise,n):g===dest?add(g.reservedPaise,n):g.reservedPaise}))
    next.goal=moved[0]!
    next.otherGoals=moved.slice(1)
  }else if(kind==='transfer'){
    const {from,to,amountPaise}=command
    requireValid(from!==to && accounts(next).balances[from]>=amountPaise,'Choose different wallets and stay within the source balance.')
    next.transfers=[...next.transfers,{id:newId,from,to,amountPaise,date:today}]
  }else if(kind==='debt'){
    const {direction,label,date,due,wallet,amountPaise,id}=command
    const prior=next.debts.find(d=>d.id===id)
    requireValid(!id||prior,'Reopen this money record.')
    requireValid(date<=today && (!due||due>=date),'Check the start and repayment dates.')
    requireValid(!prior?.payments.length || (direction===prior.direction && prior.payments.every(p=>p.date>=date)),
      'Keep the direction and start before all repayments.')
    const item={id:id??newId,direction,label,date,due,wallet,amountPaise,payments:prior?.payments??[]}
    requireValid(outstanding(item)>=0,'The original amount cannot be less than payments made.')
    next.debts=[...next.debts.filter(d=>d!==prior),item]
  }else if(kind==='repay'||kind==='removeDebt'){
    const d=next.debts.find(item=>item.id===command.id)
    requireValid(d,'Reopen the money record.')
    if(kind==='removeDebt')next.debts=next.debts.filter(item=>item!==d)
    else{
      const {amountPaise,wallet,date}=command
      requireValid(date>=d.date && date<=today && amountPaise<=outstanding(d),'Check the date and amount still owed.')
      const payments=[...d.payments,{id:newId,date,wallet,amountPaise}]
      next.debts=next.debts.map(item=>item===d?{...item,payments}:item)
    }
  }else{
    const t=next.templates.find(item=>item.id===command.id)
    if(kind==='template'){
      const {id,type,start,end,cadence,categoryId,note,wallet,amountPaise}=command
      requireValid(!id||t,'Reopen this schedule.')
      requireValid(!end||end>=start,'End must be on or after the first date.')
      const item={id:id??newId,type,start,end,cadence,categoryId,note,wallet,amountPaise,paused:t?.paused??false,posted:t?.posted??[]}
      next.templates=[...next.templates.filter(old=>old!==t),item]
    }else{
      requireValid(t,'Reopen this schedule.')
      if(kind==='removeTemplate')next.templates=next.templates.filter(item=>item!==t)
      if(kind==='pause')next.templates=next.templates.map(item=>item===t?{...t,paused:!t.paused}:item)
      if(kind==='post'){
        const {date}=command
        requireValid(date<=today && nextDate(t)===date,'This entry isn’t due or was already recorded.')
        const {type,categoryId,amountPaise,wallet,note}=t
        next.transactions=[...next.transactions,{id:newId,type,categoryId,amountPaise,wallet,note,date,createdAt:now,updatedAt:now}]
        next.templates=next.templates.map(item=>item===t?{...t,posted:[...t.posted,date]}:item)
      }
    }
  }
}
