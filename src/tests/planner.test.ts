import { it, expect } from 'vitest'
import { manualPlan } from '../application/planner'
import { overview } from '../application/overview'
import { fixture, today } from './fixture'

it('requires explicit days and preserves totals when remaining commitments change', () => {
  const w = fixture()
  const current = overview({ ...w, plan: null }, today)
  expect(current.funds.daily).toBeNull()
  for (const days of ['0', '367', '2.5', '1e2', '']) expect(() => manualPlan(null, days, 0)).toThrow()
  const plan = manualPlan(null, '7', 15000)
  const planned = overview({ ...w, plan }, today)
  expect(planned.ledger).toEqual(current.ledger)
  expect(planned.funds).toMatchObject({ flexible: 35000, daily: 5000, period: { end: '2026-12-19' } })
  expect(overview({ ...w, plan: manualPlan(plan, '1', 55000) }, today).funds)
    .toMatchObject({ daily: 0, uncoveredEssentials: 5000 })
})

import { assumptions, buildPlan, outlook } from '../application/planner'

it('excludes expected income and clamps Jan 31 without losing the March anchor', () => {
  const w = fixture()
  w.goal.deadline = '2027-03-31'
  const plan = buildPlan({...assumptions(null),mode:'monthly',next:'2026-12-20',expected:'2000',
    net:'600',first:'2027-01-31',cadence:'monthly'},'',15000,today)
  expect(outlook(w.goal,plan,today)).toMatchObject({count:3,projected:180000,surplus:20000})
  expect(overview({...w,plan},today).funds.daily).toBe(5000)
  expect(outlook(w.goal,plan,w.goal.deadline)).toBeNull()
  expect(() => buildPlan({...assumptions(plan),next:today},'',0,today)).toThrow()
})
