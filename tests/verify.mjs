/**
 * Visual + runtime verification (local Playwright — no MCP needed).
 * Screenshots land in tests/screenshots/ for manual review.
 * Usage: start `npm run preview` then `node tests/verify.mjs`.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE_URL || 'http://localhost:4173'
const OUT = 'tests/screenshots'
mkdirSync(OUT, { recursive: true })

const errors = []
function watch(page, tag) {
  page.on('pageerror', (e) => errors.push(`[${tag}] pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${tag}] console.error: ${m.text()}`)
  })
}

async function settle(page, ms) {
  await page.evaluate(() => (document.fonts ? document.fonts.ready : null))
  await page.waitForTimeout(ms)
}

const sectionTop = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s)
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : 0
  }, sel)

// Wheel-driven scroll so Lenis + ScrollTrigger + the 3D crossfade all engage.
async function scrollToY(page, target) {
  for (let i = 0; i < 90; i++) {
    const y = await page.evaluate(() => Math.round(window.scrollY))
    if (Math.abs(y - target) < 24) break
    const delta = Math.max(-700, Math.min(700, target - y))
    await page.mouse.wheel(0, delta)
    await page.waitForTimeout(110)
  }
  await page.waitForTimeout(900)
}

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot', name)
}

async function run() {
  const browser = await chromium.launch()

  // ---------- DESKTOP 1280x800 ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
    const page = await ctx.newPage()
    watch(page, 'desktop')
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await settle(page, 3200) // lazy 3D chunk + model fetch + meshopt decode + fade-in
    const canvases = await page.locator('canvas').count()
    console.log('desktop canvas count:', canvases)
    await shot(page, 'desktop-1-hero')

    await scrollToY(page, (await sectionTop(page, '#about')) + 40)
    await shot(page, 'desktop-2-about')
    await scrollToY(page, (await sectionTop(page, '#skills')) + 20)
    await shot(page, 'desktop-3-skills')

    const workTop = await sectionTop(page, '#work')
    await scrollToY(page, workTop + 30)
    await shot(page, 'desktop-4-work-pin-start')
    await scrollToY(page, workTop + 1500)
    await shot(page, 'desktop-5-work-scrub')

    await scrollToY(page, (await sectionTop(page, '#experience')) + 40)
    await shot(page, 'desktop-6-experience')
    await scrollToY(page, (await sectionTop(page, '#contact')) + 40)
    await shot(page, 'desktop-7-contact')

    // navbar smooth-scroll back to hero
    await page.click('.nav .wordmark')
    await page.waitForTimeout(2200)
    await shot(page, 'desktop-8-nav-back')
    await ctx.close()
  }

  // ---------- TABLET 768x1024 ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 } })
    const page = await ctx.newPage()
    watch(page, 'tablet')
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await settle(page, 2500)
    await shot(page, 'tablet-1-hero')
    await scrollToY(page, (await sectionTop(page, '#skills')) + 20)
    await shot(page, 'tablet-2-skills')
    await ctx.close()
  }

  // ---------- MOBILE 360x800 ----------
  {
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      isMobile: true,
      hasTouch: true,
    })
    const page = await ctx.newPage()
    watch(page, 'mobile')
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await settle(page, 2500)
    await shot(page, 'mobile-1-hero')

    await page.click('.burger')
    await page.waitForTimeout(900)
    await shot(page, 'mobile-2-menu-open')

    await page.click('#mobile-menu a[href="#work"]')
    await page.waitForTimeout(2200)
    await shot(page, 'mobile-3-after-work-nav')

    // native horizontal swipe of the gallery
    await page.evaluate(() => {
      const pin = document.querySelector('.gallery .pin')
      if (pin) pin.scrollLeft = pin.scrollWidth * 0.45
    })
    await page.waitForTimeout(800)
    await shot(page, 'mobile-4-gallery-swiped')
    await ctx.close()
  }

  // ---------- REDUCED MOTION (desktop) ----------
  {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    })
    const page = await ctx.newPage()
    watch(page, 'reduced')
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await settle(page, 1500)
    const canvases = await page.locator('canvas').count()
    console.log('reduced-motion canvas count (expect 0):', canvases)
    await shot(page, 'reduced-1-hero')
    // native scroll (Lenis disabled under reduced motion)
    for (const sel of ['#skills', '#work', '#contact']) {
      const y = await sectionTop(page, sel)
      await page.evaluate((yy) => window.scrollTo(0, yy), y + 20)
      await page.waitForTimeout(900)
      await shot(page, `reduced-${sel.slice(1)}`)
    }
    await ctx.close()
  }

  await browser.close()
  console.log('\n==== RUNTIME ERRORS ====')
  console.log(errors.length ? errors.join('\n') : 'none')
  console.log('ALL DONE')
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
