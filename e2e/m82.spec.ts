import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { button, link } from './journey'

test.use({ timezoneId: 'Asia/Kolkata', actionTimeout: 5000 })

test('M8.2 empty Home Skip target, tablet 768 grid and keyboard focus cue', async ({ page: p }) => {
  await p.setViewportSize({ width: 320, height: 740 })
  await p.goto('/')
  const skip = button(p, 'Skip')
  const box = await skip.boundingBox()
  expect(box && box.width >= 44 && box.height >= 44).toBe(true)
  await expect(p.locator('.balance-empty')).toBeVisible()

  await button(p, 'Explore demo').click()
  await p.setViewportSize({ width: 768, height: 1024 })
  await expect(p.locator('.goal')).toBeVisible()
  const balanceBox = await p.locator('.balance-card').boundingBox()
  const goalBox = await p.locator('.goal').boundingBox()
  expect(balanceBox && goalBox && goalBox.x > balanceBox.x + 200).toBe(true)
  expect(balanceBox && goalBox && Math.abs(goalBox.y - balanceBox.y) < 4).toBe(true)

  await link(p, 'Plan').focus()
  await p.keyboard.press('Enter')
  await expect(p.getByRole('main')).toBeFocused()
  await expect(p.getByRole('main')).toHaveCSS('outline-style', 'none')
  await expect(p.getByRole('main')).not.toHaveCSS('box-shadow', 'none')
})

test('M8.2 Home shows inline loans explanation for debt-bearing profile', async ({ page: p }) => {
  const fixture = await readFile('e2e/fictional-m71.json', 'utf8')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.addInitScript((raw) => {
    localStorage.setItem('moneywise:workspace:normal:v1', raw)
  }, fixture)
  await p.goto('/')
  await expect(p.locator('.loan-note')).toContainText('incl. +₹60 loans')
  await expect(p.locator('.balance-value')).toHaveText('₹885')
})

test('M8.2 Plan, Review, Grow, Forecast, History, Goals and Progress refinements', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/')
  await button(p, 'Explore demo').click()

  // Before You Buy preset & before/after pill
  await link(p, 'Before you buy').click()
  await button(p, '₹250').click()
  await expect(p.locator('.before-after-pill')).toContainText('₹350')
  await expect(p.locator('.before-after-pill')).toContainText('₹100')
  await expect(p.locator('.digits')).toHaveCount(0)

  // Plan intent groups & Spending plan stacked split bar
  await link(p, 'Plan').click()
  await expect(p.locator('.explore-tile')).toHaveCount(2)
  await expect(p.locator('.directory-quiet')).not.toContainText('₹0 / ₹0')
  await link(p, 'Spending plan').click()
  await expect(p.locator('.stacked-bar')).toBeVisible()

  // Review personal spending story & next-step card
  await link(p, 'Review').click()
  await expect(p.locator('.weekly-hero')).toContainText('spent')
  await expect(p.locator('.next-step-card')).toBeVisible()

  // Progress HP source note & tonal badge cards
  await link(p, 'My progress').click()
  await expect(p.locator('.level-card')).toContainText('Earned from entries, saving, reviews & quizzes')
  await expect(p.locator('.badges li.locked').first()).toBeVisible()

  // Goals uses styled progressbar (no raw browser <progress>)
  await link(p, 'Plan').click()
  await link(p, 'My goals (1)').click()
  await expect(p.locator('.goal-row-card progress')).toHaveCount(0)
  await expect(p.locator('.goal-row-card [role="progressbar"]')).toBeVisible()

  // History omits redundant default "Expense · No wallet"
  await link(p, 'History').click()
  await expect(p.locator('.entries').first()).not.toContainText('No wallet')

  // Grow shaded gain/loss gap polygon & segmented controls
  await link(p, 'Plan').click()
  await link(p, 'Grow').click()
  await expect(p.locator('.gap-area')).toBeVisible()
  await button(p, 'Loss -5%').click()
  await expect(p.locator('.projection-loss')).toBeVisible()
  await button(p, 'Spread your money').click()
  await expect(p.getByRole('dialog')).toContainText('Spread your money')
  await p.getByRole('button', { name: 'Close' }).click()

  // Forecast segmented horizon
  await link(p, 'Plan').click()
  await link(p, 'Money ahead').click()
  await button(p, '90 days').click()
  await expect(button(p, '90 days')).toHaveAttribute('aria-pressed', 'true')
  await expect(p.locator('.forecast-axis')).toContainText('Day 90')
})
