import { expect, test } from '@playwright/test'

test('Why notes show on case studies only, always visible', async ({ page }) => {
  for (const slug of [
    'arthen',
    'meducation',
    'fieldsync',
    'motion-bridge',
    'tinyembed',
    'thai-codeswitch-asr',
  ]) {
    await page.goto('/work/' + slug)
    const notes = page.locator('.note')
    expect(await notes.count()).toBeGreaterThan(0)
    await expect(notes.first()).toBeVisible()
  }
  for (const route of ['/', '/about']) {
    await page.goto(route)
    await expect(page.locator('.note')).toHaveCount(0)
  }
  await expect(page.getByRole('switch')).toHaveCount(0)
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
  // Two targets on purpose: the card (case study) and the live site's domain.
  await expect(card.getByRole('link')).toHaveCount(2)
  await expect(card.getByRole('link', { name: /ARTHEN case study/ })).toBeVisible()
  await expect(card.getByRole('link', { name: /arthencloth.com/ })).toHaveAttribute(
    'href',
    'https://arthencloth.com',
  )
  // A real click on the cover image (not the title) still navigates: the link covers the card.
  await card.scrollIntoViewIfNeeded()
  const box = await card.locator('.cover').boundingBox()
  if (!box) throw new Error('cover not rendered')
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page).toHaveURL(/\/work\/arthen$/)
})

test('open-source projects link to their repository', async ({ page }) => {
  for (const slug of ['fieldsync', 'tinyembed', 'thai-codeswitch-asr']) {
    await page.goto('/work/' + slug)
    const repo = 'https://github.com/jjordanxstw/' + slug
    await expect(page.getByRole('link', { name: /^View the source on GitHub/ })).toHaveAttribute(
      'href',
      repo,
    )
    await expect(
      page
        .locator('figure')
        .first()
        .getByRole('link', { name: 'github.com/jjordanxstw/' + slug }),
    ).toBeVisible()
  }
  await page.goto('/work/motion-bridge')
  await expect(
    page.getByRole('link', { name: /^Visit jjordanxstw.github.io\/motion-bridge/ }),
  ).toHaveAttribute('href', 'https://jjordanxstw.github.io/motion-bridge/')
  await expect(page.getByRole('link', { name: /^Source on GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/jjordanxstw/motion-bridge',
  )
})

test('live product links: case-study button and address bar', async ({ page }) => {
  const live = {
    arthen: 'https://arthencloth.com',
    meducation: 'https://medpi-edu.vercel.app',
  }
  for (const [slug, url] of Object.entries(live)) {
    await page.goto('/work/' + slug)
    const visit = page.getByRole('link', { name: /^Visit / })
    await expect(visit).toHaveAttribute('href', url)
    await expect(visit).toHaveAttribute('target', '_blank')
    await expect(
      page
        .locator('figure')
        .first()
        .getByRole('link', { name: new URL(url).host }),
    ).toBeVisible()
  }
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
