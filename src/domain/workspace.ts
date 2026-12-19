import { accounts, protectedGoals } from './accounts'
import { legacyShape } from './model'
import { workspaceShape } from './model'
import type { Category, Workspace } from './model'
import { FinancialError, subtract } from './money'

export const workspaceSchema = workspaceShape.superRefine((workspace, context) => {
  const { categories, transactions, budgets, goal, wishlist, preferences, achievementEvents } = workspace
  function issue(message: string) {
    context.addIssue({ code: 'custom', message })
  }
  function unique(values: string[], field: string) {
    if (new Set(values).size !== values.length) issue('Duplicate ' + field)
  }
  unique([...transactions, ...categories, ...wishlist, ...protectedGoals(workspace),...workspace.templates,...workspace.transfers,...workspace.debts,...workspace.debts.flatMap(d=>d.payments)].map(item => item.id), 'id')
  unique(categories.map(category => category.type + ':' + category.name.toLowerCase()), 'category name')
  unique(budgets.map(item => item.categoryId), 'budget')
  unique(achievementEvents.map(item => item.key), 'event key')
  unique(preferences.dismissedInsightKeys, 'dismissed insight')

  const types = new Map(categories.map(item => [item.id, item.type]))
  for (const row of transactions) {
    if (types.get(row.categoryId) !== row.type) issue('Missing or mismatched transaction category.')
    if (row.updatedAt < row.createdAt) issue('Update precedes creation.')
  }
  for (const budget of budgets) {
    if (types.get(budget.categoryId) !== 'expense') issue('Budgets require expense categories.')
  }
  if(!goal && workspace.otherGoals.length)issue('Missing primary goal.')
  unique(workspace.points.map(p=>p.key),'point event')
  for(const t of workspace.transfers)if(t.from===t.to)issue('Identical wallets.')
  for(const t of workspace.templates){
    unique(t.posted,'posted date')
    if(types.get(t.categoryId)!==t.type || categories.find(c=>c.id===t.categoryId)?.archived ||
      (t.end && t.end<t.start))issue('Invalid template.')
  }
  for(const d of workspace.debts)if((d.due && d.due<d.date)||d.payments.some(p=>p.date<d.date))issue('Invalid debt dates.')
  try {
    const {balance,reserved,available,owed}=accounts(workspace)
    if(reserved>available)issue('Unfunded reservation.')
    subtract(subtract(subtract(balance,owed),reserved),workspace.plan?.remainingEssentialPaise ?? 0)
    subtract(subtract(balance, reserved), workspace.plan?.remainingEssentialPaise ?? 0)
  } catch (error) {
    if (!(error instanceof FinancialError)) throw error
    issue(error.message)
  }
})

export function migrate(data:unknown):Workspace {
  if(data && typeof data==='object' && 'schemaVersion' in data && data.schemaVersion===1){
    const old=legacyShape.parse(data)
    const points=old.achievementEvents.flatMap(a=>['first','saving','learning'].includes(a.kind) && a.key==='badge:'+a.kind ?
      [{key:a.kind==='learning'?'learn-scam':a.kind,earnedAt:a.earnedAt}]:[])
    return workspaceSchema.parse({...old,schemaVersion:2,otherGoals:[],debts:[],templates:[],transfers:[],points})
  }
  return workspaceSchema.parse(data)
}

export function emptyWorkspace(): Workspace {
  const categories: Category[] = []
  const defaults = {
    income: ['Pocket money', 'Gifts', 'Rewards', 'Other'],
    expense: ['Food & snacks', 'Travel', 'Books & school supplies', 'Entertainment/gaming', 'Shopping', 'Other'],
  }
  for (const type of ['income', 'expense'] as const) {
    defaults[type].forEach((name, index) => {
      categories.push({ id: type + '-' + index, type, name, origin: 'default', archived: false })
    })
  }
  return {
    schemaVersion: 2, otherGoals:[], debts:[], templates:[], transfers:[], points:[], revision: 0, transactions: [], categories, goal: null, plan: null,
    budgets: [], wishlist: [], preferences: { onboardingCompleted: false, dismissedInsightKeys: [] },
    achievementEvents: [],
  }
}
