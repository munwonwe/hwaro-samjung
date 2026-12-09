import {defineConfig} from '@playwright/test'

const liveOrigin = process.env.HWARO_TEST_ORIGIN
const origin = liveOrigin || 'http://127.0.0.1:4173'
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  use: {
    baseURL: origin,
    reducedMotion: 'reduce',
    launchOptions: process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {},
  },
  webServer: liveOrigin ? undefined : {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory .pages-test',
    url: origin,
  },
})
