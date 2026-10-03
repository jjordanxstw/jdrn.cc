# SUTTAWIT KAEWMUANGFANG

**Software Engineer (Full-stack)**
Bangkok, Thailand | contact@jdrn.cc | +66 65 461 2459 | jdrn.cc | github.com/jjordanxstw | linkedin.com/in/jjordanxstw

Full-stack engineer who works on the parts of a product that can't be wrong: orders, payments, auth
and the data underneath them. TypeScript end to end, PostgreSQL for anything that must stay correct,
edge runtimes for delivery.

---

## EXPERIENCE

**Software Engineer**, SolveServe Group, Bangkok  **Dec 2025 – Present**
*Part-time while completing my degree; full-time since Aug 2026*
- **Pookie Woofie** (dog-matching mobile app): own the backend, the monorepo architecture and the
  CI/CD. NestJS API with 22 feature modules over 36 Prisma models on PostgreSQL/PostGIS and Redis,
  shared with the Expo app and Next.js admin through one ts-rest contract.
- Moved image builds off the RAM-limited Dokploy server (builds were killed with exit code 137) into
  GitHub Actions: three gates (unit + coverage, API integration on real PostGIS/Redis with a
  migration-drift check, Playwright e2e), then registry images that Dokploy pulls via webhook.
- **Khavee AI** (real-time AI avatars): one of three engineers, across the Next.js client that renders
  and animates 3D VRM characters with Three.js and the backend APIs and migrations behind it.

**Backend Developer Intern**, Stream I.T. Consulting, Bangkok  **May 2026 – Jul 2026**
- Built REST endpoints and Oracle DB migrations in NestJS for a system delivered to Thailand's
  **Office of Insurance Commission (OIC)**, the national insurance regulator.
- Delivered across 4 of the project's 5 sprints, turning Figma designs into API contracts and schema
  changes the frontend team could build on.

**Frontend Developer Intern**, Index Living Mall, Bangkok  **May 2024 – Jul 2024**
- Replaced spreadsheet-based staff scheduling with an internal React calendar app used by the team.
- First production work in a professional Git and code-review workflow; worked with designers on usability.

---

## PROJECTS

**ARTHEN: Commerce platform for my streetwear label (co-founder, sole engineer)**  **2026**
*TypeScript, Hono on Cloudflare Workers, Next.js 16, PostgreSQL + Drizzle, Turborepo*
- Designed and built the entire platform (storefront, admin and API) solo in about two weeks. It runs in
  production behind a holding gate while the first product samples are made.
- Made overselling a limited drop **impossible by construction**: every stock and quota change is a
  single conditional SQL statement. Tests firing 50 concurrent claims at a quota of 10, and 200
  concurrent reservations at a stock of 10, succeed exactly 10 times each.
- Kept business rules in a framework-free core (money, pricing, order state machine, payment-provider
  interface) with layer boundaries enforced by a test. Adding card payments is one new provider with no
  order-logic changes.
- Designed for free-tier infrastructure: a KV watermark stopped the 5-minute expiry cron from waking the
  database 288 times a day, and a closed shop serves every request without a single query.

**Meducation: Private study portal for medical students (solo)**  **2026**
*NestJS, Next.js, Refine, Supabase PostgreSQL, pnpm monorepo*
- Built and run a students-only portal for sharing exam-prep resources, used by **194 student accounts**
  at a Thai medical school.
- Architected 3 apps (student web, admin and API) on one shared contracts package for types and error
  codes, so the front ends and API can't drift apart silently.
- Implemented two auth models for two threat levels: OAuth for students, and JWT with rotating refresh
  tokens and a single active session for admins, with rate-limited auth routes.
- Kept it stable through exam-season traffic spikes on zero budget (Supabase, Render and Vercel free
  tiers) with SQL-first migrations, retention jobs and reduced request churn.

---

## EDUCATION

**Chulalongkorn University**, B.Eng. Computer Engineering and Digital Technology  **2023 – 2026**
- **Thailand Olympiad in Informatics (TOI) Camp 2**: selected for the national algorithms and
  data-structures training camp (May – Jun 2022).

---

## SKILLS

**Languages:** TypeScript, JavaScript, SQL, Python, C++
**Frontend:** React, Next.js, Vite, Tailwind CSS, Three.js
**Backend & data:** Node.js, NestJS, Hono, PostgreSQL, Oracle DB, Drizzle, Supabase, Zod
**Infrastructure & tools:** Cloudflare Workers (Hyperdrive, R2, KV), Vercel, Docker, Git, CI/CD, Vitest, Sentry

---
---

## Notes for you (not part of the resume)

**What changed and why**
- **Objective removed.** It's replaced by a positioning summary that says what you're trusted with.
- **Experience vs. projects separated.** ARTHEN and Meducation are your strongest evidence; they get
  4 bullets each, and older items get 2.
- **Every bullet leads with a result or a guarantee**, then the how. Numbers are only the real ones:
  194 accounts, 4 of 5 sprints, 50/200 concurrency tests, 288 wake-ups/day, ~2 weeks.
- **Removed:** address, LINE ID, Objective, coursework line, PetBridge, the chat app, CEDT/BCOZ, Dart,
  SourceTree, Postman, Ant Design.
- **SolveServe part-time → full-time** is stated openly so the overlap with Stream I.T. reads as
  deliberate, not as a timeline error. *Check the "full-time since Aug 2026" month: I inferred it from
  Stream I.T. ending on 31 Jul.*
- **OIC is named.** That's standard on a resume, but check your internship agreement for an NDA. If there is
  one, write "a Thai government regulator" instead.

**Canva layout**
- Single column, no photo, icons or skill bars (ATS parsers break on columns).
- Body 10–10.5pt, name 18–20pt, margins 0.5–0.6in, dates right-aligned on the role line.
- Black only, to match the site. Export as a text PDF (not an image), then replace `public/resume.pdf`.
- If it overflows: drop the 3rd SolveServe bullet first, then the Index Living Mall second bullet.
