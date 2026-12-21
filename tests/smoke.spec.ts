import { expect, test } from '@playwright/test'

const routes = [
  '/',
  '/about',
  '/work/arthen',
  '/work/meducation',
  '/work/fieldsync',
  '/work/motion-bridge',
  '/work/tinyembed',
  '/work/thai-codeswitch-asr',
]

for (const route of routes) {
  test(`${route} renders without console errors or horizontal scroll`, async ({ page }) => {
    const errors: string[] = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(e.message))
    const res = await page.goto(route)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await page.setViewportSize({ width: 360, height: 800 })
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })
}

test('unknown routes serve the 404 page', async ({ page }) => {
  const res = await page.goto('/does-not-exist')
  expect(res?.status()).toBe(404)
  await expect(page.locator('h1')).toContainText('doesn')
})

test('every internal link resolves', async ({ page, request }) => {
  const seen = new Set<string>()
  for (const route of routes) {
    await page.goto(route)
    const hrefs = await page.$$eval('a[href^="/"]', (as) =>
      as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!.split('#')[0] || '/'),
    )
    hrefs.forEach((h) => seen.add(h))
  }
  for (const href of seen) {
    const res = await request.get(href)
    expect(res.status(), href).toBe(200)
  }
})
