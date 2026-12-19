import { daysBetween, ordinal, weeks } from './dates'
import type { Category, Transaction, Budget } from './model'
import { add, amount, FinancialError, percent, subtract } from './money'

type History = readonly Transaction[]

export function totals(rows: History) {
  let income = 0
  let spent = 0
  for (const row of rows) {
    const value = amount(row.amountPaise)
    if (row.type === 'income') income = add(income, value)
    else spent = add(spent, value)
  }
  return { income, spent, balance: subtract(income, spent) }
}

type Filters = {
  from?: string
  to?: string
  type?: Transaction['type']
  categoryId?: string
  search?: string
}

function descending(a: string, b: string) {
  if (a === b) return 0
  return a > b ? -1 : 1
}

export function history(rows: History, categories: readonly Category[], filters: Filters = {}) {
  const { from, to, type, categoryId, search } = filters
  if (daysBetween(from ?? '0001-01-01', to ?? '9999-12-31') < 0) {
    throw new FinancialError('date', 'Start date must precede or equal the end date.')
  }
  const query = search?.trim().toLowerCase()
  const names = new Map(categories.map(category => [category.id, category.name.toLowerCase()]))
  return rows.filter(row =>
    (!from || row.date >= from) && (!to || row.date <= to) &&
    (!type || type === row.type) && (!categoryId || categoryId === row.categoryId) &&
    (!query || row.name?.toLowerCase().includes(query) || row.note?.toLowerCase().includes(query) || names.get(row.categoryId)?.includes(query)),
  ).sort((a, b) => descending(a.date, b.date) || descending(a.createdAt, b.createdAt) || descending(a.id, b.id))
}

export function categoryShares(rows: History) {
  const groups = new Map<string, { spent: number, count: number }>()
  const { spent } = totals(rows)
  for (const row of rows) {
    if (row.type !== 'expense') continue
    const group = groups.get(row.categoryId) ?? { spent: 0, count: 0 }
    groups.set(row.categoryId, { spent: add(group.spent, row.amountPaise), count: group.count + 1 })
  }
  return Array.from(groups, ([categoryId, group]) => {
    // Round the exact ratio to tenths for text, retaining the raw paise for chart weights.
    const tenths = (BigInt(group.spent) * 1000n + BigInt(spent) / 2n) / BigInt(spent)
    return {
      categoryId, ...group, total: spent, share: percent(group.spent, spent),
      shareText: String(Number(tenths) / 10) + '%',
    }
  }).sort((a, b) => b.spent - a.spent || descending(a.categoryId, b.categoryId))
}

export function budgetStatus(rows: History, budget: Budget, today: string, extra = 0) {
  ordinal(today)
  const limit = amount(budget.monthlyLimitPaise)
  const month = today.slice(0, 7)
  const matching = rows.filter(row => row.categoryId === budget.categoryId && row.date.startsWith(month))
  const spent = add(totals(matching).spent, amount(extra, true))
  const remaining = subtract(limit, spent)
  let status: 'below' | 'near' | 'at' | 'over' = 'below'
  if (remaining < 0) status = 'over'
  else if (remaining === 0) status = 'at'
  else if (BigInt(spent) * 5n >= BigInt(limit) * 4n) status = 'near'
  return { month, limit, spent, remaining, status }
}

export function weeklyInsights(rows: History, today: string) {
  const periods = weeks(today)
  const current = history(rows, [], periods.current)
  const previous = history(rows, [], periods.previous)
  const currentTotals = totals(current)
  const previousTotals = totals(previous)
  const change = subtract(currentTotals.spent, previousTotals.spent)
  const expenses = current.filter(row => row.type === 'expense')
  const small = expenses.filter(row => row.amountPaise <= 5000)
  const classifications = { need: 0, want: 0, unclassified: 0 }
  for (const expense of expenses) {
    const key = expense.classification ?? 'unclassified'
    classifications[key] = add(classifications[key], expense.amountPaise)
  }
  const categories = categoryShares(current)
  return {
    periods, currentTotals, previousTotals, change, classifications, categories,
    changePercent: previousTotals.spent ? percent(change, previousTotals.spent) : null,
    small: { threshold: 5000, count: small.length, spent: totals(small).spent },
    repeated: categories.filter(group => group.count >= 3),
  }
}
