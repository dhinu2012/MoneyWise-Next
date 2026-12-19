import { growthLimit } from './growth'
import { accounts,distribute,changes } from './accounts'
import { budgetStatus } from './ledger'
import type { Goal, Workspace } from './model'
import { add, amount, FinancialError, integer, multiply, subtract } from './money'
import { goalStatus, planSummary } from './planning'

export function purchasePreview(workspace: Workspace, price: number, today: string, categoryId?: string) {
  const { transactions, goal, plan, budgets, categories } = workspace
  if (categoryId !== undefined && !categories.some(category =>
    category.id === categoryId && category.type === 'expense' && !category.archived)) {
    throw new FinancialError('reference', 'Choose an active expense category.')
  }
  const { balance,reserved,owed } = accounts(workspace)
  const before = planSummary(balance,reserved,plan,today,owed)
  const remaining = subtract(balance, amount(price, true))
  const allocations=distribute(workspace,subtract(remaining,owed))
  const retained=allocations.reduce((n,g)=>add(n,g.reservedPaise),0)
  const after=planSummary(remaining,retained,plan,today,owed)
  const originalGoal = goalStatus(goal, today)
  const available = Math.min(price, before.flexible)
  const extra = Math.min(available, originalGoal?.gap ?? 0)
  const budget = budgets.find(item => item.categoryId === categoryId)
  return {
    before, after, originalGoal,
    allocations,releases:changes(workspace,allocations),
    goal: goalStatus(goal ? allocations[0]??null : null,today),
    release: subtract(reserved, retained),
    extraUncovered: subtract(after.uncoveredEssentials, before.uncoveredEssentials),
    budget: budget ? {
      before: budgetStatus(transactions, budget, today),
      after: budgetStatus(transactions, budget, today, price),
    } : null,
    alternative: {
      extra, goal: goal && goalStatus({ ...goal, reservedPaise: add(goal.reservedPaise, extra) }, today),
      growthPrincipal: Math.min(available, growthLimit),
    },
  }
}

export function whatIf(goal: Goal | null, today: string, mode: 'daily' | 'total', value: number, days: number) {
  const current = goalStatus(goal, today)
  if (!goal || !current || current.status !== 'active') return { status: current?.status ?? 'missing' }
  if (integer(days) <= 0) throw new FinancialError('date', 'Choose a positive number of days.')
  const horizon = Math.min(days, current.days)
  const extra = multiply(amount(value, true), mode === 'daily' ? horizon : 1)
  const reservedPaise = add(goal.reservedPaise, Math.min(extra, current.gap))
  const projected = goalStatus({ ...goal, reservedPaise }, today)!
  return {
    status: 'projected', horizon, extra,
    result: { reserved: reservedPaise, progress: projected.progress, gap: projected.gap },
  }
}
