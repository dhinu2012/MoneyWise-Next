import { it, expect } from 'vitest'
import { previewPrice } from '../application/purchase'
import { fixture, today } from './fixture'

it('suppresses invalid and blank previews and distinguishes zero from an unfunded purchase', () => {
  const w = fixture()
  expect(previewPrice(w, '', today).prompt).toBeTruthy()
  for (const price of ['1e4', '-1', '1.234', '1000001']) expect(previewPrice(w, price, today).error).toBeTruthy()
  w.transactions.shift()
  expect(previewPrice({ ...w, goal: null }, '0', today).preview?.outcome).toBe('neutral')
  expect(previewPrice({ ...w, goal: null }, '1', today).preview?.outcome).toBe('unfunded')
})

it('carries only additional shortfalls, handles a fully funded goal losing its reserve and preserves the ledger', () => {
  const w = fixture()
  w.plan.remainingEssentialPaise = 60000
  w.goal.targetPaise = 40000
  const original = JSON.stringify(w)
  const result = previewPrice(w, '600', today).preview!
  expect(result).toMatchObject({ outcome: 'affected', extraUncovered: 50000, dailyChange: 500,
    before: { uncoveredEssentials: 10000 }, after: { uncoveredEssentials: 60000 }, alternative: { extra: 0 } })
  expect(previewPrice(w, '1000', today).preview?.outcome).toBe('unfunded')
  expect(previewPrice(w, '600', w.goal.deadline).preview?.dailyChange).toBeNull()
  expect(JSON.stringify(w)).toBe(original)
})

it('reports the correct outcome at each boundary with or without a goal', () => {
  const w = fixture()
  expect(previewPrice(w, '350', today, 'expense-0').preview?.outcome).toBe('covered')
  expect(previewPrice(w, '350.01', today).preview?.outcome).toBe('affected')
  expect(previewPrice(w, '900', today).preview?.outcome).toBe('affected')
  expect(previewPrice(w, '900.01', today).preview?.outcome).toBe('unfunded')
  expect(previewPrice({ ...w, goal: null }, '500', today).preview?.goal).toBeNull()
  expect(previewPrice({ ...w, goal: null, transactions: [] }, '1', today).preview?.outcome).toBe('unfunded')
})
