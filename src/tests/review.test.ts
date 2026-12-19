import { it, expect } from 'vitest'
import { overview } from '../application/overview'
import { review } from '../application/review'
import { previewCommand } from '../application/commands'
import { fixture, today, timestamp, row } from './fixture'
import type { Workspace } from '../domain/model'
it('reaches exact milestones once, including skipped levels, without altering the ledger',()=>{
  let w:Workspace=fixture()
  w.transactions.push(row('gift',200000,'income-1'))
  const ctx={today,now:timestamp,newId:'unused'}
  const before=structuredClone(w.transactions)
  for(const kind of ['reserve','release','reserve'] as const)
    w=previewCommand(w,{kind,amountPaise:160000},ctx).proposed
  expect(w.goal?.milestonesEarned).toEqual([25,50,75,100])
  expect(w.achievementEvents.filter(e=>e.kind==='milestone')).toHaveLength(4)
  expect(w.achievementEvents.filter(e=>e.kind==='saving')).toHaveLength(1)
  expect(w.transactions).toStrictEqual(before)
})
it('prioritizes shortfalls, exact monthly thresholds, patterns and evidence without duplicates',()=>{
  const w=fixture()
  w.plan.remainingEssentialPaise=60000
  w.budgets=[{categoryId:'expense-1',monthlyLimitPaise:20000}]
  expect(review(w,today).limits[0]?.status).toBe('below')
  for(const [index,status] of ['near','at','over'].entries()){
    w.transactions.push({...row('ride'+index,[1000,4000,1][index]!,'expense-1'),classification:'need'})
    expect(review(w,today).limits[0]?.status).toBe(status)
  }
  const result=review(w,today)
  expect(result.week.classifications.need).toBe(5001)
  expect(result.week.changePercent).toBeNull()
  expect(result.messages.map(m=>m.title)).toEqual(['₹150.01 of upcoming costs left unpaid','Travel · ₹0.01 over limit','Travel · 4 purchases','Spending limits don’t set money aside'])
  expect(review(w,'2027-01-01').limits[0]?.spent).toBe(0)
})

it('keeps the payment and the unpaid remainder separate across an adjustment',()=>{
  const w=fixture()
  const ctx={today,now:timestamp,newId:'paid'}
  const paid=previewCommand(w,{kind:'add',amountPaise:5000,type:'expense',categoryId:'expense-1',date:today},ctx)
  expect(paid.proposed.plan?.remainingEssentialPaise).toBe(15000)
  const adjusted=previewCommand(paid.proposed,{kind:'plan',plan:{...w.plan,remainingEssentialPaise:10000}},ctx)
  expect(adjusted.balance).toBe(85000)
  expect(adjusted.proposed.transactions).toEqual(paid.proposed.transactions)
  expect(adjusted.proposed.goal?.reservedPaise).toBe(40000)
  expect(overview(adjusted.proposed,today).funds).toMatchObject({daily:5000,flexible:35000})
})
