/* global localStorage, scrollTo */
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdtemp, mkdir, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const root = 'docs/qa/m72'
const provisionalVideos = await mkdtemp(join(tmpdir(), 'moneywise-motion-'))
const url = 'http://127.0.0.1:4193/'
const server = await preview({ preview: { host: '127.0.0.1', port: 4193, strictPort: true } })
const browser = await chromium.launch()
const seed = await readFile('e2e/fictional-m71.json', 'utf8')
const size = { width: 390, height: 844 }
await mkdir(root + '/after', { recursive: true })

async function capture(reducedMotion) {
  const context = await browser.newContext({ viewport: size, hasTouch: true, reducedMotion, serviceWorkers: 'block',
    locale: 'en-IN', timezoneId: 'Asia/Kolkata', recordVideo: { dir: provisionalVideos, size } })
  try {
    await context.route('**/*', route => route.request().url().startsWith(url) ? route.continue() : route.abort())
    const page = await context.newPage()
    page.setDefaultTimeout(7000)
    await page.addInitScript(seed => {
      const key = 'moneywise:workspace:normal:v1'
      if (!localStorage.getItem(key)) localStorage.setItem(key, seed)
    }, seed)
    await page.clock.install({ time: new Date('2026-12-13T06:30:00Z') })
    const button = (name, scope = page) => scope.getByRole('button', { name, exact: true })
    const link = name => page.getByRole('link', { name, exact: true })
    const shot = async (state, selector) => {
      await page.locator(selector).waitFor()
      await page.waitForTimeout(830)
      if (reducedMotion === 'no-preference') await page.screenshot({ path: root + '/after/' + state + '-390-light-view.png' })
    }
    await page.goto(url + '#/plan')
    await button('Edit goal').click()
    await page.getByLabel('Target amount (₹)', { exact: true }).fill('450')
    await button('Save changes').click()
    await page.getByText('₹50 to go', { exact: true }).waitFor()
    await button('Quick Add').tap()
    await button('Received').tap()
    for (const digit of ['1', '0', '0']) await button(digit).tap()
    await button('Pocket money').tap()
    await button('Save ₹100').tap()
    await shot('money-received', '.toast')
    await button('Save toward Headphones').click()
    await page.getByLabel('Amount (₹)', { exact: true }).fill('50')
    await button('Add to savings', page.locator('dialog')).click()
    await shot('target-reached', '.celebration')
    await button('Continue').click()
    await link('Complete in My goals').click()
    await button('Complete goal').click()
    await shot('completion-confirm', 'dialog[open]')
    await button('Confirm').click()
    await shot('completion-celebration', '.celebration')
    await button('Continue').click()
    await shot('collection', '.completed')
    await link('Plan').click()
    await page.evaluate(() => scrollTo(0, 350))
    await page.waitForTimeout(450)
    await link('Review').click()
    await page.getByRole('heading', { name: 'Review', exact: true }).waitFor()
    await link('My progress').click()
    await page.getByText('Review and learn', { exact: true }).click()
    await button('Higher').click()
    await shot('level-up', '.celebration')
    await button('Continue').click()
    const video = page.video()
    await context.close()
    await video.saveAs(root + '/' + (reducedMotion === 'reduce' ? 'reduced' : 'normal') + '-motion.webm')
  } finally { await context.close() }
}

try {
  for (const setting of ['no-preference', 'reduce']) await capture(setting)
  const context = await browser.newContext({ viewport: size, reducedMotion: 'reduce', serviceWorkers: 'block', timezoneId: 'Asia/Kolkata' })
  try {
    const page = await context.newPage()
    await page.goto(url)
    await page.getByRole('heading', { name: 'Home', exact: true }).waitFor()
    await page.screenshot({ path: root + '/after/empty-home-390-light-view.png' })
    await page.getByRole('link', { name: 'History', exact: true }).click()
    await page.getByText('No transactions', { exact: true }).waitFor()
    await page.screenshot({ path: root + '/after/empty-history-390-light-view.png' })
  } finally { await context.close() }
} finally {
  await browser.close()
  await server.close()
}
