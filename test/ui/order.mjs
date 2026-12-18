import {expect} from '@playwright/test'

// Drive the demo's debounce and server delays without sleeping between clicks.
export async function openOrder(page, path = 'index.html?qty=9') {
  const start = new Date(2026, 0, 1)
  await page.clock.install({time: start})
  await page.clock.pauseAt(new Date(start.getTime() + 1000))
  await page.goto(new URL('../../dist/' + path, import.meta.url).href)
  await expect(page.locator('#order')).toBeVisible()
}

export async function advanceToResult(page) {
  await page.clock.runFor(710)
  await expect(page.locator('#phase')).toHaveText(/^5 /)
  await page.clock.runFor(510)
  await expect(page.locator('#phase')).toHaveText(/^6 /)
}
