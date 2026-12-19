import {it,expect} from 'vitest'
import {fixture,today,timestamp} from './fixture'
import {emptyWorkspace,migrate,workspaceSchema} from '../domain/workspace'
import {forecast} from '../domain/forecast'
import {previewPrice} from '../application/purchase'
import {review} from '../application/review'
import {previewCommand} from '../application/commands'
import {accounts} from '../domain/accounts'
import {backup,readBackup,csv} from '../application/transfer'
import {progress} from '../domain/points'
import {nextDate} from '../domain/schedule'

const terms={id:'debt',date:'2026-12-11',direction:'borrow',wallet:'cash',label:'Team',amountPaise:10000,payments:[]} as const
it('explains principal exposure even with cash left and no goals or plan',()=>{
  const w=emptyWorkspace()
  w.debts=[{...terms,payments:[]}]
  const preview=previewPrice(w,'25',today).preview
  expect(preview).toMatchObject({outcome:'affected',after:{balance:7500,uncoveredPrincipal:2500,flexible:0}})
  const posted=previewCommand(w,{kind:'add',type:'expense',categoryId:'expense-0',amountPaise:2500,date:today,wallet:'cash'},
    {today,now:timestamp,newId:'entry'}).proposed
  expect(review(posted,today).messages[0]?.title).toBe('₹25 short for repayments')
  expect(previewPrice(posted,'76',today).preview?.after).toMatchObject({unfunded:100,uncoveredPrincipal:10000})
  expect(accounts(w).balance).toBe(10000)
})
it('reconciles a multi-goal, multi-wallet backup including repayments, scheduled costs and learning',()=>{
  const w=fixture()
  w.otherGoals=[{...w.goal,title:'Trip',deadline:'2026-12-12',reservedPaise:10000,id:'trip'}]
  w.debts=[{...terms,due:'2026-12-12',payments:[{id:'p',wallet:'cash',date:today,amountPaise:4000}]}]
  w.transfers=[{id:'move',from:'general',to:'digital',date:today,amountPaise:5000}]
  w.templates=[{id:'school',type:'expense',categoryId:'expense-2',amountPaise:1000,cadence:'weekly',start:today,posted:[],wallet:'digital',paused:true}]
  w.points=[{key:'learn-risk',earnedAt:timestamp}]
  const saved=readBackup(backup(w,'demo',new Date(timestamp)),'demo',today)
  expect(saved.workspace).toEqual(w)
  expect(saved.summary).toMatchObject({reserved:50000,owed:6000,balance:96000,balances:{general:85000,digital:5000,cash:6000}})
  const result=forecast(w,today,7)
  expect(result.points[0]).toMatchObject({cash:90000,free:25000})
  expect(result.targets[1]?.projected).toBe(10000)
  expect(review(w,today).messages[0]?.title).toContain('Trip')
  expect(progress(w).total).toBe(10)
  const report=csv(w,'demo',today,today)
  expect(report).toContain('"Transfer","Internal","50.00"')
  expect(report).toContain('"Repaid out","Principal","40.00"')
  expect(report).not.toContain('Borrowed')
  expect(()=>forecast(w,today,8)).toThrow()
  const t=w.templates[0]!
  t.paused=false
  t.start='9999-12-31'
  t.posted=[t.start]
  expect(nextDate(t)).toBeNull()
  expect(()=>workspaceSchema.parse({...w,goal:null})).toThrow()
  expect(()=>workspaceSchema.parse({...w,transfers:[{...w.transfers[0],to:'general'}]})).toThrow()
  expect(()=>workspaceSchema.parse({...w,templates:[{...t,categoryId:'income-0'}]})).toThrow()
  expect(()=>workspaceSchema.parse({...w,debts:[{...terms,due:'2026-11-30'}]})).toThrow()
  expect(()=>workspaceSchema.parse({...w,debts:[{...w.debts[0],date:'2026-12-14',due:undefined}]})).toThrow()
})
it('migrates exact legacy evidence once and leaves historical achievement timestamps intact',()=>{
  const {transactions,categories,goal,plan,budgets,wishlist,preferences}=fixture()
  const achievementEvents=['first','saving','learning','planning'].map(kind=>({kind,key:'badge:'+kind,earnedAt:timestamp}))
  const w=migrate({revision:9,schemaVersion:1,transactions,categories,goal,plan,budgets,wishlist,preferences,achievementEvents})
  expect(progress(w).total).toBe(35)
  expect(migrate(w).points).toEqual(w.points)
  expect(w.achievementEvents).toEqual(achievementEvents)
})
