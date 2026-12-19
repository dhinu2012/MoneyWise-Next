import {expect,it} from 'vitest'
import {followUp,weeklyAction} from '../application/guidance'
import {fixture,today,row} from './fixture'

it('suggests only the latest payment and caps the remaining commitment',()=>{
  const w=fixture()
  expect(followUp(w,'snacks',today)).toBeUndefined()
  expect(followUp(w,'books',today)).toMatchObject({paid:6000,plan:{remainingEssentialPaise:9000}})
  w.transactions.push(row('trip',20000))
  expect(followUp(w,'trip',today)).toMatchObject({paid:15000,plan:{remainingEssentialPaise:0}})
  expect(w.plan.remainingEssentialPaise).toBe(15000)
})
it('prioritizes essential costs over limits or further saving',()=>{
  const w=fixture()
  w.transactions.push(row('pay',10000,'income-0'))
  expect(followUp(w,'pay',today)?.kind).toBe('save')
  w.budgets=[{categoryId:'expense-0',monthlyLimitPaise:27000}]
  expect(weeklyAction(w,today).href).toBe('#/limits')
  w.plan.remainingEssentialPaise=70000
  expect(followUp(w,'pay',today)).toBeUndefined()
  expect(weeklyAction(w,today).href).toBe('#/spending')
})
