import { localToday, plusDays } from '../domain/dates'
import { emptyWorkspace } from '../domain/workspace'
import type { Workspace } from '../domain/model'

// A fictional starting point for explicit demo entry. All summaries are derived by the engine.
export function demoWorkspace(now: Date): Workspace {
  const today = localToday(now)
  const timestamp = now.toISOString()
  const purchases = [
    { categoryId: 'expense-0', amountPaise: 27000 },
    { categoryId: 'expense-1', amountPaise: 15000 },
    { categoryId: 'expense-3', amountPaise: 12000 },
    { categoryId: 'expense-2', amountPaise: 6000 },
  ]
  return {
    ...emptyWorkspace(),
    transactions: [
      {
        id: 'demo-income', type: 'income', categoryId: 'income-0', amountPaise: 150000,
        date: plusDays(today, -6), createdAt: timestamp, updatedAt: timestamp,
      },
      ...purchases.map((purchase, index) => ({
        ...purchase, id: 'demo-expense-' + index, type: 'expense' as const,
        date: plusDays(today, -index), createdAt: timestamp, updatedAt: timestamp,
      })),
    ],
    goal: {
      id: 'demo-goal', title: 'Headphones', targetPaise: 200000, deadline: plusDays(today, 20),
      reservedPaise: 40000, milestonesEarned: [],
    },
    plan: { mode: 'weekly', horizon: { manualDays: 7 }, remainingEssentialPaise: 15000, expectedAllowancePaise: 150000,
      netSavingAssumption: { kind: 'total', amountPaise: 100000 } },
  }
}
