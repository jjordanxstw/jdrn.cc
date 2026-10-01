// Renders public/og.png (1200×630) with the site's real fonts and the 1-bit sculpture,
// using the Playwright Chromium already installed for the test suite.
//
// Usage: npm run assets:og

import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const font = async (path) =>
  `data:font/woff2;base64,${(await readFile(`node_modules/${path}`)).toString('base64')}`
const serif = await font('@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')
const mono = await font(
  '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
)
const sculpture = `data:image/png;base64,${(await readFile('public/sculpture/victory-1bit.png')).toString('base64')}`

const html = `<!doctype html>
<html><head><style>
  @font-face { font-family: OgSerif; src: url(${serif}) format('woff2'); font-weight: 200 800; }
  @font-face { font-family: OgMono; src: url(${mono}) format('woff2'); font-weight: 100 800; }
  html, body { margin: 0; }
  body { width: 1200px; height: 630px; background: #fafaf9; color: #000; position: relative; overflow: hidden; }
  .name { position: absolute; left: 72px; top: 64px; font: 600 26px OgSerif; }
  .line { position: absolute; left: 72px; top: 170px; width: 600px; font: 400 50px/1.14 OgSerif; letter-spacing: -0.018em; }
  .meta { position: absolute; left: 72px; bottom: 64px; font: 400 18px OgMono; color: #5c5c5c; }
  img { position: absolute; right: 40px; bottom: 0; width: 405px; height: 540px; image-rendering: pixelated; }
</style></head><body>
  <div class="name">Suttawit Kaewmuangfang</div>
  <div class="line">Full-stack engineer for the parts of a product that can’t be wrong.</div>
  <div class="meta">jdrn.cc  /  Software Engineer, Bangkok</div>
  <img src="${sculpture}" alt="">
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => globalThis.document.fonts.ready)
await page.screenshot({ path: 'public/og.png' })
await browser.close()
console.log('public/og.png written')
