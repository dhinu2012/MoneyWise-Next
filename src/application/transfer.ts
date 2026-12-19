import { z } from 'zod'
import { accounts,protectedGoals,principalRows } from '../domain/accounts'
import { history } from '../domain/ledger'
import { timestamp,legacyShape } from '../domain/model'
import type { Workspace } from '../domain/model'
import { emptyWorkspace,workspaceSchema,migrate } from '../domain/workspace'
import type { Mode } from '../storage/repository'
import { ordinal } from '../domain/dates'

export const maxBytes=2*1024*1024
const schema=z.strictObject({format:z.literal('moneywise-backup'),version:z.literal(2),
  mode:z.enum(['demo','normal']),exportedAt:timestamp,workspace:workspaceSchema})
export function backup(workspace:Workspace,mode:Mode,now:Date){
  const raw=JSON.stringify(schema.parse({format:'moneywise-backup',version:2,mode,exportedAt:now.toISOString(),workspace}))
  if(new TextEncoder().encode(raw).length>maxBytes)throw new Error('Backup exceeds the 2 MiB restore limit.')
  return raw
}
export function readBackup(raw:string,mode:Mode,today:string){
  ordinal(today)
  if(new TextEncoder().encode(raw).length>maxBytes)throw new Error('Backup exceeds 2 MiB.')
  let decoded:unknown
  try { decoded=JSON.parse(raw) } catch {throw new Error('Invalid JSON file.')}
  const parsed=z.discriminatedUnion('version',[schema,schema.extend({version:z.literal(1),workspace:legacyShape})]).safeParse(decoded)
  if(!parsed.success)throw new Error('Invalid or unsupported backup. Check its version, amounts and references.')
  if(parsed.data.mode!==mode)throw new Error('This backup belongs to a different workspace.')
  const w=migrate(parsed.data.workspace)
  if(w.completedGoals?.some(g=>g.completedOn>today))throw new Error("Completion date is in the future.")
  if([...w.transactions,...w.debts,...w.debts.flatMap(d=>d.payments),...w.transfers].some(t=>t.date>today))throw new Error('This backup contains future transactions.')
  const defaults=emptyWorkspace().categories
  if(!defaults.every(d=>w.categories.some(c=>c.id===d.id && c.origin==='default' && c.type===d.type && c.name===d.name && !c.archived))
    || w.categories.some(c=>c.origin==='default' && !defaults.some(d=>d.id===c.id))
    || w.budgets.some(b=>w.categories.some(c=>c.id===b.categoryId && c.archived)))
    throw new Error('Invalid category setup in backup.')
  if(w.achievementEvents.some(e=>e.kind==='milestone' ? !['25','50','75','100'].includes(e.periodKey??'') ||
      !e.key.startsWith('goal:') || !e.key.endsWith(':'+e.periodKey) || !e.key.slice(5,-(e.periodKey!.length+1)) :
    e.periodKey!==undefined ||
    !['learning','first','planning','saving'].includes(e.kind) || e.key!=='badge:'+e.kind))
    throw new Error('Invalid achievement data.')
  for(const current of protectedGoals(w))if( [25,50,75,100].some(mark=>current.milestonesEarned.some(m=>m===mark)!==
    w.achievementEvents.some(e=>e.key==='goal:'+current.id+':'+mark)))
    throw new Error('Inconsistent goal milestone history.')
  return {workspace:w,exportedAt:parsed.data.exportedAt,summary:accounts(w)}
}

function cell(value:string){
  const safe=/^[\s\p{Cc}\p{Cf}]*[=+@＝＋＠－\-\r\n\t]/u.test(value)?"'"+value:value
  return '"'+safe.replaceAll('"','""')+'"'
}
export function csv(w:Workspace,mode:Mode,from:string,to:string) {
  const rows=history(w.transactions,w.categories,{...(from&&{from}),...(to&&{to})})
  const names=new Map(w.categories.map(c=>[c.id,c.name]))
  const amount=(n:number)=>BigInt(n)/100n+'.'+String(n%100).padStart(2,'0')
  const data=[
    ...rows.map(r=>[mode,r.date,r.type,names.get(r.categoryId)!,amount(r.amountPaise),r.type==='expense'?r.classification??'unclassified':'',r.note??'',r.wallet??'general','',r.id,r.name??'']),
    ...principalRows(w).map(p=>[mode,p.date,p.type,'Principal',amount(p.amountPaise),'',p.label,p.wallet,'',p.id,'']),
    ...w.transfers.map(t=>[mode,t.date,'Transfer','Internal',amount(t.amountPaise),'','',t.from,t.to,t.id,'']),
  ].filter(r=>(!from||r[1]!>=from)&&(!to||r[1]!<=to)).sort((a,b)=>b[1]!.localeCompare(a[1]!))
  return '\uFEFFWorkspace,Date,Type,Category,Amount (INR),Expense label,Note,Wallet,Destination wallet,Record ID,Name\r\n'+
    data.map(r=>r.map(cell).join(',')).join('\r\n')+'\r\n'
}
