import { it,expect } from 'vitest'
import { csv,backup,readBackup,maxBytes } from '../application/transfer'
import { fixture,today,timestamp } from './fixture'
import { openWorkspace } from '../store/workspace'
import { repository } from '../storage/repository'

it('quotes all text, prevents formula cells and respects report dates',()=>{
  const w=fixture()
  w.transactions[0]!.note=' =SUM(1,2)"\nline'
  w.categories[0]!.name='＠test'
  const text=csv(w,'normal',today,today)
  expect(text).toContain(`"'${w.categories[0]!.name}"`)
  expect(text).toContain(`"' =SUM(1,2)""\nline"`)
  expect(text).toContain('"1500.00"')
  expect(csv(w,'normal','2026-12-14','')).not.toContain('1500')
  expect(()=>csv(w,'normal',today,'2026-01-01')).toThrow()
})
it('rejects corrupt, future, invalid, oversized, unsupported and cross-mode files',()=>{
  const good=backup(fixture(),'demo',new Date(timestamp))
  expect(readBackup(good,'demo',today).summary.balance).toBe(90000)
  const altered=JSON.parse(good)
  altered.workspace.achievementEvents=[{key:'goal:'+altered.workspace.goal.id+':25',periodKey:'25',kind:'milestone',earnedAt:timestamp}]
  expect(()=>readBackup(JSON.stringify(altered),'demo',today)).toThrow(/milestone history/)
  expect(()=>readBackup(good,'normal',today)).toThrow()
  expect(()=>readBackup(good,'demo','2026-12-12')).toThrow()
  for(const data of ['{',' '.repeat(maxBytes+1),good.replace('"version":2','"version":3'),
    good.replace('"expense-0"','"absent"'),good.replace('150000','9007199254740992')]){
    expect(()=>readBackup(data,'demo',today)).toThrow()
  }
})
it('binds replacement to revision, validates before a single write and preserves the last good snapshot',()=>{
  let raw:string|null=null
  let fail=false
  const store=openWorkspace(repository('normal',()=>({getItem:()=>raw,setItem:(_,text)=>{
    if(fail)throw new Error('full')
    raw=text
  }})),{clock:()=>new Date(timestamp),uuid:()=>'event'})
  const file=backup(fixture(),'normal',new Date(timestamp))
  const action=store.prepareRestore(file,0)
  expect(()=>action.replace(false)).toThrow()
  const first=store.getState()
  fail=true
  expect(()=>action.replace(true)).toThrow()
  expect(raw).toBeNull()
  expect(store.getState()).toBe(first)
  fail=false
  expect(action.replace(true).workspace.revision).toBe(1)
  expect(()=>action.replace(true)).toThrow()
  expect(store.getState().workspace.transactions).toHaveLength(5)
})
