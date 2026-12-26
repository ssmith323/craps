import { expect, Page, test } from '@playwright/test'

const startBlackjack = async (page: Page, startingMoney = 1250) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill(String(startingMoney))
  await page.getByRole('button', { name: 'Play Black Jack' }).click()
}

test('blackjack shows deal and requires a bet before dealing', async ({
  page,
}) => {
  await startBlackjack(page)

  await expect(page).toHaveURL(/\/blackjack/)
  await expect(page.getByText('Player balance')).toBeVisible()
  await expect(page.getByText('$1,250')).toBeVisible()

  await page.getByRole('button', { name: 'Deal' }).click()
  await expect(page.getByText('Place a bet before dealing')).toBeVisible()
})

test('action bar can switch from blackjack to craps', async ({ page }) => {
  await startBlackjack(page)

  await page.getByLabel('Switch table').selectOption('/craps')
  await expect(page).toHaveURL(/\/craps/)
  await expect(page.getByRole('button', { name: 'Roll dice' })).toBeVisible()
})

test('placing a blackjack bet enables hit and stand', async ({ page }) => {
  await startBlackjack(page)

  const chip = page.getByRole('button', { name: /1 chip/i }).first()
  const betArea = page.locator('div.relative.border.border-white.h-4.w-full')
  await chip.dragTo(betArea)

  await expect(page.getByRole('button', { name: /1 chip/i })).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Bet 1' })).toBeVisible()
  await expect(page.getByText('$1,249')).toBeVisible()
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: 'Deal' }).click()
  await expect(page.getByRole('button', { name: 'Hit' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Stand' })).toBeVisible()
})

test('splitting a matching pair creates two playable hands', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill('1250')
  await page.evaluate(() => {
    Math.random = () => 0.72
  })
  await page.getByRole('button', { name: 'Play Black Jack' }).click()
  await expect(page).toHaveURL(/\/blackjack/)

  const chip = page.getByRole('button', { name: /1 chip/i }).first()
  const betArea = page.locator('div.relative.border.border-white.h-4.w-full')
  await chip.dragTo(betArea)
  await page.waitForTimeout(500)

  await page.getByRole('button', { name: 'Deal' }).click()
  await expect(page.getByRole('button', { name: 'Split' })).toBeVisible()
  await page.getByRole('button', { name: 'Split' }).click()

  await expect(page.getByText('$1,248')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Hit' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Stand' })).toBeVisible()
  await expect(page.getByLabel(/Player score/)).toHaveCount(2)
})

test('double down doubles the wager and deals exactly one card', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByLabel('Starting Money').fill('1250')
  await page.evaluate(() => {
    Math.random = () => 0.72
  })
  await page.getByRole('button', { name: 'Play Black Jack' }).click()
  await expect(page).toHaveURL(/\/blackjack/)

  const chip = page.getByRole('button', { name: /1 chip/i }).first()
  const betArea = page.locator('div.relative.border.border-white.h-4.w-full')
  await chip.dragTo(betArea)
  await page.waitForTimeout(500)

  await page.getByRole('button', { name: 'Deal' }).click()
  await expect(
    page.getByRole('button', { name: 'Double down' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Double down' }).click()

  await expect(page.getByText('$1,248')).toBeVisible()
  await expect(
    page.locator('[aria-label="Player hand"] [data-testid="playing-card"]'),
  ).toHaveCount(3)
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible()
})
