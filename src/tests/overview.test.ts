import { expect, it } from 'vitest'
import { amountInput, displayDate, goalMessage, overview, progressText } from '../application/overview'
import { parseMoney } from '../domain/money'
import { fixture, today } from './fixture'
import { emptyWorkspace } from '../domain/workspace'

it('presents only configured allocations and preserves the lifetime expense weights', () => {
  const base = fixture()
  const result = overview(base, today)
  expect(result.slices.map(item => item.value)).toEqual([40000, 15000, 35000])
  expect(result.maxReserve).toBe(50000)
  expect(result.spending.map(item => item.start)).toEqual([0, 45, 70, 90])
  expect(result.spending[0]).toMatchObject({ name: 'Food & snacks', shareText: '45%' })
  expect(overview({ ...base, plan: null }, today).slices.map(item => item.value)).toEqual([40000, 50000])
  expect(overview(emptyWorkspace(), today)).toMatchObject({ ledger: { balance: 0 }, spending: [], status: null })
})

it('distinguishes the maximum eligible reservation from a shortfall and an achieved goal', () => {
  const base = fixture()
  base.plan.remainingEssentialPaise = 60000
  const short = overview(base, today)
  expect(short.funds.uncoveredEssentials).toBe(10000)
  expect(short.slices.every(item => item.width === 0)).toBe(true)
  base.goal.targetPaise = 40000
  const done = overview(base, today)
  expect(done.maxReserve).toBe(0)
  expect(goalMessage(done.status!)).toContain('Goal reached')
})

it('uses calendar deadlines and displays no daily rate after the deadline', () => {
  const base = fixture()
  const message = (date: string) => goalMessage(overview(base, date).status!)
  expect(message(today)).toBe('Save ₹80 a day for 20 days.')
  expect(message('2027-01-01')).toBe('Save ₹1,600 a day for 1 day.')
  expect(message('2027-01-02')).toBe('₹1,600 still needed today.')
  expect(message('2027-01-03')).toBe('Deadline passed. ₹1,600 still to save.')
  expect(displayDate('2027-01-02')).toBe('2 Jan 2027')
})

it('round-trips saved paise into an editable amount without currency symbols or grouping', () => {
  for (const value of [1, 10, 105, 12345678, 100000000]) {
    expect(parseMoney(amountInput(value))).toBe(value)
  }
})

it('never rounds a partially funded goal to zero or completion', () => {
  expect([0, .01, 32.5, 99.99, 100].map(progressText)).toEqual(['0%', '<0.1%', '32.5%', '>99.9%', '100%'])
})
