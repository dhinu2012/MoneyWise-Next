import {it,expect} from 'vitest'
import {fixture,today} from './fixture'
import {forecast} from '../domain/forecast'
import {portfolio,initialPractice} from '../domain/practice'
it('projects only explicit receipts, applies priority and leaves the ledger intact',()=>{
  const w=fixture()
  w.plan.expectedAllowancePaise=50000
  w.otherGoals.push({...w.goal,id:'books',reservedPaise:0,targetPaise:30000})
  w.goal.targetPaise=60000
  w.templates.push({id:'week',cadence:'weekly',type:'income',amountPaise:10000,start:today,categoryId:'income-1',wallet:'cash',paused:false,posted:[]},
    {id:'cost',cadence:'daily',type:'expense',amountPaise:1000,start:today,categoryId:'expense-1',wallet:'digital',paused:false,posted:[]})
  w.debts.push({id:'loan',label:'A',date:today,due:today,direction:'borrow',amountPaise:5000,wallet:'cash',payments:[]})
  const prior=JSON.stringify(w)
  const r=forecast(w,today,7)
  expect(r.actual.balance).toBe(95000)
  expect(r.last.cash).toBe(93000)
  expect(r.targets.map(x=>x.projected)).toEqual([60000,18000])
  expect(forecast(w,today,7,'120',today).targets[1]?.gap).toBe(0)
  expect(forecast(w,today,7,'120',today,true).last.cash).toBe(83000)
  expect(forecast(w,today,90,'','',true).shortfall).toBe(55000)
  expect(()=>forecast(w,today,7,'100','2027-01-01')).toThrow()
  expect(JSON.stringify(w)).toBe(prior)
})
it('protects deadlines and does not double count repayments or paused schedules',()=>{
  const w=fixture()
  w.goal.deadline=today
  w.debts.push({id:'loan',label:'Team',date:today,due:'2026-12-14',direction:'lend',amountPaise:5000,wallet:'general',payments:[]})
  const r=forecast(w,today,30,'100','2026-12-14')
  expect(r.last.cash).toBe(100000)
  expect(r.targets[0]?.projected).toBe(70000)
  expect(forecast(w,today,30,'100','2026-12-14',true).last.cash).toBe(85000)
})
it('uses deterministic fictional paths and rejects invalid allocations',()=>{
  const result=portfolio(initialPractice)
  expect(result).toMatchObject({capital:1000000,left:400000,right:550000,change:-50000})
  expect(portfolio({...initialPractice,path:'fall'}).change).toBe(-150000)
  expect(portfolio({...initialPractice,path:'rise'}).change).toBe(125000)
  expect(portfolio({...initialPractice,path:'flat'}).change).toBe(0)
  expect(portfolio({...initialPractice,years:2}).total).toBe(925000)
  expect(()=>portfolio({...initialPractice,weight:101})).toThrow()
})
