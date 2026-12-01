import { expect, test } from '@playwright/test'

// The dev server may run with VITE_DEV_AUTH_BYPASS=true (local preview); set E2E_AUTH_BYPASS=true to skip the gate test then.
test('protected routes redirect unauthenticated visitors to login', async ({ page }) => {
  test.skip(process.env.E2E_AUTH_BYPASS === 'true' || process.env.E2E_APP_PAGES === 'true', 'Auth bypass enabled on the dev server')
  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/login/)
})

test('landing route renders its main landmark and heading', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('main')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'Your Career Deserves More Than Just a Resume.' })).toBeVisible()
})

test('skip link is the first focusable element and targets main content', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeVisible()
})

test('landing navigation scrolls to the features section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Explore Features' }).click()
  await expect(page).toHaveURL(/#features$/)
  await expect(page.locator('#features')).toBeInViewport()
})

test('login form shows validation errors for empty input', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: 'Log in' }).click()
  await expect(page.getByText('Email is required')).toBeVisible()
  await expect(page.getByText('Password is required')).toBeVisible()
})

test('unknown routes show the not-found page', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
