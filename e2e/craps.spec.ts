import { expect, Page, test } from '@playwright/test'

const startCraps = async (page: Page, startingMoney = 1250) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill(String(startingMoney))
  await page.getByRole('button', { name: 'Go to Craps Table' }).click()
}

test('craps exposes balance and roll dice in the shared action bar', async ({
  page,
}) => {
  await startCraps(page)

  await expect(page).toHaveURL(/\/craps/)
  await expect(page.getByText('Player balance')).toBeVisible()
  await expect(page.getByText('$1,250')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Roll dice' })).toBeVisible()
})
