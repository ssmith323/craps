import { expect, test } from '@playwright/test'

test('roulette accepts bets and spins repeatedly', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill('1250')
  await page.getByRole('button', { name: 'Play Roulette' }).click()

  await expect(page).toHaveURL(/\/roulette/)
  await expect(page.getByText('Player balance')).toBeVisible()
  await page.getByRole('button', { name: 'Straight 17' }).click()
  await expect(page.getByRole('button', { name: 'Straight 17, $25 bet' })).toBeVisible()

  await page.getByRole('button', { name: 'Spin' }).click()
  await expect(page.getByLabel(/Winning pocket/)).toBeVisible({ timeout: 3000 })

  await expect(page.getByRole('button', { name: 'Spin' })).toBeDisabled()
  await page.getByRole('button', { name: 'Straight 17' }).click()
  await expect(page.getByRole('button', { name: 'Spin' })).toBeEnabled()
  await page.getByRole('button', { name: 'Spin' }).click()
  await expect(page.getByLabel(/Winning pocket/)).toBeVisible({ timeout: 3000 })
})
