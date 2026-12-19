import {expect,it} from 'vitest'
import {fixture,timestamp,today} from './fixture'
import {repository} from '../storage/repository'
import {openWorkspace} from '../store/workspace'
import {migrate,emptyWorkspace} from '../domain/workspace'
import {readBackup} from '../application/transfer'
import {accounts} from '../domain/accounts'
const legacy=(w=fixture() as ReturnType<typeof emptyWorkspace>)=>{
  const {revision,transactions,categories,goal,plan,budgets,wishlist,preferences,achievementEvents}=w
  return {schemaVersion:1,revision,transactions,categories,goal,plan,budgets,wishlist,preferences,achievementEvents}
}
it('opens M6 data without a write and upgrades once after a successful commit',()=>{
  const old=legacy()
  old.budgets.push({categoryId:'expense-1',monthlyLimitPaise:10000})
  old.preferences.onboardingCompleted=true
  old.wishlist.push({id:'wish',label:'Pen',amountPaise:1500,state:'planned',createdAt:timestamp})
  old.achievementEvents.push({key:'badge:first',kind:'first',earnedAt:timestamp})
  let bytes=JSON.stringify(old),fail=true
  const repo=repository('normal',()=>({getItem:()=>bytes,setItem:(_,value)=>{if(fail)throw Error();bytes=value}}))
  const store=openWorkspace(repo)
  const w=store.getState().workspace
  expect(legacy(w)).toEqual(old)
  expect(accounts(w)).toMatchObject({balance:90000,reserved:40000,balances:{general:90000,cash:0,digital:0}})
  const change=store.preview({kind:'onboard'},0)
  expect(()=>change.commit()).toThrow()
  expect(bytes).toBe(JSON.stringify(old))
  fail=false
  change.commit()
  const reopened=openWorkspace(repo).getState().workspace
  expect(reopened.schemaVersion).toBe(2)
  expect(reopened.revision).toBe(1)
  expect(migrate(reopened)).toEqual(reopened)
  expect(legacy(reopened)).toEqual({...old,revision:1})
})
it('validates v1 backups, mode and incomplete legacy snapshots',()=>{
  const wrap=(workspace:unknown)=>JSON.stringify({version:1,format:'moneywise-backup',exportedAt:timestamp,mode:'demo',workspace})
  expect(migrate(legacy(emptyWorkspace()))).toEqual(emptyWorkspace())
  const old=legacy()
  expect(readBackup(wrap(old),'demo',today).summary.balance).toBe(90000)
  expect(()=>readBackup(wrap(old),'normal',today)).toThrow()
  for(const data of [{...old,transactions:undefined},{...old,categories:[]},{...old,otherGoals:[]},fixture()]){
    expect(()=>readBackup(wrap(data),'demo',today)).toThrow()
  }
})
