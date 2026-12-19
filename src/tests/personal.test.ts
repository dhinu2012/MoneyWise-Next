import {expect,it} from 'vitest'
import {calendar,suggestions} from '../application/personal'
import {previewCommand} from '../application/commands'
import {fixture,row,today,timestamp} from './fixture'

it('handles leap dates, empty days and distinct frequent choices',()=>{
  const w=fixture()
  w.transactions.push(row('zz',1000,'expense-1'),row('a',500,'expense-0','2024-02-29'),row('b',500,'expense-0','2024-02-29'))
  const feb=calendar(w.transactions,'2024-02-01')
  expect(feb).toHaveLength(29)
  expect(feb[0]?.spent).toBe(0)
  expect(feb[28]?.spent).toBe(1000)
  expect(suggestions(w,'expense').map(s=>s.count)).toEqual([1,2])
})
it('keeps IDs stable and refuses duplicates, default archive and false lesson evidence',()=>{
  const ctx={today,now:timestamp,newId:'custom'}
  const w=previewCommand(fixture(),{kind:'category',type:'expense',name:'Sports'},ctx).proposed
  expect(()=>previewCommand(w,{kind:'category',type:'expense',name:' SPORTS '},ctx)).toThrow()
  expect(()=>previewCommand(w,{kind:'archive',id:'expense-1'},ctx)).toThrow()
  const next=previewCommand(w,{kind:'category',type:'expense',id:'custom',name:'Fitness'},ctx).proposed
  expect(next.categories.at(-1)).toMatchObject({name:'Fitness',id:'custom'})
  expect(()=>previewCommand(w,{kind:'lesson',answer:'wrong'} as never,ctx)).toThrow()
})
