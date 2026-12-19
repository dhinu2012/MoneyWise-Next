import { FinancialError } from '../domain/money'
import type { Plan } from '../domain/model'

export function manualPlan(current: Plan | null, days: string, remainingEssentialPaise: number): Plan {
  if (!/^\d{1,3}$/.test(days) || Number(days) < 1 || Number(days) > 366) {
    throw new FinancialError('date', 'Choose a whole number of days from 1 to 366.')
  }
  return {
    mode: 'irregular', ...current, horizon: { manualDays: Number(days) }, remainingEssentialPaise,
  }
}
import { validDate } from '../domain/dates'
import { parseMoney, subtract } from '../domain/money'
import { feasibility, goalStatus } from '../domain/planning'
import type { Goal } from '../domain/model'
import { amountInput } from './overview'

export function assumptions(plan: Plan | null) {
  const net = plan?.netSavingAssumption
  return {
    mode: plan?.mode ?? 'irregular',
    next: plan && 'nextRefillDate' in plan.horizon ? plan.horizon.nextRefillDate : '',
    expected: plan?.expectedAllowancePaise == null ? '' : amountInput(plan.expectedAllowancePaise),
    cadence: net?.kind === 'recurring' ? net.cadence : 'total' as const,
    net: net ? amountInput(net.amountPaise) : '',
    first: net?.kind === 'recurring' ? net.firstDate : '',
  }
}
export type DraftPlan = ReturnType<typeof assumptions>

export function buildPlan(fields: DraftPlan, days: string, costs: number, today: string): Plan {
  const { mode, next, expected, net, cadence, first } = fields
  if (next && (!validDate(next) || next <= today || mode === 'irregular')) {
    throw new FinancialError('date','Choose a future refill or clear it and enter days.')
  }
  const result: Plan = { mode, remainingEssentialPaise: costs, horizon: next ? { nextRefillDate: next }
    : manualPlan(null, days, costs).horizon }
  if (expected) result.expectedAllowancePaise = parseMoney(expected, true)
  if (net) {
    const amountPaise = parseMoney(net, true)
    if (cadence !== 'total' && !validDate(first)) throw new FinancialError('date','Select the first net saving date.')
    result.netSavingAssumption = cadence === 'total' ? { kind: 'total', amountPaise }
      : { kind: 'recurring', amountPaise, cadence, firstDate: first }
  }
  return result
}

export function outlook(goal: Goal | null, plan: Plan | null, today: string) {
  const current = goalStatus(goal,today)
  const estimate = feasibility(goal,plan?.netSavingAssumption,today)
  if (!current || !estimate) return null
  return { ...estimate, projected: estimate.available, gap: current.gap, surplus: Math.max(0,subtract(estimate.available,current.gap)),
    coveredTarget: subtract(goal!.targetPaise,estimate.shortfall) }
}
