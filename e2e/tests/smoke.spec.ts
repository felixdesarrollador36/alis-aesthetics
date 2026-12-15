import { test, expect } from '@playwright/test'

test('home loads and language switch works', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Best Version|mejor versión/i)
  await page.getByRole('button', { name: 'ES' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/mejor versión/i)
})

test('services catalog route', async ({ page }) => {
  await page.goto('/services')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('checkout euro facial form', async ({ page }) => {
  await page.goto('/checkout/euro-facial')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})