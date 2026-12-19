import { expect, it } from 'vitest'
import { type Command, previewCommand } from '../application/commands'
import { backup, readBackup } from '../application/transfer'
import { accounts } from '../domain/accounts'
import { forecast } from '../domain/forecast'
import { monthlyGrowth, inflation } from '../domain/growth'
import { formatMoney } from '../domain/money'
import { planSummary } from '../domain/planning'
import { purchasePreview } from '../domain/simulations'
import { emptyWorkspace } from '../domain/workspace'

const date = '2026-12-13'
const now = date + 'T06:30:00.000Z'

it('reconciles odd-paise activity, completed savings, a purchase and a seven-day estimate', () => {
  let workspace = emptyWorkspace()
  function apply(command: Command, newId = 'unused') {
    const change = previewCommand(workspace, command, { today: date, now, newId })
    workspace = change.proposed
    return change
  }

  apply({ kind: 'add', date, type: 'income', categoryId: 'income-0', amountPaise: 100000 }, 'allowance')
  const expense = { date, type: 'expense', categoryId: 'expense-0', amountPaise: 27525 } as const
  apply({ kind: 'add', ...expense }, 'lunch')
  apply({ kind: 'transfer', from: 'general', to: 'cash', amountPaise: 12500 }, 'move')
  apply({ kind: 'debt', direction: 'borrow', date, wallet: 'cash', label: 'Class trip', amountPaise: 5500 }, 'loan')
  apply({ kind: 'repay', id: 'loan', date, wallet: 'cash', amountPaise: 1305 }, 'repayment')
  apply({ kind: 'goal', title: 'Books', targetPaise: 31000, deadline: '2026-12-20' }, 'books')
  apply({ kind: 'reserve', amountPaise: 31000 })
  apply({ kind: 'goal', title: 'Bike', targetPaise: 35000, deadline: '2026-12-20', additional: true }, 'bike')
  apply({ kind: 'reserve', goalId: 'bike', amountPaise: 9500 })
  apply({ kind: 'plan', plan: { mode: 'irregular', horizon: { manualDays: 7 }, remainingEssentialPaise: 16225 } })
  apply({ kind: 'budget', categoryId: 'expense-0', monthlyLimitPaise: 33000 })
  const before = accounts(workspace)
  expect(before).toMatchObject({
    income: 100000, spent: 27525, balance: 76670, owed: 4195, reserved: 40500,
    balances: { general: 59975, cash: 16695, digital: 0 },
  })
  expect(apply({ kind: 'complete', id: 'books' }).needsConfirmation).toBe(true)
  expect(accounts(workspace)).toEqual(before)
  expect(workspace.goal?.id).toBe('bike')
  expect(planSummary(76670, 40500, workspace.plan, date, 4195)).toMatchObject({ flexible: 15750, daily: 2250 })

  apply({ kind: 'template', type: 'expense', start: '2026-12-15', cadence: 'weekly', wallet: 'general', categoryId: 'expense-1', amountPaise: 4000 }, 'bus')
  const saved = JSON.stringify(workspace)
  const decision = purchasePreview(workspace, 41275, date, 'expense-0')
  expect(decision).toMatchObject({
    release: 9300, extraUncovered: 16225,
    after: { balance: 35395, flexible: 0, reserved: 31200 },
    budget: { after: { spent: 68800, remaining: -35800, status: 'over' } },
    releases: [{ id: 'books', remaining: 21700, release: 9300 }],
  })
  expect(forecast(workspace, date, 7, '90.25', '2026-12-16')).toMatchObject({
    last: { cash: 81695, free: 20775 },
    targets: [{ id: 'bike', projected: 30275, gap: 4725 }],
    projected: 61275,
  })
  expect(JSON.stringify(workspace)).toBe(saved)
  const archive = backup(workspace, 'normal', new Date(now))
  expect(readBackup(archive, 'normal', date).workspace).toEqual(workspace)
  expect(() => readBackup(archive, 'demo', date)).toThrow(/different workspace/)
  apply({ kind: 'edit', id: 'lunch', ...expense, amountPaise: 26000 })
  expect(accounts(workspace).balance).toBe(78195)
  expect(apply({ kind: 'delete', id: 'lunch' }).needsConfirmation).toBe(true)
  expect(accounts(workspace).balance).toBe(104195)
  expect(workspace.completedGoals?.[0]).toMatchObject({ title: 'Books', savedAtCompletion: 31000, reservedPaise: 31000 })
})

it('matches published compounding and inflation fixtures at display precision', () => {
  const growth = monthlyGrowth(50000, .08, 120)
  expect(growth.contributions).toBe(6000000)
  expect(formatMoney(Math.round(growth.value))).toBe('₹91,473.02')
  const prices = inflation(100000, .05, 10)
  expect(formatMoney(Math.round(prices.futurePrice))).toBe('₹1,628.89')
  expect(formatMoney(Math.round(prices.purchasingPower))).toBe('₹613.91')
})
