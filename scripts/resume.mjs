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
    'Full-stack software engineer working mostly on the backend: APIs, PostgreSQL, sign-in, payments and data sync. TypeScript with NestJS, Hono and Next.js at work, deployed with Docker, Cloudflare Workers and Vercel. In my own open-source projects I also write Go, Rust, C and Python: offline-first sync, 3D animation formats, text embeddings and Thai speech recognition.',
  experience: [
    {
      role: 'Software Engineer',
      org: 'SolveServe Group, Bangkok',
      dates: 'Dec 2025 – Present',
      note: 'Part-time while completing my degree; full-time since Aug 2026',
      points: [
        'Designed the architecture and built the backend and CI/CD for a client’s mobile app: moved a Firebase prototype to a NestJS, Prisma and PostgreSQL/PostGIS monorepo with a shared ts-rest contract and CI-gated Docker deploys to staging and production.',
        'One of three engineers on the company’s real-time 3D avatar product. Integrated a third-party AI 3D-model generation API end to end, from signed webhooks to the generator UI, with a PostgreSQL job queue (FOR UPDATE SKIP LOCKED, 5-minute leases, up to 4 retries, and the user’s tokens refunded when a job fails), and rebuilt the web app and landing site to a new design.',
        'On the same product, moved pricing plans from code into a database table synced with **Stripe**, and hardened the API: role and ownership checks, chat tickets instead of login tokens in URLs, Redis rate limits, a nonce-based CSP, upload limits, and cookie sessions with rotating refresh tokens.',
        'On the company’s online course platform (NestJS, Next.js, Drizzle, PostgreSQL with pgvector), built checkout with Stripe, card payments through a Thai provider and bank-transfer slips; a voice tutor on the OpenAI API that answers from lesson content and cites the lessons it used; video transcoding with FFmpeg; and coding exercises graded in a WebAssembly sandbox.',
        'Added an air-conditioning service module to an ERPNext proof of concept for a client: service jobs, billing and Thai tax invoices, in Python on Frappe with a React and Mantine front end.',
        'Prototyped low-cost webcam motion capture for the avatars (a second camera for depth), good enough for simple clips such as idle and talking. Set up and built most of a private hospital’s bilingual WordPress site, with CI that lints every push and builds the exact zip that ships.',
      ],
    },
    {
      role: 'Backend Developer Intern',
      org: 'Stream I.T. Consulting, Bangkok',
      dates: 'May 2026 – Jul 2026',
      points: [
        'Built REST endpoints and Oracle DB migrations in NestJS from Figma designs, on a system for a Thai government regulator, across 4 of the project’s 5 sprints.',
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
      note: 'TypeScript, Hono on Cloudflare Workers, Next.js 16, PostgreSQL + Drizzle, Turborepo',
      points: [
        'Designed and built the platform (storefront, admin and API) solo in two weeks. It runs in production behind a holding page while the first product samples are made.',
        'Prevented overselling of limited drops at the **database level**: every stock and quota change is a single conditional SQL statement. Tests firing 50 concurrent claims at a quota of 10, and 200 concurrent reservations at a stock of 10, succeed exactly 10 times each.',
        'Kept business rules in a framework-free core (money, pricing, order state machine, payment-provider interface) with layer boundaries enforced by a test. Adding card payments is one new provider with no order-logic changes.',
        'Designed for free-tier infrastructure: a KV watermark stopped the 5-minute expiry cron from waking the database 288 times a day, and a closed shop serves every request without a single query.',
      ],
    },
    {
      role: 'Meducation',
      org: 'Private study portal for medical students (solo)',
      dates: '2026',
      note: 'NestJS, Next.js, Refine, Supabase PostgreSQL, pnpm monorepo',
      points: [
        'Built and maintain a students-only portal for sharing exam-prep resources at a Thai medical school, used by **233 student accounts** and holding 682 lectures across 24 subjects.',
        'Designed 3 apps (student web, admin and API) on one shared contracts package for types and error codes, so the front ends and API can’t drift apart silently.',
        'Implemented two auth models for two threat levels: OAuth for students, and JWT with rotating refresh tokens and a single active session for admins. Runs on free tiers (Supabase, Render, Vercel) through exam-season peaks.',
      ],
    },
    {
      role: 'fieldsync',
      org: 'Offline-first sync for mobile health clinics (solo, open source)',
      href: 'https://github.com/jjordanxstw/fieldsync',
      dates: '2026',
      note: 'Go, PostgreSQL (pgx), React Native (Expo), SQLite + SQLCipher, Docker Compose, Caddy, OpenTelemetry, k6',
      points: [
        'Designed a change-based sync protocol with a conflict policy per field (last writer wins by hybrid logical clock, add-wins sets, review required), so concurrent edits to a patient’s allergies go to a person instead of being overwritten.',
        'Checked convergence with seeded simulations against the real server and PostgreSQL: clocks up to 4 minutes apart, 15% of requests and responses lost, 10% of pushes delivered twice. CI runs 20 seeds on every change.',
        'Load-tested with k6: **190 sync cycles a second** (761 mutations) for 50 devices, 107 ms median, on a laptop. Compressed responses cut a 2,000-patient first sync over 2G from 28.8 s to 7.5 s.',
        'Added device enrollment with short-lived tokens, per-clinic tenancy, an encrypted device database, HTTPS through Caddy, rate limits and OpenTelemetry tracing.',
      ],
    },
    {
      role: 'motion-bridge',
      org: 'Animation files from text-to-motion output (solo, open source)',
      href: 'https://github.com/jjordanxstw/motion-bridge',
      dates: '2026',
      note: 'Rust, PyO3 + maturin, WebAssembly (wasm-bindgen), three.js, GitHub Pages',
      points: [
        'Converts SMPL parameters and joint positions into BVH and glTF/GLB from Rust, a CLI, Python and a browser previewer. Released v0.1.0 with CLI binaries for 5 platforms and Python wheels; CI checks output with the Khronos glTF Validator.',
        'Recovered joint rotations from positions with inverse kinematics (closed-form least-squares fit, swing-twist with hinge axes). On 80 clips generated by MoMask it is **about 60× faster** than MoMask’s converter and closer to the input on 78 (median error 4.9 mm vs 18.4 mm).',
      ],
    },
    {
      role: 'tinyembed',
      org: 'Text-embedding inference in plain C (solo, open source)',
      href: 'https://github.com/jjordanxstw/tinyembed',
      dates: '2026',
      note: 'C11, CMake, SIMD (AVX2, AVX-VNNI, NEON), Python exporter, PyTorch, ONNX Runtime',
      points: [
        'Wrote the SentencePiece tokenizer, transformer encoder and pooling from scratch for multilingual-e5-small. Token IDs match Hugging Face exactly and embeddings match PyTorch to **within 2e-7**.',
        'Added int8 quantization with run-time selected SIMD kernels that give bit-identical results on every CPU: 1.6× faster than float32 (ONNX Runtime’s int8 model is still about 2× faster on one thread, reported alongside).',
        'Released v0.2.0 with static and shared libraries for Linux, macOS and Windows, a CMake package, and Go (cgo) and Python (ctypes) examples run in CI.',
      ],
    },
    {
      role: 'thai-codeswitch-asr',
      org: 'Speech recognition for Thai-English code-switching (solo, open source)',
      href: 'https://github.com/jjordanxstw/thai-codeswitch-asr',
      dates: '2026',
      note: 'Python, PyTorch, Transformers, PEFT (LoRA), Whisper, Hugging Face Hub, uv',
      points: [
        'Built metrics for mixed Thai-English speech (mixed error rate, English-term recall by English density), an evaluation harness that records every run’s config, commit and data versions, LoRA fine-tuning and an HTTP transcription example, with 1,020 tests.',
        'Benchmarked 7 open Whisper models on 645 public clips with speaker-level bootstrap intervals: the model with the lowest error rate keeps only 41.5% of English words in English, against about 58% for the other large models.',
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
    ['Languages', 'TypeScript, JavaScript, SQL, Go, Rust, C, Python, C++, PHP'],
    [
      'Frontend & mobile',
      'React, Next.js, React Native (Expo), Vite, Tailwind CSS, TanStack Query, Mantine, HeroUI, Three.js, Astro',
    ],
    [
      'Backend & APIs',
      'Node.js, NestJS, Hono, REST, ts-rest, Zod, Socket.IO, Better Auth, OAuth, JWT, Stripe, ERPNext / Frappe, WordPress, FFmpeg',
    ],
    [
      'Data',
      'PostgreSQL, PostGIS, pgvector, SQLite (SQLCipher), Redis, Prisma, Drizzle, pgx, Supabase, Neon, Oracle DB',
    ],
    [
      'AI & ML',
      'PyTorch, Hugging Face Transformers, PEFT (LoRA), Whisper, OpenAI API, retrieval with pgvector, ONNX Runtime, NumPy',
    ],
    [
      'Systems',
      'C11, SIMD (AVX2, AVX-VNNI, NEON), int8 quantization, CMake, WebAssembly (wasm-bindgen), PyO3, cgo',
    ],
    [
      'Infrastructure',
      'Docker, Docker Compose, GitHub Actions (CI/CD), Dokploy, Cloudflare Workers (Hyperdrive, R2, KV), Vercel, Render, Caddy, OpenTelemetry, Jaeger, GitHub Pages, Turborepo, pnpm, uv',
    ],
    [
      'Testing & quality',
      'Vitest, Jest, Playwright, pytest, Hypothesis, fast-check, k6, simulation testing, Ruff, mypy, ESLint, Sentry, Git',
    ],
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
  body { font: 400 9.3pt/1.35 ResumeSans, sans-serif; color: #000; font-variant-numeric: tabular-nums; }
  a { color: inherit; text-decoration: none; }
  strong { font-weight: 620; }
  header h1 { font-size: 20pt; line-height: 1.1; font-weight: 650; letter-spacing: -0.02em; margin: 0; }
  header .title { font-size: 10.5pt; font-weight: 520; margin: 1.5pt 0 0; }
  header .contact { margin: 4pt 0 0; color: #333; font-size: 8.8pt; }
  header .contact span + span::before { content: '|'; margin: 0 5pt; color: #999; }
  .summary { margin: 7pt 0 0; }
  section { margin-top: 9pt; }
  h2 { font-size: 8.4pt; font-weight: 620; letter-spacing: 0.1em; text-transform: uppercase;
       border-bottom: 0.75pt solid #000; padding-bottom: 1.5pt; margin: 0 0 4pt; }
  .entry { margin-top: 5pt; break-inside: avoid; }
  .repo { color: #333; font-size: 8.6pt; white-space: nowrap; }
  h2 { break-after: avoid; }
  .entry:first-of-type { margin-top: 0; }
  .line { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
  h3 { font-size: 9.3pt; font-weight: 400; margin: 0; }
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
