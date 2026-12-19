import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const key = 'moneywise:workspace:normal:v1'
const clock = new Date('2026-12-13T06:30:00Z')
test.use({ timezoneId: 'Asia/Kolkata', actionTimeout: 5000 })

async function start(page: Page) {
  await page.clock.install({ time: clock })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Home')
}

function button(page: Page, name: string) {
  return page.getByRole('button', { name, exact: true })
}

async function go(page: Page, name: string) {
  await page.getByRole('navigation').getByRole('link', { name }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
}

async function draft(page: Page, value: string, category: string, income = false) {
  await button(page, 'Quick Add').click()
  const input = page.getByLabel('Amount (₹)')
  await expect(input).toBeFocused()
  if (income) await button(page, 'Received').click()
  await input.fill(value)
  await button(page, category).click()
  await expect(button(page, category)).toHaveAttribute('aria-pressed', 'true')
}

async function save(page: Page, name: string) {
  await page.getByRole('dialog').getByRole('button', { name, exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
}

async function record(page: Page, value: string, category: string, income = false) {
  await draft(page, value, category, income)
  await save(page, 'Save ₹'+Number(value).toLocaleString('en-IN'))
}

async function goal(page: Page, amount: string, deadline: string) {
  await go(page, 'Plan')
  await button(page, 'Set a goal').click()
  await page.getByLabel('Goal name').fill('Headphones')
  await page.getByLabel('Target amount').fill(amount)
  await page.getByLabel('Deadline').fill(deadline)
  await save(page, 'Create goal')
}

async function reserve(page: Page, value: string) {
  await button(page, 'Add to savings').click()
  await page.getByLabel('Amount (₹)').fill(value)
  await save(page, 'Add to savings')
}

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await expect(button(page, 'Quick Add')).toBeInViewport()
}

async function dashboard(page: Page, balance: string, spent: string, share: string) {
  const panel = page.getByRole('region', { name: 'Balance' })
  await expect(panel.getByText('₹1,500', { exact: true })).toBeVisible()
  await expect(panel.locator('.balance-value')).toHaveText(balance)
  await expect(panel.getByText(spent, { exact: true }).first()).toBeVisible()
  await expect(page.getByText('Food & snacks made up ' + share + ' of your spending.')).toBeVisible()
  await expect(page.getByRole('img', { name: 'Expenses by category, ' + spent + ' total' })).toBeVisible()
  await expect(page.locator('.legend li').filter({ hasText: 'Food & snacks' })).toContainText(share)
}

for (const width of [320, 390, 768, 1440]) {
  test('F1–F6 tracker journey at ' + width, async ({ page, browserName }) => {
    test.setTimeout(90000)
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4173/')) errors.push(request.url())
    })
    await page.setViewportSize({ width, height: width === 320 ? 640 : width === 390 ? 844 : 1000 })
    await start(page)
    await record(page, '1500', 'Pocket money', true)
    await record(page, '270', 'Food')
    await record(page, '150', 'Travel')
    await record(page, '120', 'Fun')
    await record(page, '60', 'School')
    await dashboard(page, '₹900', '₹600', '45%')
    await goal(page, '2000', '2027-01-02')
    await reserve(page, '400')
    await fits(page)
    await go(page, 'Home')
    await page.reload()
    await dashboard(page, '₹900', '₹600', '45%')
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '20')
    await expect(page.getByText('Save ₹80 a day for 20 days.')).toBeVisible()
    await expect(page.getByText('₹400 of ₹2,000')).toBeVisible()
    await fits(page)
    if (process.env.MONEYWISE_CAPTURE && browserName === 'chromium' && [390,1440].includes(width)) {
      const viewport = page.viewportSize()!
      // Fit the scrollable page before capture so the sticky bar sits at the end.
      await page.setViewportSize({ width, height: await page.evaluate(() => document.documentElement.scrollHeight) })
      for (const theme of ['light', 'dark']) {
        if (theme === 'dark') await button(page, 'Switch to dark appearance').click()
        await page.mouse.move(0, 0)
        await page.evaluate(() => window.scrollTo(0, 0))
        await expect(page.locator('html')).toHaveCSS('color-scheme', theme)
        await expect(button(page, 'Quick Add')).toHaveCSS('background-color',
          theme === 'dark' ? 'rgb(213, 237, 133)' : 'rgb(32, 40, 34)')
        await page.screenshot({ path: 'docs/qa/m2-' + width + '-' + theme + '.png', fullPage: true })
      }
      await page.setViewportSize(viewport)
    }
    await go(page, 'History')
    await fits(page)
    const entries = page.locator('.entries button')
    await expect(entries).toHaveCount(5)
    await expect(entries.first()).toContainText('Books & school supplies')
    await page.getByLabel('Search transactions').fill('SnACkS')
    await button(page,'Filters').click()
    await page.getByLabel('Category').selectOption('expense-0')
    await page.getByRole('combobox', { name: 'Type', exact: true }).selectOption('expense')
    await page.getByLabel('From', { exact: true }).fill('2026-12-13')
    await page.getByLabel('To', { exact: true }).fill('2026-12-13')
    await button(page,'Apply').click()
    await expect(entries).toHaveCount(1)
    await button(page, 'Reset filters').click()
    await entries.filter({ hasText: 'Food & snacks' }).click()
    await page.getByLabel('Amount (₹)').fill('220')
    await save(page, 'Save changes')
    await go(page, 'Home')
    await dashboard(page, '₹950', '₹550', '40%')
    await expect(page.getByText('₹400 of ₹2,000')).toBeVisible()
    await go(page, 'History')
    await entries.filter({ hasText: 'Books & school supplies' }).click()
    await button(page, 'Delete entry').click()
    await save(page, 'Confirm delete')
    await expect(entries).toHaveCount(4)
    await go(page, 'Home')
    await dashboard(page, '₹1,010', '₹490', '44.9%')
    await go(page, 'Review')
    await page.getByRole('link',{name:'My savings'}).click()
    await expect(page.getByText('Save ₹80 a day for 20 days.')).toBeVisible()
    await go(page, 'Review')
    await page.getByRole('link',{name:/All-time spending/}).click()
    await expect(page.getByText('Food & snacks made up 44.9% of your spending.')).toBeVisible()
    await expect(page.getByText('Books & school supplies')).toHaveCount(0)
    await fits(page)
    expect(errors).toEqual([])
  })
}

test('release consent, cancellation, undo, goal edits and deletion', async ({ page }) => {
  await start(page)
  await record(page, '900', 'Rewards', true)
  await goal(page, '2000', '2027-01-02')
  await reserve(page, '400')
  await draft(page, '600', 'Travel')
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
  await expect(page.getByRole('dialog')).toContainText('Release ₹100')
  await button(page, 'Cancel').click()
  await expect(page.getByLabel('Amount (₹)')).toHaveValue('600')
  await button(page, 'Close').click()
  await save(page, 'Discard')
  await expect(page.getByText('₹400 of ₹2,000')).toBeVisible()
  await draft(page, '600', 'Travel')
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
  await save(page, 'Confirm release')
  await expect(page.getByText('Save ₹85 a day for 20 days.')).toBeVisible()
  await go(page, 'History')
  await page.locator('.entries button').filter({ hasText: 'Rewards' }).click()
  await button(page, 'Delete entry').click()
  await expect(page.getByRole('dialog')).toContainText('Release ₹300')
  await save(page, 'Confirm delete')
  await button(page, 'Undo').click()
  await expect(page.locator('.entries button')).toHaveCount(2)
  await go(page, 'Plan')
  await expect(page.getByText('₹300 of ₹2,000')).toBeVisible()
  await button(page, 'Use savings').click()
  await page.getByLabel('Amount (₹)').fill('50')
  await button(page, 'Use savings').last().click()
  await save(page, 'Confirm release')
  await expect(page.getByText('₹250 of ₹2,000')).toBeVisible()
  await button(page, 'Edit goal').click()
  await page.getByLabel('Target amount').fill('200')
  await button(page, 'Save changes').click()
  await expect(page.getByRole('dialog')).toContainText('Release ₹50')
  await save(page, 'Confirm release')
  await expect(page.getByText(/Goal reached/)).toBeVisible()
  await button(page, 'Edit goal').click()
  await button(page, 'Delete goal').click()
  await save(page, 'Confirm delete')
  await expect(page.getByRole('heading', { name: 'No savings goal' })).toBeVisible()
})

test('validation, keyboard, reduced motion, backdated search and date filters', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 580 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await start(page)
  const add = button(page, 'Quick Add')
  await add.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByLabel('Amount (₹)')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(add).toBeFocused()
  await go(page, 'Review')
  await draft(page, '0', 'Travel')
  await page.locator('dialog summary').click()
  const date = page.getByLabel('Date', { exact: true })
  await expect(date).toHaveValue('2026-12-13')
  await page.getByLabel('Note').fill('School bus')
  for (const bad of ['', '0', '-1', '12.345', '1e3', '1000001']) {
    await page.getByLabel('Amount (₹)').fill(bad)
    await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('alert')).toContainText(Number(bad)<=0?'above ₹0':bad==='1000001'?'₹10,00,000':'digits')
    await expect(page.getByLabel('Note')).toHaveValue('School bus')
  }
  await page.getByLabel('Amount (₹)').fill('10.25')
  for (const bad of ['', '2026-12-14']) {
    await date.fill(bad)
    await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('alert')).toBeVisible()
  }
  await date.fill('2026-12-02')
  await expect(button(page, 'Travel')).toHaveAttribute('aria-pressed', 'true')
  await save(page, 'Save ₹10.25')
  await go(page, 'Home')
  await expect(page.getByText('-₹10.25')).toBeVisible()
  await go(page, 'History')
  await record(page, '20', 'Gifts', true)
  await page.getByLabel('Search transactions').fill('BUS')
  await expect(page.locator('.entries button')).toHaveCount(1)
  await button(page,'Filters').click()
  await page.getByLabel('From', { exact: true }).fill('2026-12-03')
  await button(page,'Apply').click()
  await expect(page.getByText('No matches')).toBeVisible()
  await page.getByRole('button',{name:/^Filters/}).click()
  await page.getByLabel('To', { exact: true }).fill('2026-12-02')
  await expect(page.getByRole('alert')).toContainText('end date')
  await page.getByLabel('From', { exact: true }).fill('2026-12-02')
  await button(page,'Apply').click()
  await expect(page.locator('.entries button')).toContainText('School bus')
  await go(page, 'Home')
  await expect(page.getByText('₹9.75').first()).toBeVisible()
  await expect(page.locator('html')).toHaveCSS('--mw-motion-fast', /^0(ms|s)$/)
})

test('due today and overdue follow local midnight', async ({ page }) => {
  await start(page)
  await goal(page, '100', '2026-12-14')
  await expect(page.getByText('Save ₹100 a day for 1 day.')).toBeVisible()
  await page.clock.fastForward(86400000)
  await expect(page.getByText('₹100 still needed today.')).toBeVisible()
  await page.clock.fastForward(86400000)
  await expect(page.getByText(/Deadline passed/)).toBeVisible()
})

test('quota failure keeps draft and permits retry, invalid stored data survives', async ({ page }) => {
  await start(page)
  await page.evaluate(() => {
    const set = Storage.prototype.setItem
    Storage.prototype.setItem = function () {
      Storage.prototype.setItem = set
      throw new DOMException('Full', 'QuotaExceededError')
    }
  })
  await draft(page, '30', 'Travel')
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()
  await expect(page.getByRole('alert')).toContainText('Free browser storage')
  await expect(page.getByLabel('Amount (₹)')).toHaveValue('30')
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBeNull()
  await save(page, 'Save ₹30')
  await page.evaluate(k => localStorage.setItem(k, '{'), key)
  await page.reload()
  await expect(button(page, 'Quick Add')).toBeDisabled()
  await expect(page.getByRole('alert')).toContainText('original text')
  await button(page, 'Try again').click()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe('{')
  await page.evaluate(k => localStorage.removeItem(k), key)
  await button(page, 'Try again').click()
  await expect(button(page, 'Quick Add')).toBeEnabled()
})

test('stale editor blocks overwrites and reloads latest entries', async ({ page, context }) => {
  await start(page)
  await draft(page, '20', 'Food')
  const other = await context.newPage()
  await start(other)
  await record(other, '50', 'Travel')
  await expect(page.getByRole('dialog')).toContainText('reopen')
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Save' })).toBeDisabled()
  await button(page, 'Close').click()
  await save(page, 'Discard')
  await button(page, 'Reload records').click()
  await expect(page.locator('.entries button')).toHaveCount(1)
  await expect(page.locator('.entries button')).toContainText('Travel')
})

test('compact touch sheet, invalid goal, insufficient reserve and long labels', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true, colorScheme: 'dark',
    timezoneId: 'Asia/Kolkata',
  })
  try {
    const page = await context.newPage()
    await start(page)
    await button(page, 'Quick Add').tap()
    await expect(page.getByRole('dialog')).toBeInViewport()
    await page.getByLabel('Amount (₹)').fill('1')
    const submit = page.getByRole('dialog').getByRole('button', { name: 'Save' })
    await submit.tap()
    await expect(page.getByRole('alert')).toHaveText('Choose a category.')
    await button(page, 'Travel').tap()
    await page.locator('dialog summary').tap()
    await page.getByLabel('Note').fill('C'.repeat(120))
    await page.setViewportSize({ width: 320, height: 320 })
    await expect(submit).toBeInViewport({ ratio: 0.99 })
    await submit.tap()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await page.setViewportSize({ width: 320, height: 568 })
    await fits(page)
    await record(page, '1000000', 'Other', true)
    await go(page, 'Plan')
    await button(page, 'Set a goal').tap()
    await page.getByLabel('Goal name').fill('H'.repeat(40))
    await page.getByLabel('Target amount').fill('0')
    await button(page, 'Create goal').tap()
    await expect(page.getByRole('alert')).toContainText('above ₹0')
    await page.getByLabel('Target amount').fill('1000000')
    await button(page, 'Create goal').tap()
    await expect(page.getByRole('alert')).toContainText('valid calendar date')
    await page.getByLabel('Deadline').fill('2027-01-02')
    await save(page, 'Create goal')
    await button(page, 'Add to savings').tap()
    await page.getByLabel('Amount (₹)').fill('1000000')
    await page.getByRole('dialog').getByRole('button', { name: 'Add to savings' }).tap()
    await expect(page.getByRole('alert')).toContainText('available balance')
    await page.getByLabel('Amount (₹)').fill('999999')
    await save(page, 'Add to savings')
    await fits(page)
    await go(page, 'Home')
    await fits(page)
    await go(page, 'History')
    await fits(page)
  } finally {
    await context.close()
  }
})

test('browser Back protects a draft and Escape returns focus without a write', async ({ page }) => {
  await start(page)
  await draft(page, '12.50', 'Shopping')
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Discard changes?' })).toBeVisible()
  await button(page, 'Keep editing').click()
  await expect(page.getByLabel('Amount (₹)')).toHaveValue('12.50')
  await page.keyboard.press('Escape')
  await save(page, 'Discard')
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBeNull()
})

test('unavailable storage blocks writes and unsupported data stays intact', async ({ page }) => {
  await page.addInitScript(() => {
    const get = Storage.prototype.getItem
    Storage.prototype.getItem = function (name) {
      if (name.includes('workspace')) throw new DOMException('Denied', 'SecurityError')
      return get.call(this, name)
    }
  })
  await start(page)
  await expect(page.getByRole('alert')).toContainText('Enable browser storage')
  await expect(button(page, 'Quick Add')).toBeDisabled()
  await page.evaluate(k => {
    Storage.prototype.getItem = function (name) { return this[name] ?? null }
    localStorage.setItem(k, '{"schemaVersion":99}')
  }, key)
  await button(page, 'Try again').click()
  await expect(page.getByRole('alert')).toContainText('compatible MoneyWise version')
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe('{"schemaVersion":99}')
})
