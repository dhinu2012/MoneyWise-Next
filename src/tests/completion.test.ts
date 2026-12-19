import {expect,it} from 'vitest'
import {fixture,today,timestamp} from './fixture'
import {accounts,goalSymbol} from '../domain/accounts'
import {purchasePreview} from '../domain/simulations'
import {backup,readBackup} from '../application/transfer'
import {previewCommand} from '../application/commands'
import {repository} from '../storage/repository'
import {openWorkspace} from '../store/workspace'

const ctx={today,now:timestamp,newId:'new'}
const finish={kind:'complete',id:'headphones'} as const
function reached(){
  return previewCommand(fixture(),{kind:'goal',targetPaise:40000,title:'Headphones',deadline:today},ctx).proposed
}
it('keeps the completion snapshot through release and backup',()=>{
  expect(()=>previewCommand(fixture(),finish,ctx)).toThrow()
  const w=reached()
  const change=previewCommand(w,finish,ctx)
  const done=change.proposed
  expect(change.needsConfirmation).toBe(true)
  expect(done.goal).toBeNull()
  expect(done.completedGoals?.[0]).toMatchObject({symbol:'headphones',savedAtCompletion:40000,completedOn:today})
  expect(accounts(done)).toEqual(accounts(w))
  expect(()=>previewCommand(done,finish,ctx)).toThrow()
  expect(()=>previewCommand(done,{kind:'deleteGoal',goalId:finish.id},ctx)).toThrow()
  expect(purchasePreview(done,60000,today)).toMatchObject({release:10000,goal:null})
  const release=previewCommand(done,{kind:'release',goalId:finish.id,amountPaise:10000},ctx)
  expect(release.needsConfirmation).toBe(true)
  const raw=backup(release.proposed,'normal',new Date(timestamp))
  expect(readBackup(raw,'normal',today).workspace.completedGoals?.[0]).toMatchObject({reservedPaise:30000,savedAtCompletion:40000})
  expect(()=>readBackup(raw.replace('"savedAtCompletion":40000','"savedAtCompletion":20000'),'normal',today)).toThrow()
})
it('promotes the next goal and confirms the same release as the purchase preview',()=>{
  const w=previewCommand(reached(),{kind:'goal',additional:true,targetPaise:20000,deadline:today},ctx).proposed
  const active=previewCommand(w,finish,ctx).proposed
  expect(active.goal?.id).toBe('new')
  const funded=previewCommand(active,{kind:'reserve',amountPaise:20000},ctx).proposed
  const buy=previewCommand(funded,{kind:'add',type:'expense',amountPaise:50000,date:today,categoryId:'expense-0'},{...ctx,newId:'sale'})
  expect(buy.releases).toEqual(purchasePreview(funded,50000,today).releases)
  expect(buy.proposed.completedGoals?.[0]?.reservedPaise).toBe(20000)
  expect(buy.proposed.goal?.reservedPaise).toBe(20000)
  expect(buy.needsConfirmation).toBe(true)
})
it('rejects unconfirmed, failed and duplicate completion without side effects',()=>{
  const bytes=JSON.stringify(reached())
  const store=openWorkspace(repository('normal',()=>({getItem:()=>bytes,setItem:()=>{throw Error()}})),
    {clock:()=>new Date(timestamp),uuid:()=>crypto.randomUUID()})
  const attempt=store.preview(finish,0)
  expect(()=>attempt.commit()).toThrow()
  expect(()=>store.preview(finish,0).commit(true)).toThrow()
  expect(store.getState().event).toBeNull()
  expect(store.getState().workspace.goal?.reservedPaise).toBe(40000)
})

it('assigns goal symbols without changing names or requiring one',()=>{
  expect([goalSymbol('Books'),goalSymbol('Cycle'),goalSymbol(),goalSymbol('earbuds')])
    .toEqual(['book','bike','star','headphones'])
})
