import { test, expect } from '@playwright/test'

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('span.cards-remaining')).toHaveText('Cards remaining: 52')
})

test('draws a card on button click', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Draw Card' }).click()
  await expect(page.locator('span.cards-remaining')).toHaveText('Cards remaining: 51')
  const cards = page.locator('.card')
  await expect(cards.first()).toHaveClass(/empty/)
  await expect(cards.last()).not.toHaveClass(/empty/)
})
