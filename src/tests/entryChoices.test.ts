import { it, expect } from 'vitest'
import { entryChoices } from '../application/entryChoices'
import { fixture, row } from './fixture'

it('suggests the last two distinct active categories per type without duplicates', () => {
  const w = fixture()
  w.transactions.push(row('zz', 20, 'expense-1'), row('zy', 10, 'expense-1'), row('zx', 5, 'expense-0'))
  const choices = entryChoices(w, 'expense')
  expect([...choices.recent]).toEqual(['expense-1', 'expense-0'])
  expect(choices.choices).toHaveLength(6)
  expect([...entryChoices(w, 'income').recent]).toEqual(['income-0'])
  w.categories.find(c => c.id === 'expense-1')!.archived = true
  expect(entryChoices(w, 'expense').choices.some(c => c.archived)).toBe(false)
  expect(entryChoices(w, 'expense', 'expense-1').choices.some(c => c.archived)).toBe(true)
})
