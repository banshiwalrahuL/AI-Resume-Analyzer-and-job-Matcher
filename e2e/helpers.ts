import { expect, type Page } from '@playwright/test'

/** Navigate and wait until the page heading is visible and no loading placeholders remain. */
export async function openPage(page: Page, route: string) {
  await page.goto(route)
  await expect(page.locator('h1').first()).toBeVisible({ timeout: 60_000 })
  await expect(page.locator('[role="status"][aria-label^="Loading"]')).toHaveCount(0, { timeout: 30_000 })
  // Let entrance animations settle so measurements are stable.
  await page.waitForTimeout(600)
}
