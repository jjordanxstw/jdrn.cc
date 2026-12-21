// Renders the résumé (A4, two pages, real text for ATS parsers) with the site's fonts, using the
// Playwright Chromium already installed for the test suite. The content lives in this file; notes
// on why it reads this way are in docs/redesign/resume-new.md.
//
// Two copies:
//   public/resume.pdf                 linked from the site, no phone number
//   private/resume-with-phone.pdf     for direct applications (gitignored), written only when
//                                     .env.local sets RESUME_PHONE="+66 ..."
// The phone number is never committed.
//
// Usage: npm run assets:resume
//        npm run assets:resume -- --png out.png   (also writes a preview of the public copy)

/* global document -- page.evaluate callbacks run in the browser */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { chromium } from '@playwright/test'

const resume = {
  name: 'Suttawit Kaewmuangfang',
  title: 'Software Engineer (Full-stack)',
  contact: [
    { text: 'Bangkok, Thailand' },
    { text: 'contact@jdrn.cc', href: 'mailto:contact@jdrn.cc' },
    { text: 'jdrn.cc', href: 'https://jdrn.cc' },
    { text: 'github.com/jjordanxstw', href: 'https://github.com/jjordanxstw' },
    { text: 'linkedin.com/in/jjordanxstw', href: 'https://www.linkedin.com/in/jjordanxstw' },
  ],
  summary:
    'Full-stack software engineer, mostly on the backend: APIs, PostgreSQL, auth, payments and data sync, in TypeScript with NestJS, Hono and Next.js. My open-source projects add Go, Rust, C and Python.',
  experience: [
    {
      role: 'Software Engineer',
      org: 'SolveServe Group, Bangkok',
      dates: 'Dec 2025 – Present',
      note: 'Part-time while completing my degree; full-time since Aug 2026',
      points: [
        'Designed and built the backend and CI/CD for a client’s mobile app, moving a Firebase prototype to a NestJS + PostgreSQL monorepo with CI-gated deploys to staging and production.',
        'One of three engineers on the company’s real-time 3D avatar product: integrated a third-party AI 3D-model generation API end to end, with a PostgreSQL job queue that retries and refunds failed jobs, and rebuilt the web app to a new design.',
        'Hardened the same product’s API (ownership checks, Redis rate limits, CSP, cookie sessions with rotating refresh tokens) and moved its pricing plans into a database table synced with **Stripe**.',
        'On the company’s online course platform, built checkout (Stripe, cards, bank transfer), a voice tutor that answers from lesson content and cites its sources, and coding exercises graded in a WebAssembly sandbox.',
        'Also prototyped webcam motion capture for the avatars, and built most of a private hospital’s bilingual WordPress site.',
      ],
    },
    {
      role: 'Backend Developer Intern',
      org: 'Stream I.T. Consulting, Bangkok',
      dates: 'May 2026 – Jul 2026',
      points: [
        'Built REST endpoints and Oracle DB migrations in NestJS for a Thai government regulator’s system, across 4 of the project’s 5 sprints.',
      ],
    },
    {
      role: 'Frontend Developer Intern',
      org: 'Index Living Mall, Bangkok',
      dates: 'May 2024 – Jul 2024',
      points: [
        'Built an internal React calendar app to replace spreadsheet-based staff scheduling.',
      ],
    },
  ],
  projects: [
    {
      role: 'ARTHEN',
      org: 'Commerce platform for my streetwear label (co-founder, solo engineer)',
      dates: '2026',
      note: 'TypeScript, Hono on Cloudflare Workers, Next.js, PostgreSQL + Drizzle',
      points: [
        'Designed and built the storefront, admin and API solo in two weeks; it runs in production behind a holding page until the first drop.',
        'Prevented overselling at the **database level** with single conditional SQL statements: 50 concurrent claims at a quota of 10, and 200 reservations at a stock of 10, succeed exactly 10 times each.',
        'Kept business rules in a framework-free core with boundaries enforced by a test, and kept it on free tiers (the expiry cron no longer wakes the database 288 times a day).',
      ],
    },
    {
      role: 'Meducation',
      org: 'Private study portal for medical students (solo)',
      dates: '2026',
      note: 'NestJS, Next.js, Supabase PostgreSQL, pnpm monorepo',
      points: [
        'Built and maintain a students-only portal at a Thai medical school, used by **233 student accounts**, with 682 lectures across 24 subjects, on free tiers.',
        'Three apps share one contracts package for types and error codes; students sign in with OAuth, admins with JWT, rotating refresh tokens and a single active session.',
      ],
    },
    {
      role: 'fieldsync',
      org: 'Offline-first sync for mobile health clinics (solo, open source)',
      href: 'https://github.com/jjordanxstw/fieldsync',
      dates: '2026',
      note: 'Go, PostgreSQL, React Native (Expo), SQLite, Docker',
      points: [
        'Designed a sync protocol with a conflict policy per field, so concurrent offline edits to a patient’s allergies go to a person for review instead of being overwritten.',
        'Seeded simulations with lost and duplicated messages and skewed clocks check that every device converges (20 seeds in CI); k6 load tests reach **190 sync cycles a second** for 50 devices on a laptop.',
        'Devices enroll with short-lived tokens; data is split per clinic and encrypted on the device.',
      ],
    },
    {
      role: 'motion-bridge',
      org: 'Animation files from text-to-motion output (solo, open source)',
      href: 'https://github.com/jjordanxstw/motion-bridge',
      dates: '2026',
      note: 'Rust, Python bindings, WebAssembly, three.js',
      points: [
        'Converts motion-model output to BVH and glTF from Rust, a CLI, Python and the browser; on 80 generated clips it is **about 60× faster** than the model’s own converter and more accurate on 78.',
        'Released v0.1.0 with CLI binaries for 5 platforms and Python wheels; CI checks every GLB with the Khronos glTF Validator.',
      ],
    },
    {
      role: 'tinyembed',
      org: 'Text-embedding inference in plain C (solo, open source)',
      href: 'https://github.com/jjordanxstw/tinyembed',
      dates: '2026',
      note: 'C, CMake, SIMD, PyTorch for verification',
      points: [
        'Wrote the tokenizer, transformer encoder and int8 SIMD kernels from scratch; output matches PyTorch to **within 2e-7**, with prebuilt libraries for Linux, macOS and Windows.',
        'The int8 path is 1.6× faster than float32; the published benchmarks also show where ONNX Runtime is still faster.',
      ],
    },
    {
      role: 'thai-codeswitch-asr',
      org: 'Speech recognition for Thai-English code-switching (solo, open source)',
      href: 'https://github.com/jjordanxstw/thai-codeswitch-asr',
      dates: '2026',
      note: 'Python, PyTorch, Hugging Face, Whisper',
      points: [
        'Built metrics, an evaluation harness and LoRA fine-tuning for mixed Thai-English speech, and benchmarked 7 Whisper models: the most accurate keeps only 41.5% of English words in English.',
        'Every result traces to a committed config, and reports give 95% intervals that resample whole speakers.',
      ],
    },
  ],
  education: [
    {
      role: 'Chulalongkorn University',
      org: 'B.Eng. Computer Engineering and Digital Technology',
      dates: '2023 – 2026',
      note: 'Degree completed; commencement pending',
      points: [
        '**Thailand Olympiad in Informatics (TOI) Camp 2**: selected for the national algorithms and data-structures training camp (May – Jun 2022).',
      ],
    },
  ],
  skills: [
    ['Languages', 'TypeScript, JavaScript, SQL, Python, Go, Rust, C'],
    ['Frontend & mobile', 'React, Next.js, React Native (Expo), Tailwind CSS, Three.js'],
    ['Backend', 'Node.js, NestJS, Hono, REST APIs, Zod, OAuth / JWT, Stripe'],
    ['Data', 'PostgreSQL, Redis, SQLite, Prisma, Drizzle, Supabase'],
    ['ML', 'PyTorch, Hugging Face Transformers, LoRA fine-tuning, OpenAI API'],
    ['Infrastructure', 'Docker, GitHub Actions (CI/CD), Cloudflare Workers, Vercel'],
    ['Testing', 'Vitest, Jest, Playwright, pytest, k6'],
  ],
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

const entry = (e) => `
  <article class="entry">
    <div class="line">
      <h3><strong>${esc(e.role)}</strong>, ${esc(e.org)}${
        e.href
          ? ` <a class="repo" href="${e.href}">${esc(e.href.replace(/^https:\/\//, ''))}</a>`
          : ''
      }</h3>
      <span class="dates">${esc(e.dates)}</span>
    </div>
    ${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}
    <ul>${e.points.map((p) => `<li>${rich(p)}</li>`).join('')}</ul>
  </article>`

const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`

const font = async (path) =>
  `data:font/woff2;base64,${(await readFile(`node_modules/${path}`)).toString('base64')}`
const sans = await font('@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')

// At most two A4 pages; the script fails if the content needs a third.
const PAGES = 2
// Page margins in mm, shared by @page and the overflow check below.
const MARGIN = { y: 11, x: 13 }
const mmToPx = (mm) => Math.floor((mm * 96) / 25.4)

const html = (contact) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(resume.name)} – Résumé</title>
<style>
  @font-face { font-family: ResumeSans; src: url(${sans}) format('woff2'); font-weight: 100 900; }
  @page { size: A4; margin: ${MARGIN.y}mm ${MARGIN.x}mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body { font: 400 9.8pt/1.4 ResumeSans, sans-serif; color: #000; font-variant-numeric: tabular-nums; }
  a { color: inherit; text-decoration: none; }
  strong { font-weight: 620; }
  header h1 { font-size: 20pt; line-height: 1.1; font-weight: 650; letter-spacing: -0.02em; margin: 0; }
  header .title { font-size: 10.5pt; font-weight: 520; margin: 1.5pt 0 0; }
  header .contact { margin: 4pt 0 0; color: #333; font-size: 8.8pt; }
  header .contact span + span::before { content: '|'; margin: 0 5pt; color: #999; }
  .summary { margin: 7pt 0 0; }
  section { margin-top: 11pt; }
  h2 { font-size: 8.4pt; font-weight: 620; letter-spacing: 0.1em; text-transform: uppercase;
       border-bottom: 0.75pt solid #000; padding-bottom: 1.5pt; margin: 0 0 4pt; }
  .entry { margin-top: 6.5pt; break-inside: avoid; }
  .repo { color: #333; font-size: 8.6pt; white-space: nowrap; }
  h2 { break-after: avoid; }
  .entry:first-of-type { margin-top: 0; }
  .line { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
  h3 { font-size: 9.8pt; font-weight: 400; margin: 0; }
  .dates { white-space: nowrap; font-weight: 520; }
  .note { margin: 0.5pt 0 0; color: #333; font-style: italic; }
  ul { margin: 2pt 0 0; padding-left: 11pt; }
  li { margin: 1pt 0 0; padding-left: 1pt; }
  li::marker { font-size: 0.8em; }
  .skills { margin: 0; display: grid; grid-template-columns: max-content 1fr; gap: 1.5pt 9pt; }
  .skills dt { font-weight: 620; }
  .skills dd { margin: 0; }
</style></head><body>
  <header>
    <h1>${esc(resume.name)}</h1>
    <p class="title">${esc(resume.title)}</p>
    <p class="contact">${contact
      .map((c) => `<span>${c.href ? `<a href="${c.href}">${esc(c.text)}</a>` : esc(c.text)}</span>`)
      .join('')}</p>
  </header>
  <p class="summary">${esc(resume.summary)}</p>
  ${section('Experience', resume.experience.map(entry).join(''))}
  ${section('Projects', resume.projects.map(entry).join(''))}
  ${section('Education', resume.education.map(entry).join(''))}
  ${section(
    'Skills',
    `<dl class="skills">${resume.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`,
  )}
</body></html>`

try {
  process.loadEnvFile('.env.local')
} catch {
  // No .env.local: write the public copy only.
}
const phone = process.env.RESUME_PHONE?.trim()

const browser = await chromium.launch()
const page = await browser.newPage()

async function render(contact, out) {
  await page.emulateMedia({ media: 'screen' })
  await page.setContent(html(contact), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true })

  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length
  if (pages > PAGES) {
    // The printable area: A4 (210mm × 297mm) minus the @page margins.
    const width = mmToPx(210 - 2 * MARGIN.x)
    const limit = mmToPx(297 - 2 * MARGIN.y)
    await page.emulateMedia({ media: 'print' })
    await page.setViewportSize({ width, height: limit })
    const height = await page.evaluate(() => document.body.scrollHeight)
    throw new Error(
      `${out} must fit on ${PAGES} pages, but it renders to ${pages} (${height}px for ${limit}px a page). Shorten it.`,
    )
  }
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, pdf)
  console.log(`${out} written (${(pdf.length / 1024).toFixed(0)} KB, ${pages} pages)`)
}

try {
  if (phone) {
    const withPhone = [...resume.contact]
    withPhone.splice(2, 0, { text: phone, href: `tel:${phone.replace(/[^+\d]/g, '')}` })
    await render(withPhone, 'private/resume-with-phone.pdf')
  } else {
    console.log('RESUME_PHONE is not set in .env.local: skipping the copy with a phone number')
  }
  await render(resume.contact, 'public/resume.pdf')

  const pngAt = process.argv.indexOf('--png')
  if (pngAt !== -1) {
    await page.emulateMedia({ media: 'print' })
    await page.setViewportSize({ width: 794, height: 1123 })
    await page.addStyleTag({ content: `body { padding: ${MARGIN.y}mm ${MARGIN.x}mm; }` })
    await page.screenshot({ path: process.argv[pngAt + 1], fullPage: true })
  }
} finally {
  await browser.close()
}
