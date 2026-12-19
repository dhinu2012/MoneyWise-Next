import { expect, it } from 'vitest'
import { add, amount, divide, FinancialError, formatMoney, multiply, parseMoney, percent, subtract } from '../domain/money'
import { daysBetween, localToday, monthlyDate, occurrences, plusDays, validDate, weeks } from '../domain/dates'
import { budgetStatus, categoryShares, history, totals, weeklyInsights } from '../domain/ledger'
import { fixture, row, today } from './fixture'

it.each(['', '  ', '.', '0', '0.00', '-1', '+2', '2e2', '1.001', '.5', '4.', 'NaN', 'Infinity',
  '2,000', '₹1', '1 0', '1000000.01', '9'.repeat(400)])('rejects invalid rupees %s', text => {
  expect(() => parseMoney(text)).toThrow(FinancialError)
})

it('preserves decimal precision, signed values and Indian grouping', () => {
  expect(parseMoney('0', true)).toBe(0)
  expect(parseMoney('000.01')).toBe(1)
  expect(parseMoney(' 12.3 ')).toBe(1230)
  expect(parseMoney('1000000')).toBe(100000000)
  expect(formatMoney(-1)).toBe('-₹0.01')
  expect(formatMoney(12345678)).toBe('₹1,23,456.78')
  expect(formatMoney(Number.MAX_SAFE_INTEGER)).toBe('₹9,00,71,99,25,47,409.91')
})

it('checks operands, products, overflow and directed rounding', () => {
  const max = Number.MAX_SAFE_INTEGER
  for (const invalid of [NaN, Infinity, -1, 0.1, 0, 100000001]) {
    expect(() => amount(invalid)).toThrow(FinancialError)
    expect(() => totals([row('x', invalid)])).toThrow(FinancialError)
  }
  for (const operation of [
    () => add(max, 1), () => subtract(-max, 1), () => multiply(max, 2), () => add(0.1, 0.9),
    () => divide(1, 0, 'up'), () => divide(-1, 2, 'down'), () => percent(1, 0), () => percent(max, 1),
  ]) expect(operation).toThrow(FinancialError)
  expect(divide(max, 2, 'up')).toBe(4503599627370496)
  expect(divide(max, 2, 'down')).toBe(4503599627370495)
  expect(percent(max, max)).toBe(100)
})

it('validates Gregorian dates and rolls over by local calendar day', () => {
  for (const bad of ['2026-02-29', '1900-02-29', '0000-01-01', '2026-1-01', '2026-13-01', '2026-04-31']) {
    expect(validDate(bad)).toBe(false)
    expect(() => daysBetween(today, bad)).toThrow(FinancialError)
  }
  expect(plusDays('2000-02-28', 1)).toBe('2000-02-29')
  expect(plusDays('2024-03-01', -1)).toBe('2024-02-29')
  expect(plusDays('0099-12-31', 1)).toBe('0100-01-01')
  expect(daysBetween('2026-03-07', '2026-03-09')).toBe(2)
  expect(localToday(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31')
  expect(localToday(new Date(2026, 11, 31, 24))).toBe('2027-01-01')
  expect(() => plusDays('9999-12-31', 1)).toThrow(FinancialError)
  expect(() => plusDays('0001-01-01', -1)).toThrow(FinancialError)
  expect(weeks('2027-01-01')).toEqual({
    current: { from: '2026-12-26', to: '2027-01-01' },
    previous: { from: '2026-12-19', to: '2026-12-25' },
  })
})

it('keeps the original monthly anchor and both endpoints', () => {
  expect(monthlyDate('2024-01-31', 1)).toBe('2024-02-29')
  expect(monthlyDate('2023-01-31', 1)).toBe('2023-02-28')
  expect(monthlyDate('2023-01-31', 2)).toBe('2023-03-31')
  expect(() => monthlyDate('9999-12-31', 1)).toThrow()
  expect(occurrences('2023-01-31', 'monthly', '2023-02-28', '2023-03-30')).toBe(1)
  expect(occurrences('2023-01-31', 'monthly', '2023-02-28', '2023-03-31')).toBe(2)
  expect(occurrences(today, 'monthly', today, today)).toBe(1)
  expect(occurrences(today, 'weekly', today, today)).toBe(1)
  expect(occurrences(today, 'daily', today, '2027-01-02')).toBe(21)
  expect(occurrences('2027-01-03', 'daily', today, '2027-01-02')).toBe(0)
  expect(occurrences(today, 'weekly', '2026-12-14', '2026-12-19')).toBe(0)
})

it('sorts newest first and combines inclusive filters without changing totals', () => {
  const { categories } = fixture()
  const rows = [
    row('b', 1), row('a', 2), { ...row('c', 3), createdAt: '2026-12-13T03:59:00.000Z' },
    { ...row('d', 4, 'expense-1', '2026-12-12'), note: 'Bus' }, row('e', 5, 'income-0'),
  ]
  expect(history(rows, categories).map(item => item.id)).toEqual(['e', 'b', 'a', 'c', 'd'])
  expect(history(rows, categories, {
    type: 'expense', categoryId: 'expense-1', from: '2026-12-12', to: today, search: 'BUS',
  })).toEqual([rows[3]])
  expect(history(rows, categories, { search: 'SNACKS', from: today, to: today })).toHaveLength(3)
  expect(history(rows, categories, { to: '2026-12-11' })).toEqual([])
  expect(() => history([], [], { from: today, to: '2025-12-12' })).toThrow()
  expect(totals(rows)).toEqual({ income: 5, spent: 10, balance: -5 })
  expect(rows[0]?.id).toBe('b')
  expect(categoryShares([])).toEqual([])
  expect(categoryShares([row('gift', 1, 'income-1')])).toEqual([])
  expect(categoryShares([row('a', 5), row('b', 5, 'expense-1')]).map(item => item.categoryId))
    .toEqual(['expense-1', 'expense-0'])
  expect(categoryShares([row('a', 259), row('b', 1741, 'expense-1')])[1]?.shareText).toBe('13%')
})

it.each([[79, 'below'], [80, 'near'], [99, 'near'], [100, 'at'], [101, 'over']] as const)(
  'computes monthly budget status at %i percent', (spent, status) => {
    const rows = [row('a', spent), row('b', 800, 'expense-0', '2026-11-30'), row('c', 10, 'expense-1')]
    expect(budgetStatus(rows, { categoryId: 'expense-0', monthlyLimitPaise: 100 }, today))
      .toMatchObject({ spent, status, remaining: 100 - spent })
  })

it('compares adjacent weeks and counts only qualifying expenses', () => {
  const rows = [
    { ...row('a', 5000), classification: 'need' as const },
    { ...row('b', 5001), classification: 'want' as const },
    row('c', 999, 'expense-0', '2026-12-07'), row('d', 1000, 'income-0'),
    row('e', 5000, 'expense-0', '2026-12-06'), row('f', 5000, 'expense-0', '2026-11-30'),
    row('g', 1000, 'expense-0', '2026-11-29'),
  ]
  expect(weeklyInsights(rows, today)).toMatchObject({
    change: 1000, changePercent: 10, small: { spent: 5999, count: 2 },
    repeated: [{ categoryId: 'expense-0', count: 3 }],
    classifications: { need: 5000, want: 5001, unclassified: 999 },
  })
  expect(weeklyInsights([], today)).toMatchObject({ changePercent: null, repeated: [] })
})
