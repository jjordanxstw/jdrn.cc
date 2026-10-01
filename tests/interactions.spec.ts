import { expect, test } from '@playwright/test'

test('annotation mode toggles with the button and the A key, and persists', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: /why\?/i })
  const note = page.locator('.note').first()
  await expect(note).toBeHidden()

  await button.click()
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(note).toBeVisible()

  await page.reload()
  await expect(page.locator('.note').first()).toBeVisible()

  await page.keyboard.press('a')
  await expect(page.locator('.note').first()).toBeHidden()
})

test('theme toggle switches and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()
})

test('diagram steps through a flow', async ({ page }) => {
  await page.goto('/work/arthen')
  const figure = page.locator('[data-diagram]')
  await figure.getByRole('button', { name: 'Checkout' }).click()
  await expect(figure.locator('[data-step-count]')).toHaveText('1 / 4')
  await figure.getByRole('button', { name: 'Next step', exact: true }).click()
  await expect(figure.locator('[data-step-count]')).toHaveText('2 / 4')
  await expect(figure.locator('[data-node="core"]')).toHaveClass(/hot/)
  await figure.getByRole('button', { name: 'Show all' }).click()
  await expect(figure.locator('[data-stepper]')).toBeHidden()
})

test('sculpture develops in and the loupe draws on hover', async ({ page }) => {
  await page.goto('/')
  const frame = page.locator('[data-loupe]')
  await expect(frame).toHaveAttribute('data-done', '')
  await frame.hover({ position: { x: 180, y: 160 } })
  await expect(frame).toHaveAttribute('data-active', '')
  await page.mouse.move(400, 300)
  await expect(frame).not.toHaveAttribute('data-active', '')
})

test('reduced motion shows the static sculpture immediately', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.locator('[data-loupe] img')).toBeVisible()
  await ctx.close()
})
