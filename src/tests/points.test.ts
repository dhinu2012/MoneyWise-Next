import {it,expect} from 'vitest'
import {previewCommand} from '../application/commands'
import type {Command} from '../application/commands'
import {timestamp,today,fixture} from './fixture'
import {progress,weekKey} from '../domain/points'
import {emptyWorkspace,workspaceSchema} from '../domain/workspace'
import {accounts} from '../domain/accounts'
import {backup} from '../application/transfer'
import {openWorkspace} from '../store/workspace'
import {repository} from '../storage/repository'

const apply=(command:Command,w=emptyWorkspace(),date=today)=>previewCommand(w,command,{today:date,newId:'new',now:timestamp}).proposed
it('unlocks a level without money, with one award per check and Monday window',()=>{
  let w=emptyWorkspace()
  const checks:Command[]=[{kind:'weekly',answer:'same'},{kind:'learn',answer:'loss'},{kind:'learn',answer:'limit'},{kind:'lesson',answer:'pressure'}]
  for(const c of [...checks,...checks])w=apply(c,w)
  expect(progress(w)).toEqual({total:50,level:2,within:0})
  expect(accounts(w)).toEqual(accounts(emptyWorkspace()))
  expect(weekKey(today)).toBe('week-2026-12-07')
  expect(progress(apply(checks[0]!,w,'2026-12-14')).total).toBe(70)
  expect(()=>apply({kind:'weekly',answer:'lower'},fixture())).toThrow(/Compare/)
  expect(()=>apply({kind:'reflection',answer:'unchanged',price:0})).toThrow()
  for(const key of ['week-2026-12-08','week-2026-02-31','trade'])expect(workspaceSchema.safeParse({...w,points:[{key,earnedAt:timestamp}]}).success).toBe(false)
})
it('grants fixed first actions, keeps reflection independent and rejects duplicate keys',()=>{
  const w=apply({kind:'add',type:'expense',categoryId:'expense-0',amountPaise:1,date:today},fixture())
  const save:Command={kind:'reserve',amountPaise:100}
  const saved=apply(save,apply(save,w))
  expect(progress(saved).total).toBe(25)
  const check:Command={kind:'reflection',answer:'unchanged',price:100}
  const after=apply(check,apply(check,saved))
  expect(accounts(after)).toEqual(accounts(saved))
  expect(progress(after).total).toBe(35)
  expect(()=>workspaceSchema.parse({...after,points:after.points.concat(after.points)})).toThrow()
})
it('keeps once-only awards across failed writes, undo, stale repeats, old backup and reopen',()=>{
  let bytes:string|null=null,fail=true
  const repo=repository('normal',()=>({getItem:()=>bytes,setItem:(_,v)=>{if(fail)throw Error();bytes=v}}))
  const store=openWorkspace(repo,{clock:()=>new Date(timestamp),uuid:()=>'a'})
  const first=store.preview({kind:'add',type:'expense',categoryId:'expense-0',amountPaise:1,date:today},0)
  expect(()=>first.commit()).toThrow()
  expect(store.getState().event).toBeNull()
  fail=false
  first.commit()
  expect(()=>first.commit()).toThrow()
  store.preview({kind:'delete',id:'a'},1).commit(true)
  expect(progress(store.undoDelete().workspace).total).toBe(10)
  store.prepareRestore(backup(emptyWorkspace(),'normal',new Date(timestamp)),3).replace(true)
  expect(progress(openWorkspace(repo).getState().workspace).total).toBe(10)
})
