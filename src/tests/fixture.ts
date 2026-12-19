import { emptyWorkspace } from '../domain/workspace'
import type { Transaction, Goal, Plan, Workspace } from '../domain/model'

export const today = '2026-12-13'
export const timestamp = '2026-12-13T04:00:00.000Z'

export function row(id: string, amountPaise: number, categoryId = 'expense-0', date = today): Transaction {
  return {
    id, amountPaise, categoryId, date, type: categoryId.startsWith('income') ? 'income' : 'expense',
    createdAt: timestamp, updatedAt: timestamp,
  }
}

export function fixture(): Workspace & { goal: Goal, plan: Plan } {
  return {
    ...emptyWorkspace(),
    transactions: [
      row('allowance', 150000, 'income-0'), row('snacks', 27000),
      row('travel', 15000, 'expense-1'), row('entertainment', 12000, 'expense-3'),
      row('books', 6000, 'expense-2'),
    ],
    goal: {
      id: 'headphones', targetPaise: 200000, deadline: '2027-01-02', reservedPaise: 40000,
      milestonesEarned: [],
    },
    plan: { mode: 'weekly', horizon: { manualDays: 7 }, remainingEssentialPaise: 15000 },
  }
}
