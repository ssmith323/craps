import { expect, test } from '@playwright/test'

test('slots accepts a wager and spins', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill('1250')
  await page.getByRole('button', { name: 'Play Slots' }).click()

  await expect(page).toHaveURL(/\/slots/)
  await expect(page.getByText('Player balance')).toBeVisible()
  await expect(page.getByText('Wager', { exact: false }).first()).toBeVisible()

  await page.getByRole('button', { name: '3 coins' }).click()
  await expect(page.getByText('Wager $3', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Spin', exact: true }).last().click()

  await expect(page.getByText(/No win|three|one cherry|two cherry/i).first()).toBeVisible({
    timeout: 4000,
  })
})
