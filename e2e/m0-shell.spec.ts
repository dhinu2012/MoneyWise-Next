import { expect, test } from '@playwright/test'

test('empty production shell supports keyboard, direct navigation and browser history', async ({ page, browserName }) => {
  const externalRequests: string[] = []
  const runtimeErrors: string[] = []
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:4173/')) externalRequests.push(request.url())
  })
  page.on('pageerror', (error) => runtimeErrors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Home')
  await expect(page.getByRole('region', { name: 'Balance' })).toContainText('₹0')
  await expect(page.getByText('No savings goal')).toBeVisible()
  await expect(page.getByText('No expenses to chart yet.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Quick Add' })).toBeEnabled()
  // WebKit on macOS uses Option+Tab to visit links under the default settings.
  const linkTabKey = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab'
  await page.keyboard.press(linkTabKey)
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav.getByRole('link')).toHaveCount(4)
  await nav.getByRole('link', { name: 'History' }).click()
  await expect(page.getByRole('heading', { name: 'No transactions' })).toBeVisible()
  await expect(page.getByRole('main')).toBeFocused()
  await expect(nav.getByRole('link', { name: 'History' })).toHaveAttribute('aria-current', 'page')
  await nav.getByRole('link', { name: 'Plan' }).click()
  await expect(page.getByRole('heading', { name: 'No savings goal' })).toBeVisible()
  await nav.getByRole('link', { name: 'Review' }).click()
  await expect(page.getByRole('heading', { name: 'No spending this week' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Plan')
  await page.goForward()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Review')
  await page.goto('/#/settings')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  await page.goto('/#/unknown')
  await expect(page).toHaveURL(/#\/home$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Home')
  expect(externalRequests).toEqual([])
  expect(runtimeErrors).toEqual([])
  expect(await page.evaluate(() => localStorage.length)).toBe(0)
})

test('navigation and empty states fit compact through desktop viewports', async ({ page }) => {
  await page.goto('/')
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 700 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Quick Add' })).toBeInViewport()
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    for (const title of ['Home', 'History', 'Plan', 'Review']) {
      await expect(nav.getByRole('link', { name: title })).toBeInViewport()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})

test('appearance follows the OS, stays on the current page and persists explicit choices', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/#/settings')
  const root = page.locator('html')
  const system = page.getByRole('radio', { name: 'System' })
  await expect(system).toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveCSS('color-scheme', 'dark')
  const toggle = page.getByRole('button', { name: 'Switch to light appearance' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Switch to dark appearance' })).toBeFocused()
  await expect(page.getByRole('radio', { name: 'Light' })).toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'light')
  await expect(page).toHaveURL(/#\/settings$/)

  await page.getByRole('radio', { name: 'Dark' }).check()
  await page.emulateMedia({ colorScheme: 'light' })
  await page.reload()
  await expect(page.getByRole('radio', { name: 'Dark' })).toBeChecked()
  await expect(root).toHaveCSS('color-scheme', 'dark')
  await system.check()
  await expect(root).toHaveCSS('color-scheme', 'light')
  await page.reload()
  await expect(system).toBeChecked()
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveCSS('color-scheme', 'dark')
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['moneywise:device:v1'])
})

test('boot applies stored appearance even if the app bundle never loads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript(() => localStorage.setItem('moneywise:device:v1', '{"theme":"dark"}'))
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(0)
})

test('invalid preference falls back to System', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => localStorage.setItem('moneywise:device:v1', '{"theme":"sepia"}'))
  await page.goto('/#/settings')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await expect(page.getByRole('radio', { name: 'System' })).toBeChecked()
})

test('appearance remains usable when storage is denied', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage disabled for test.', 'SecurityError') },
    })
  })
  await page.goto('/#/settings')
  await expect(page.getByRole('radio', { name: 'System' })).toBeChecked()
  await page.getByRole('radio', { name: 'Dark' }).check()
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await expect(page.getByRole('status')).toHaveText(
    'Appearance changed for this tab. Your browser could not save it.',
  )
})
