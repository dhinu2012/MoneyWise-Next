import { expect, it } from 'vitest'
import { categoryShares, totals } from '../domain/ledger'
import { allocate, feasibility, goalStatus, planSummary } from '../domain/planning'
import { purchasePreview, whatIf } from '../domain/simulations'
import { diversify, inflation, lumpGrowth, monthlyGrowth, riskScenarios } from '../domain/growth'
import { emptyWorkspace } from '../domain/workspace'
import { fixture, row, today } from './fixture'

it('matches the baseline without crediting future allowance or subtracting budgets', () => {
  const base = fixture()
  base.plan.expectedAllowancePaise = 99999
  base.budgets.push({ categoryId: 'expense-0', monthlyLimitPaise: 80000 })
  expect(totals(base.transactions)).toEqual({ income: 150000, spent: 60000, balance: 90000 })
  expect(categoryShares(base.transactions)[0]).toMatchObject({ spent: 27000, share: 45 })
  const preview = purchasePreview(base, 0, today)
  expect(preview.before).toMatchObject({
    balance: 90000, reserved: 40000, essentials: 15000, flexible: 35000, daily: 5000,
    period: { days: 7, end: '2026-12-19' },
  })
  expect(preview.goal).toMatchObject({ gap: 160000, days: 20, progress: 20, daily: 8000 })
  expect(preview.after).toEqual(preview.before)
  expect(preview.budget).toBeNull()
})

// Independent expected results in paise, ordered by the fields below.
it.each([
  [25000, 65000, 40000, 10000, 0, 0, 0, 20, 8000],
  [35000, 55000, 40000, 0, 0, 0, 0, 20, 8000],
  [40000, 50000, 40000, 0, 5000, 0, 0, 20, 8000],
  [50000, 40000, 40000, 0, 15000, 0, 0, 20, 8000],
  [60000, 30000, 30000, 0, 15000, 10000, 0, 15, 8500],
  [90000, 0, 0, 0, 15000, 40000, 0, 0, 10000],
  [100000, -10000, 0, 0, 15000, 40000, 10000, 0, 10000],
] as const)('previews %i paise without moving the deadline or modifying the workspace',
  (price, balance, reserved, flexible, uncoveredEssentials, release, unfunded, progress, daily) => {
    const base = fixture()
    const before = JSON.stringify(base)
    const result = purchasePreview(base, price, today)
    expect(result).toMatchObject({
      release, after: { balance, reserved, flexible, uncoveredEssentials, unfunded },
      goal: { deadline: '2027-01-02', days: 20, progress, daily },
    })
    expect(JSON.stringify(base)).toBe(before)
  })

it('shows the alternative and the selected category impact independently', () => {
  const base = fixture()
  base.budgets.push({ categoryId: 'expense-0', monthlyLimitPaise: 50000 })
  const before = JSON.stringify(base)
  expect(purchasePreview(base, 25000, today, 'expense-0')).toMatchObject({
    alternative: { extra: 25000, goal: { reserved: 65000, progress: 32.5, daily: 6750 } },
    budget: { before: { spent: 27000, status: 'below' }, after: { spent: 52000, status: 'over' } },
  })
  expect(purchasePreview(base, 60000, today).alternative.extra).toBe(35000)
  expect(() => purchasePreview(base, 1, today, 'income-0')).toThrow()
  expect(() => purchasePreview(base, -1, today)).toThrow()
  expect(JSON.stringify(base)).toBe(before)
  base.goal.targetPaise = 40100
  base.transactions.push(row('new', 50000000, 'income-1'))
  expect(purchasePreview(base, 40000000, today).alternative).toMatchObject({
    extra: 100, growthPrincipal: 10000000,
  })
})

it('separates prior shortfalls, new uncovered expenses and negative balance', () => {
  const base = fixture()
  base.plan.remainingEssentialPaise = 60000
  expect(purchasePreview(base, 12000, today)).toMatchObject({
    before: { shortfall: 10000 }, after: { shortfall: 22000 }, extraUncovered: 12000,
  })
  expect(purchasePreview(base, 100000, today)).toMatchObject({
    after: { shortfall: 70000, uncoveredEssentials: 60000, unfunded: 10000 },
  })
  expect(purchasePreview(emptyWorkspace(), 50, today)).toMatchObject({
    goal: null, after: { balance: -50, daily: null }, alternative: { goal: null, extra: 0 },
  })
})

it('handles inactive goals and uneven daily requirements', () => {
  const { goal } = fixture()
  expect(goalStatus(null, today)).toBeNull()
  expect(goalStatus(goal, goal.deadline)).toMatchObject({ status: 'today', dueToday: 160000, daily: null })
  expect(goalStatus(goal, '2027-01-03')).toMatchObject({ status: 'overdue', daily: null })
  const complete = { ...goal, reservedPaise: 200000 }
  expect(goalStatus(complete, '2027-01-03')).toMatchObject({ status: 'achieved', progress: 100 })
  expect(goalStatus({ ...goal, targetPaise: 200001 }, today)?.daily).toBe(8001)
  expect(() => goalStatus({ ...goal, targetPaise: 1 }, today)).toThrow()
  expect(() => allocate(goal, 90000, 'reserve', 50001)).toThrow()
  expect(() => allocate(goal, 90000, 'release', 40001)).toThrow()
  const full = allocate(goal, 90000, 'reserve', 50000)
  expect(goalStatus(full, today)).toMatchObject({ progress: 45, daily: 5500 })
  expect(planSummary(90000, 90000, null, today).flexible).toBe(0)
  expect(() => planSummary(1000, 1001, null, today)).toThrow()
  for (const [target, date, status] of [
    [null, today, 'missing'], [complete, today, 'achieved'],
    [goal, goal.deadline, 'today'], [goal, '2027-01-03', 'overdue'],
  ] as const) expect(whatIf(target, date, 'daily', 1, 1)).toEqual({ status })
})

it('uses explicit planning assumptions and excludes refill day', () => {
  const { goal, plan } = fixture()
  expect(feasibility(goal, undefined, today)).toBeNull()
  expect(feasibility(goal, { kind: 'total', amountPaise: 90000 }, today)?.shortfall).toBe(70000)
  expect(feasibility(goal, {
    kind: 'recurring', amountPaise: 60000, cadence: 'weekly', firstDate: today,
  }, today)).toMatchObject({ count: 3, available: 180000, shortfall: 0 })
  plan.horizon = { nextRefillDate: '2026-12-20' }
  expect(planSummary(90000, 40000, plan, today)).toMatchObject({
    daily: 5000, period: { end: '2026-12-19', days: 7 },
  })
  expect(planSummary(90000, 40000, plan, '2026-12-20').daily).toBeNull()
  plan.horizon = { manualDays: 367 }
  expect(() => planSummary(0, 0, plan, today)).toThrow()
})

it('caps daily projections to the deadline and credits a total once', () => {
  const base = fixture()
  const before = JSON.stringify(base)
  expect(whatIf(base.goal, today, 'daily', 2000, 20)).toMatchObject({
    extra: 40000, result: { reserved: 80000, progress: 40, gap: 120000 },
  })
  expect(whatIf(base.goal, today, 'daily', 10000, 40)).toMatchObject({
    horizon: 20, extra: 200000, result: { reserved: 200000, gap: 0 },
  })
  expect(whatIf(base.goal, today, 'total', 123, 10)).toMatchObject({ result: { reserved: 40123 } })
  expect(whatIf(base.goal, today, 'daily', 0, 1)).toMatchObject({ result: { reserved: 40000 } })
  expect(() => whatIf(base.goal, today, 'daily', 1, 0)).toThrow()
  expect(JSON.stringify(base)).toBe(before)
})

it('conserves every paisa across a range of hypothetical prices and commitments', () => {
  const base = fixture()
  for (const essential of [0, 100, 15000, 70000]) {
    base.plan.remainingEssentialPaise = essential
    for (let price = 0; price <= 130000; price += 977) {
      const { after, release, alternative } = purchasePreview(base, price, today)
      expect(after.balance + price).toBe(90000)
      expect(after.reserved + release).toBe(40000)
      expect(after.flexible + after.reserved + essential - after.shortfall).toBe(after.balance)
      expect(after.uncoveredEssentials + after.unfunded).toBe(after.shortfall)
      expect(alternative.extra).toBeLessThanOrEqual(price)
    }
  }
})

it('checks monthly, lump and inflation against independent decimal fixtures', () => {
  const ten = monthlyGrowth(50000, 0.08, 120)
  const fifteen = monthlyGrowth(50000, 0.08, 180)
  expect(ten.contributions).toBe(6000000)
  expect(fifteen.contributions).toBe(9000000)
  expect(Math.round(ten.value)).toBe(9147302)
  expect(Math.round(fifteen.value)).toBe(17301911)
  expect(Math.round(fifteen.value - ten.value)).toBe(8154609)
  expect(monthlyGrowth(50000, 0, 12)).toEqual({ contributions: 600000, value: 600000, gain: 0 })
  expect(Math.round(monthlyGrowth(50000, -0.12, 12).value)).toBe(568076)
  expect(Math.round(lumpGrowth(50000, 0.08, 10).value)).toBe(107946)
  const prices = inflation(100000, 0.05, 10)
  expect(Math.round(prices.futurePrice)).toBe(162889)
  expect(Math.round(prices.purchasingPower)).toBe(61391)
})

it('allows losses in risk scenarios and in both sides of a mixture', () => {
  expect(riskScenarios(10000, [-0.25, 0, 0.08]).map(item => item.gain)).toEqual([-2500, 0, 800])
  expect(diversify(50, 50, -0.2, 0.1)).toBeCloseTo(-0.05)
  expect(diversify(25, 75, -0.2, -0.4)).toBeCloseTo(-0.35)
  expect(() => diversify(49, 50, 0, 0)).toThrow()
  expect(() => diversify(-1, 101, 0, 0)).toThrow()
})

it('rejects invalid horizons, unsafe or nonfinite amounts and out of range rates', () => {
  expect(monthlyGrowth(0, -0.5, 1).value).toBe(0)
  expect(monthlyGrowth(10000000, 0.3, 360).value).toBeLessThan(Number.MAX_SAFE_INTEGER)
  for (const invalid of [
    () => monthlyGrowth(1, NaN, 1), () => monthlyGrowth(1, 0.31, 1),
    () => monthlyGrowth(1, 0, 361), () => monthlyGrowth(1, 0, 1.5),
    () => lumpGrowth(10000001, 0, 30), () => lumpGrowth(0, -0.51, 1),
    () => inflation(1, 0.21, 1), () => inflation(1, 0, 31), () => inflation(1, 0, 0),
    () => riskScenarios(1, [Infinity]),
  ]) expect(invalid).toThrow()
})
