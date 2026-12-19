import { defineConfig, devices } from '@playwright/test'

const previewURL = process.env.MONEYWISE_PREVIEW_URL

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: previewURL || 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices[previewURL ? 'Pixel 7' : 'Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices[previewURL ? 'iPhone 13' : 'Desktop Safari'] } },
  ],
  ...(!previewURL && { webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    timeout: 30_000,
  } }),
})
