import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4181',
    browserName: 'chromium',
    launchOptions: process.env.COVERFLOW_CHROMIUM
      ? {
          executablePath: process.env.COVERFLOW_CHROMIUM,
          args: ['--no-sandbox'],
        }
      : undefined,
    viewport: { width: 1280, height: 900 },
  },
  webServer: {
    command:
      'npm run build && npm run start -- --hostname 127.0.0.1 --port 4181',
    url: 'http://127.0.0.1:4181',
    timeout: 180_000,
    reuseExistingServer: false,
  },
})
