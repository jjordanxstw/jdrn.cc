import { expect, test } from '@playwright/test'

test('notes switch toggles with click and the A key, and persists', async ({ page }) => {
  await page.goto('/')
  const notes = page.getByRole('switch', { name: 'Notes' })
  const note = page.locator('.note').first()
  await expect(note).toBeHidden()

  await notes.click()
  await expect(notes).toHaveAttribute('aria-checked', 'true')
  await expect(note).toBeVisible()

  await page.reload()
  await expect(page.locator('.note').first()).toBeVisible()

  await page.keyboard.press('a')
  await expect(page.locator('.note').first()).toBeHidden()
  await expect(notes).toHaveAttribute('aria-checked', 'false')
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

test('the whole project card is one link to its case study', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('#work article').first()
  await expect(card.getByRole('link')).toHaveCount(1)
  await expect(card.getByRole('link')).toHaveAccessibleName(/ARTHEN case study/)
  // A real click on the cover image (not the title) still navigates: the link covers the card.
  await card.scrollIntoViewIfNeeded()
  const box = await card.locator('.cover').boundingBox()
  if (!box) throw new Error('cover not rendered')
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page).toHaveURL(/\/work\/arthen$/)
})

test('stack filter narrows tools to one project', async ({ page }) => {
  await page.goto('/#stack')
  const status = page.locator('[data-filter-status]')
  const all = await page.locator('#stack .tool').count()
  await page.getByRole('button', { name: 'Stream I.T.', exact: true }).click()
  await expect(status).toContainText('used in Stream I.T.')
  const dimmed = await page.locator('#stack .tool[data-dim]').count()
  expect(dimmed).toBeGreaterThan(0)
  expect(dimmed).toBeLessThan(all)
  await expect(page.locator('#stack .tool:not([data-dim])', { hasText: 'Oracle DB' })).toHaveCount(
    1,
  )
  await page.getByRole('button', { name: 'All', exact: true }).click()
  await expect(page.locator('#stack .tool[data-dim]')).toHaveCount(0)
})

test('screenshots open in a lightbox and close with Escape', async ({ page }) => {
  await page.goto('/work/arthen')
  await page.locator('[data-zoom]').first().click()
  const dialog = page.locator('dialog.lightbox')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('img')).toHaveJSProperty('complete', true)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('copy email puts the address on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('contact@jdrn.cc')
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
  await page.mouse.move(5, 300)
  await expect(frame).not.toHaveAttribute('data-active', '')
})

test('reduced motion shows the static sculpture immediately', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.locator('[data-loupe] img')).toBeVisible()
  await ctx.close()
})
