import { budgetStatus, weeklyInsights } from '../domain/ledger'
import type { Workspace, Goal } from '../domain/model'
import { formatMoney as money } from '../domain/money'
import { overview } from './overview'

const marks = [25,50,75,100] as const
export function recognize(workspace: Workspace, previous: Goal | null, now: string,goal=workspace.goal) {
  if (!goal || !previous || previous.id !== goal.id) return
  const newly = marks.filter(mark => !goal.milestonesEarned.includes(mark) &&
    previous.reservedPaise * 100 < previous.targetPaise * mark && goal.reservedPaise * 100 >= goal.targetPaise * mark)
  if (!newly.length) return
  goal.milestonesEarned = [...goal.milestonesEarned,...newly]
  workspace.achievementEvents = [...workspace.achievementEvents,...newly.map(mark=>({
    key:'goal:'+goal.id+':'+mark, kind:'milestone',periodKey:String(mark),earnedAt:now,
  }))]
}

export function budgetText(result: ReturnType<typeof budgetStatus>) {
  const left = money(Math.abs(result.remaining))
  switch(result.status) {
    case 'over': return left+' over limit'
    case 'at': return 'Limit reached'
    case 'near': return 'Approaching limit · '+left+' left'
    default: return left+' left'
  }
}

export function review(workspace: Workspace,today: string) {
  const { funds,status } = overview(workspace,today)
  const week = weeklyInsights(workspace.transactions,today)
  const names = new Map(workspace.categories.map(c=>[c.id,c.name]))
  const limits = workspace.budgets.map(b=>({...budgetStatus(workspace.transactions,b,today),
    name:names.get(b.categoryId)!, categoryId:b.categoryId}))
  const messages = new Map<string,{title:string, detail:string}>()
  function push(id:string,title:string,detail:string) { messages.set(id,{title,detail}) }
  if (funds.unfunded) push('balance',money(funds.unfunded)+' below zero','You paid out more than you received, including borrowing and lending.')
  if (funds.uncoveredPrincipal) push('debt',money(funds.uncoveredPrincipal)+' short for repayments','Your total money won’t cover what you owe.')
  if (funds.uncoveredEssentials) push('costs',money(funds.uncoveredEssentials)+' of upcoming costs left unpaid',
    'After savings and repayments, there isn’t enough for your upcoming costs.')
  if (status?.status==='overdue') push('late','Review your goal date','The target date has passed with '+money(status.gap)+' remaining.')
  for(const [i,g] of workspace.otherGoals.entries())if(g.deadline<today && g.reservedPaise<g.targetPaise)
    push('late:'+g.id,'Review goal '+(i+2)+' · '+(g.title||'Savings'), 'The target date has passed with '+money(g.targetPaise-g.reservedPaise)+' remaining.')
  for (const item of limits) {
    if (item.status!=='below') push(item.categoryId+':limit',item.name+' · '+budgetText(item),
      money(item.spent)+' spent of '+money(item.limit)+' in '+item.month+'. Alerts begin at 80%.')
  }
  for (const group of week.repeated) push(group.categoryId+':pattern',names.get(group.categoryId)+' · '+group.count+' purchases',
    'At least three expenses in the same category over the last seven days including today.')
  if(week.currentTotals.spent) push('learn','Spending limits don’t set money aside','A budget tracks spending. Use Add to savings to set money aside.')
  return {week,limits,names,messages:[...messages.values()]}
}
