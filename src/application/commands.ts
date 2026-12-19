import { earn, reviewAnswer } from '../domain/points'
import { award } from './personal'
import { recognize } from './review'
import { z } from 'zod'
import { ordinal } from '../domain/dates'
import { accounts,capacity,changes,distribute,goals,goalSymbol } from '../domain/accounts'
import { extend,extensionCommands } from './extensions'
import { date, wallet, budgetSchema, entryFields, goalFields, id, planSchema, positive, timestamp } from '../domain/model'
import type { Workspace } from '../domain/model'
import { FinancialError, subtract } from '../domain/money'
import { allocate } from '../domain/planning'
import { workspaceSchema } from '../domain/workspace'

export const commandSchema = z.discriminatedUnion('kind', [
  ...extensionCommands,
  z.strictObject({kind:z.literal('reflection'),price:positive,answer:z.literal('unchanged')}),
  z.strictObject({kind:z.literal('learn'),answer:z.enum(['limit','loss'])}),
  z.strictObject({kind:z.literal('weekly'),answer:z.enum(['same','higher','lower'])}),
  z.strictObject({kind:z.literal('onboard')}),
  z.strictObject({kind:z.literal('category'),id:id.optional(),type:z.enum(['income','expense']),name:z.string().trim().min(1).max(40)}),
  z.strictObject({kind:z.literal('archive'),id}),
  z.strictObject({kind:z.literal('wish'), label:z.string().trim().min(1).max(40),amountPaise:positive,reconsiderDate:date.optional()}),
  z.strictObject({kind:z.literal('closeWish'),id}),
  z.strictObject({kind:z.literal('lesson'),answer:z.literal('pressure')}),
  z.strictObject({ kind: z.literal('add'), wallet:wallet.optional(),name:z.string().trim().min(1).max(40).optional(), ...entryFields }),
  z.strictObject({ kind: z.literal('edit'), id, wallet:wallet.optional(),name:z.string().trim().min(1).max(40).optional(), ...entryFields }),
  z.strictObject({ kind: z.literal('delete'), id }),
  z.strictObject({kind:z.literal('complete'),id}),
  z.strictObject({ kind: z.literal('goal'), goalId:id.optional(), additional:z.boolean().optional(), ...goalFields }),
  z.strictObject({ kind: z.literal('deleteGoal'), goalId:id.optional() }),
  z.strictObject({ kind: z.literal('reserve'), goalId:id.optional(), amountPaise: positive }),
  z.strictObject({ kind: z.literal('release'), goalId:id.optional(), amountPaise: positive }),
  z.strictObject({ kind: z.literal('plan'), plan: planSchema.nullable() }),
  z.strictObject({ kind: z.literal('budget'), ...budgetSchema.shape }),
  z.strictObject({ kind: z.literal('removeBudget'), categoryId: id }),
])

export type Command = z.infer<typeof commandSchema>
type Context = { today: string, now: string, newId: string }

function changeEntry(workspace: Workspace, command: Extract<Command, { kind: 'add' | 'edit' | 'delete' }>,
  context: Context) {
  const rows = workspace.transactions
  const current = command.kind === 'add' ? undefined : rows.find(row => row.id === command.id)
  if (command.kind !== 'add' && !current) throw new FinancialError('reference', 'Reopen the transaction.')
  if (command.kind === 'delete') return rows.filter(row => row.id !== command.id)
  const { kind, ...fields } = command
  if (fields.date > context.today) throw new FinancialError('date', 'Choose today or an earlier date.')
  const category = workspace.categories.find(item => item.id === fields.categoryId)
  if (!category || category.type !== fields.type || (category.archived && current?.categoryId !== category.id)) {
    throw new FinancialError('reference', 'Choose an available category of the correct type.')
  }
  const entry = {
    ...fields, wallet:fields.wallet??current?.wallet, id: current?.id ?? context.newId,
    createdAt: current?.createdAt ?? context.now, updatedAt: context.now,
  }
  return kind === 'add' ? [...rows, entry] : rows.map(row => row.id === entry.id ? entry : row)
}

// This reducer only proposes a transition. The store binds confirmation to this exact command.
export function previewCommand(workspace: Workspace, input: Command, context: Context) {
  ordinal(context.today)
  timestamp.parse(context.now)
  const command = commandSchema.parse(input)
  const next = { ...workspace }
  const list=goals(workspace)
  const ref='goalId' in command?command.goalId:undefined
  const goal=ref?list.find(g=>g.id===ref):command.kind==='goal' && command.additional?null:workspace.goal
  const past=command.kind==='release' && ref ? workspace.completedGoals?.find(g=>g.id===ref) : undefined
  if(ref&&!goal&&!past)throw new FinancialError('reference','Goal no longer available.')
  function replace(value:Workspace['goal']){
    const updated=list.flatMap(g=>g===goal?(value?[value]:[]):[g])
    if(!goal && value)updated.push(value)
    next.goal=updated[0]??null
    next.otherGoals=updated.slice(1)
  }
  switch (command.kind) {
    case 'onboard':
      next.preferences={...workspace.preferences,onboardingCompleted:true}
      break
    case 'category': {
      const {id,type,name}=command
      if(workspace.categories.some(c=>c.id!==id && c.type===type && c.name.toLowerCase()===name.toLowerCase()))
        throw new FinancialError('reference','That name already exists for this type.')
      if(id && !workspace.categories.some(c=>c.id===id && c.type===type && c.origin==='custom' && !c.archived))
        throw new FinancialError('reference','Choose an active custom category.')
      next.categories=id?workspace.categories.map(c=>c.id===id?{...c,name}:c):
        [...workspace.categories,{id:context.newId,type,name,archived:false,origin:'custom'}]
      break
    }
    case 'archive':
      if(!workspace.categories.some(c=>c.id===command.id && c.origin==='custom' && !c.archived))
        throw new FinancialError('reference','Only active custom categories can be archived.')
      if(workspace.templates.some(t=>t.categoryId===command.id))
        throw new FinancialError('reference','Update its recurring schedule first.')
      if(workspace.budgets.some(b=>b.categoryId===command.id))
        throw new FinancialError('reference','Remove its monthly limit in Plan first.')
      next.categories=workspace.categories.map(c=>c.id===command.id?{...c,archived:true}:c)
      break
    case 'wish': {
      const {label,amountPaise,reconsiderDate}=command
      next.wishlist=[...workspace.wishlist,{id:context.newId,label,amountPaise,reconsiderDate,createdAt:context.now,state:'planned'}]
      break
    }
    case 'closeWish':
      if(!workspace.wishlist.some(w=>w.id===command.id && w.state==='planned')) throw new FinancialError('reference','Reopen your wishlist.')
      next.wishlist=workspace.wishlist.map(w=>w.id===command.id?{...w,state:'closed'}:w)
      break
    case 'reflection':
      earn(next,'reflection',context.now)
      break
    case 'learn':
      earn(next,command.answer==='limit'?'learn-budget':'learn-risk',context.now)
      break
    case 'weekly':
      reviewAnswer(next,context.today,command.answer,context.now)
      break
    case 'lesson':
      earn(next,'learn-scam',context.now)
      award(next,'learning',context.now)
      break
    case 'add':
    case 'edit':
    case 'delete':
      next.transactions = changeEntry(workspace, command, context)
      break
    case 'complete': {
      const reached=list.find(g=>g.id===command.id)
      if(!reached || reached.reservedPaise!==reached.targetPaise)
        throw new FinancialError('allocation','Choose a fully saved active goal.')
      const active=list.filter(g=>g!==reached)
      next.goal=active[0]??null
      next.otherGoals=active.slice(1)
      next.completedGoals=[...workspace.completedGoals??[],{
        ...reached,completedOn:context.today,savedAtCompletion:reached.reservedPaise,symbol:goalSymbol(reached.title)
      }]
      break
    }
    case 'goal':
      replace({
        id: goal?.id ?? context.newId, title: command.title, targetPaise: command.targetPaise,
        deadline: command.deadline, milestonesEarned: goal?.milestonesEarned ?? [],
        reservedPaise: goal?.reservedPaise ?? 0,
      })
      break
    case 'deleteGoal':
      if (!goal) throw new FinancialError('reference', 'No goal to delete.')
      replace(null)
      break
    case 'reserve':
    case 'release':
      if(past && command.kind==='release'){
        const changed=allocate(past,past.reservedPaise,'release',command.amountPaise)
        next.completedGoals=workspace.completedGoals!.map(g=>g===past?{...g,reservedPaise:changed.reservedPaise}:g)
        break
      }
      if (!goal) throw new FinancialError('reference', 'Set a goal first.')
      replace(allocate(goal,goal.reservedPaise+capacity(workspace,goal),command.kind,command.amountPaise))
      break
    case 'plan':
      next.plan = command.plan
      break
    case 'budget':
    case 'removeBudget': {
      next.budgets = workspace.budgets.filter(item => item.categoryId !== command.categoryId)
      if (command.kind === 'budget') {
        const category = workspace.categories.find(item => item.id === command.categoryId)
        if (category?.archived) throw new FinancialError('reference', 'Choose an active expense category.')
        next.budgets.push({ categoryId: command.categoryId, monthlyLimitPaise: command.monthlyLimitPaise })
      } else if (next.budgets.length === workspace.budgets.length) {
        throw new FinancialError('reference', 'No matching budget.')
      }
      break
    }
    default: extend(next,command,context)
  }
  const {balance,available}=accounts(next)
  const adjusted=distribute(next,available)
  const activeCount=goals(next).length
  const active=adjusted.slice(0,activeCount)
  next.goal=active[0]??null
  next.otherGoals=active.slice(1)
  if(next.completedGoals)next.completedGoals=next.completedGoals.map((g,i)=>({
    ...g,reservedPaise:adjusted[activeCount+i]!.reservedPaise
  }))
  if(['reserve','goal','shift'].includes(command.kind)){
    for(const g of active)recognize(next,list.find(old=>old.id===g.id)??null,context.now,g)
  }
  if(command.kind==='add'||command.kind==='post'){award(next,'first',context.now);earn(next,'first',context.now)}
  if(command.kind==='reserve'){award(next,'saving',context.now);earn(next,'saving',context.now)}
  if(command.kind==='plan' && command.plan)award(next,'planning',context.now)
  const releases=command.kind==='shift'?[]:changes(workspace,adjusted)
  const release=Math.max(0,subtract(accounts(workspace).reserved,accounts(next).reserved))
  const needsConfirmation = ['complete','removeDebt','removeTemplate','post','transfer','repay','debt','shift'].includes(command.kind) || command.kind==='archive' || release > 0 || command.kind === 'delete' || command.kind === 'deleteGoal' ||
    command.kind === 'removeBudget' || (command.kind === 'plan' && !command.plan)
  return { proposed: workspaceSchema.parse(next), needsConfirmation, release, releases, balance }
}
