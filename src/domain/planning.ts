import { daysBetween, occurrences, plusDays } from './dates'
import { add, amount, divide, FinancialError, integer, multiply, percent, subtract } from './money'
import type { Goal, Plan } from './model'

export function goalStatus(goal: Goal | null, today: string) {
  if (!goal) return null
  const days = daysBetween(today, goal.deadline)
  const gap = subtract(amount(goal.targetPaise), amount(goal.reservedPaise, true))
  if (gap < 0) throw new FinancialError('allocation', 'Savings exceed the goal.')
  let status: 'achieved' | 'active' | 'today' | 'overdue' = 'active'
  if (gap === 0) status = 'achieved'
  else if (days === 0) status = 'today'
  else if (days < 0) status = 'overdue'
  return {
    status, deadline: goal.deadline, days, gap, reserved: goal.reservedPaise,
    progress: percent(goal.reservedPaise, goal.targetPaise),
    daily: status === 'active' ? divide(gap, days, 'up') : null,
    dueToday: status === 'today' ? gap : null,
  }
}

export function eligibleReserve(balance: number, target: number) {
  return Math.min(amount(target), Math.max(0, integer(balance)))
}

export function allocate(goal: Goal, balance: number, action: 'reserve' | 'release', value: number) {
  const delta = amount(value)
  const reservedPaise = add(goal.reservedPaise, action === 'reserve' ? delta : -delta)
  if (reservedPaise < 0 || reservedPaise > eligibleReserve(balance, goal.targetPaise)) {
    throw new FinancialError('allocation', 'Check the available balance, reserve and goal target.')
  }
  return { ...goal, reservedPaise }
}

function horizon(plan: Plan | null, today: string) {
  if (!plan) return { status: 'missing', days: null, end: null }
  const period = plan.horizon
  if ('manualDays' in period) {
    const days = integer(period.manualDays)
    if (days < 1 || days > 366) throw new FinancialError('date', 'Choose 1–366 days.')
    return { status: 'ready', days, end: plusDays(today, days - 1) }
  }
  const days = daysBetween(today, period.nextRefillDate)
  if (days <= 0 || plan.mode === 'irregular') return { status: 'review', days: null, end: null }
  return { status: 'ready', days, end: plusDays(period.nextRefillDate, -1) }
}

export function planSummary(balance: number, reserved: number, plan: Plan | null, today: string, owed=0) {
  if (integer(reserved)<0 || reserved > Math.max(0, subtract(balance,owed))) {
    throw new FinancialError('allocation', 'Reserved savings exceed available funds.')
  }
  const essentials = amount(plan?.remainingEssentialPaise ?? 0, true)
  const unreserved = subtract(subtract(balance,owed), reserved)
  const net = subtract(unreserved, essentials)
  const flexible = Math.max(0, net)
  const period = horizon(plan, today)
  return {
    balance, reserved, essentials, flexible, period, owed,
    shortfall: Math.max(0, -net),
    unfunded: Math.max(0, -balance),
    uncoveredPrincipal: Math.max(0,subtract(owed,Math.max(0,balance))),
    uncoveredEssentials: Math.max(0, essentials - Math.max(0, unreserved)),
    daily: period.days ? divide(flexible, period.days, 'down') : null,
  }
}

export function feasibility(goal: Goal | null, assumption: Plan['netSavingAssumption'], today: string) {
  const status = goalStatus(goal, today)
  if (!status || status.status !== 'active' || !assumption) return null
  const count = assumption.kind === 'total' ? 1 :
    occurrences(assumption.firstDate, assumption.cadence, today, status.deadline)
  const available = multiply(amount(assumption.amountPaise, true), count)
  return { count, available, gap: status.gap, shortfall: Math.max(0, subtract(status.gap, available)) }
}
