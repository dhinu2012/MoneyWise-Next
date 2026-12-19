import { expect, test } from '@playwright/test'
import { button, link } from './journey'

test.use({ timezoneId: 'Asia/Kolkata', actionTimeout: 5000 })

test('M8.3 Home empty illustration, hero money ribbon and interactive spending donut', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/')
  await expect(p.locator('.empty-wallet-art')).toBeVisible()
  await expect(p.locator('.balance-empty .mw-amt-sym')).toHaveText('₹')

  await button(p, 'Explore demo').click()
  await expect(p.locator('.hero-ribbon-track')).toBeVisible()
  await expect(p.locator('.donut-svg circle').first()).toBeVisible()

  // Click legend item to highlight matching donut segment
  await p.locator('.legend li.is-interactive').first().click()
  await expect(p.locator('.legend li.is-active')).toHaveCount(1)
  await expect(p.locator('.donut-svg circle.is-active')).toHaveCount(1)
  await expect(p.locator('.spending .tip')).toContainText('Food & snacks:')
})

test('M8.3 Before You Buy impact allocation bar and Grow interactive playgrounds', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/')
  await button(p, 'Explore demo').click()

  await link(p, 'Before you buy').click()
  await button(p, '₹250').click()
  await expect(p.locator('.impact-bar')).toBeVisible()
  await expect(p.locator('.impact-bar-legend')).toContainText('₹100 left')
  await expect(p.locator('.impact-bar-legend')).toContainText('₹250 from free')

  await link(p, 'Plan').click()
  await expect(p.locator('.explore-motif')).toHaveCount(2)
  await link(p, 'Grow').click()

  // Inflation purchasing-power bars
  await button(p, 'Prices rise over time').click()
  await expect(p.locator('.power-bars')).toBeVisible()
  await button(p, 'Close').click()

  // Diversification tilting balance scale
  await button(p, 'Spread your money').click()
  await expect(p.locator('.scale-diagram')).toBeVisible()
  await button(p, 'Close').click()

  // Scam red-flag cards
  await button(p, 'Spot a scam').click()
  await expect(p.locator('.scam-card')).toHaveCount(5)
  await button(p, 'Close').click()
})

test('M8.3 Review delta pill, History today pill and zero overflow across viewports', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/')
  await button(p, 'Explore demo').click()

  await link(p, 'History').click()
  await expect(p.locator('.day-pill').first()).toHaveText('Today')

  await link(p, 'Review').click()
  await expect(p.locator('.weekly-hero')).toBeVisible()

  await link(p, 'Settings').click()
  await expect(p.getByRole('radio', { name: 'System' })).toBeChecked()

  for (const width of [320, 390, 768, 1440]) {
    await p.setViewportSize({ width, height: 844 })
    for (const hash of ['#/home', '#/plan', '#/buy', '#/grow', '#/insights', '#/progress', '#/activity', '#/settings']) {
      await p.evaluate((h) => { location.hash = h }, hash)
      await p.waitForTimeout(120)
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
      expect(overflow, `horizontal overflow at ${width}px on ${hash}`).toBe(false)
    }
  }
})
