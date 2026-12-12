import {defineConfig} from '@playwright/test'

export default defineConfig({
  testDir: './test/ui',
  use: {
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  }
})
