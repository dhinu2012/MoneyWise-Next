import {expect,it} from 'vitest'
import {previewCommand,type Command} from '../application/commands'
import {accounts} from '../domain/accounts'
import {nextDate} from '../domain/schedule'
import {fixture,today,timestamp} from './fixture'
import type {Workspace} from '../domain/model'
import {purchasePreview} from '../domain/simulations'
import {overview} from '../application/overview'
import {csv,backup,readBackup} from '../application/transfer'
import {repository} from '../storage/repository'
import {openWorkspace} from '../store/workspace'
function harness(){
  let w:Workspace=fixture(), n=0
  return {get w(){return w},apply(c:Command){
    const change=previewCommand(w,c,{today,now:timestamp,newId:'test-'+(++n)})
    w=change.proposed
    return change
  }}
}
it('protects primary savings first, previews both releases and transfers reservation only',()=>{
  const h=harness()
  h.apply({kind:'goal',additional:true,title:'Books',targetPaise:40000,deadline:today})
  const id=h.w.otherGoals[0]!.id
  h.apply({kind:'reserve',goalId:id,amountPaise:20000})
  expect(h.w.otherGoals[0]?.milestonesEarned).toEqual([25,50])
  expect(()=>h.apply({kind:'reserve',amountPaise:30001})).toThrow()
  expect(overview(h.w,today).funds.flexible).toBe(15000)
  const p=purchasePreview(h.w,60000,today)
  expect(p.releases.map(r=>r.release)).toEqual([10000,20000])
  expect(p.goal?.daily).toBe(8500)
  expect(p.alternative.extra).toBe(15000)
  h.apply({kind:'shift',from:id,to:'headphones',amountPaise:10000})
  expect(h.w.goal?.milestonesEarned).toEqual([25])
  expect(accounts(h.w)).toMatchObject({balance:90000,reserved:60000})
  h.apply({kind:'primary',id})
  expect(h.w.goal?.title).toBe('Books')
  expect(h.apply({kind:'deleteGoal',goalId:id})).toMatchObject({needsConfirmation:true,release:10000})
  expect(h.w.goal?.id).toBe('headphones')
})
it('keeps debt out of consumption, reconciles partial payments and preserves linked history',()=>{
  const h=harness()
  const terms={kind:'debt',date:today,wallet:'digital',label:'A',direction:'borrow',amountPaise:30000} as const
  h.apply(terms)
  const id=h.w.debts[0]!.id
  expect(accounts(h.w)).toMatchObject({income:150000,spent:60000,balance:120000,owed:30000,available:90000})
  expect(overview(h.w,today).funds.flexible).toBe(35000)
  const pay={kind:'repay',date:today,id,amountPaise:10000,wallet:'digital'} as const
  h.apply(pay)
  expect(accounts(h.w)).toMatchObject({balance:110000,owed:20000,balances:{general:90000,cash:0,digital:20000}})
  expect(()=>h.apply({...pay,amountPaise:20001})).toThrow()
  expect(()=>h.apply({...terms,id,amountPaise:9999})).toThrow()
  h.apply({...terms,id,amountPaise:25000})
  h.apply({...pay,amountPaise:15000})
  h.apply({...terms,direction:'lend',wallet:'general'})
  expect(accounts(h.w)).toMatchObject({due:30000,owed:0,available:60000})
  h.apply({...pay,id:h.w.debts.at(-1)!.id,wallet:'cash'})
  expect(accounts(h.w)).toMatchObject({due:20000,balance:70000})
  const file=backup(h.w,'normal',new Date(timestamp))
  expect(readBackup(file,'normal',today).summary.balance).toBe(70000)
  expect(csv(h.w,'normal','','')).toContain('Repaid in')
  expect(h.apply({kind:'removeDebt',id:h.w.debts.at(-1)!.id})).toMatchObject({balance:90000,needsConfirmation:true})
})
it('atomically rejects failed, repeated, same-wallet and overdrawn transfers and duplicate repayment commits',()=>{
  let bytes=JSON.stringify(fixture()),fail=true
  const store=openWorkspace(repository('normal',()=>({getItem:()=>bytes,setItem:(_,s)=>{if(fail)throw Error();bytes=s}})),
    {clock:()=>new Date(timestamp),uuid:()=>crypto.randomUUID()})
  const transfer={kind:'transfer',from:'general',to:'cash',amountPaise:20000} as const
  const a=store.preview(transfer,0)
  expect(()=>a.commit(true)).toThrow()
  expect(store.getState().workspace.transfers).toHaveLength(0)
  expect(JSON.parse(bytes).transfers).toHaveLength(0)
  fail=false
  const w=a.commit(true).workspace
  expect(accounts(w)).toMatchObject({balances:{cash:20000,general:70000,digital:0},income:150000,spent:60000})
  expect(()=>a.commit(true)).toThrow()
  expect(()=>store.preview({...transfer,to:'general'},1)).toThrow()
  expect(()=>store.preview({...transfer,amountPaise:70001},1)).toThrow()
  const d=store.preview({kind:'debt',direction:'borrow',amountPaise:5000,date:today,wallet:'general',label:'A'},1).commit(true)
  const payment=store.preview({kind:'repay',date:today,id:d.workspace.debts[0]!.id,wallet:'general',amountPaise:2000},2)
  payment.commit(true)
  expect(()=>payment.commit(true)).toThrow()
  expect(accounts(store.getState().workspace).owed).toBe(3000)
})
it('keeps the monthly anchor, handles missed dates and never auto-posts',()=>{
  const h=harness()
  const template={kind:'template',start:'2024-01-31',end:'2024-03-31',cadence:'monthly',wallet:'cash',type:'income',amountPaise:10000,categoryId:'income-1'} as const
  h.apply(template)
  const id=h.w.templates[0]!.id
  h.apply({kind:'pause',id})
  expect(nextDate(h.w.templates[0]!)).toBeNull()
  h.apply({kind:'pause',id})
  expect(accounts(h.w).income).toBe(150000)
  for(const date of ['2024-01-31','2024-02-29','2024-03-31']){
    expect(nextDate(h.w.templates[0]!)).toBe(date)
    expect(h.apply({kind:'post',id,date}).needsConfirmation).toBe(true)
    expect(()=>h.apply({kind:'post',id,date})).toThrow()
  }
  expect(nextDate(h.w.templates[0]!)).toBeNull()
  h.apply({...template,id,cadence:'weekly'})
  h.apply({kind:'removeTemplate',id})
  expect(accounts(h.w)).toMatchObject({income:180000,balances:{cash:30000}})
})
