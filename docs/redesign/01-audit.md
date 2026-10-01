# 01 — Audit: why the current site and resume read "junior"

Scored against the brief's Junior → Senior pairs. Evidence is from `src/data/content.ts`,
`public/resume.pdf`, and the GitHub repos under `jjordanxstw`.

## Site

| Senior trait | Current state | Evidence |
|---|---|---|
| Explains why it matters | Reports what happened | Project copy is adjectives ("feel effortless", "built to be proud of"), not problems/outcomes |
| One clear problem | Eight equal projects, each a mini-pitch | `projects.items` has 8 cards incl. "This Portfolio" and a calendar app |
| Balances breadth and depth | Everything shown equally | Horizontal gallery gives a 2024 intern calendar the same weight as ARTHEN-level work (which isn't even on the site) |
| Designs for scanning | Assumes full reading + scroll choreography | Content gated behind pinned horizontal scroll, Lenis smoothing, 3D crossfades |
| Visuals as story | Visuals as graphics | 3D sculptures, gothic window, corner ornaments, grain — none of it says anything about the work |
| Shows focus | "Can do anything" | 31 skill chips (Flutter, VRM, OracleDB, Dart, Refine, Ant Design…) |
| Sounds clear | Sounds clever | Hero: "I build things / that live on / the web." — true of every web developer |
| Tries to explain | Tries to impress | Heavy motion and WebGL are the headline, the work is secondary |

## Resume

- **Objective statement** ("passionate… eager to grow") — junior pattern; drop or replace with a positioning line.
- **Projects mixed into Experience** (Khavee, Flutter chat, PetBridge under "EXPERIENCES") — blurs what was paid work.
- **Bullets are tasks, not outcomes** ("Implemented features using React and modern JavaScript").
- **"Technologies:" lines repeated per bullet group** — space spent on lists instead of impact.
- **Your strongest engineering work is missing**: ARTHEN (domain core, concurrency-safe SQL, payment seam,
  Cloudflare Workers) and Meducation (3-app monorepo, dual auth, migrations).
- **Event Organizer / Camp Organizer** take ~25% of the page — low signal for a global SWE hiring manager.
- **Address + LINE ID** — local conventions; for global roles use city + email + links.
- **No GitHub / LinkedIn / portfolio links** on the resume at all.

## Factual inconsistencies (must resolve before publishing — see 07-open-questions.md)

| Item | Site says | Resume says | Repo says |
|---|---|---|---|
| PetBridge stack | Next.js | Next.js | **React + Vite + shadcn/ui + Supabase** |
| "This Portfolio" stack | Next.js, Tailwind, Framer Motion | — | **Vite, R3F, GSAP, Lenis** |
| BCOZ Camp date | Dec 2025 | Jan 2024 | — |
| TOI Camp date | Apr 2022 | May–Jun 2022 | — |
| Email | contact@jdrn.cc | dansuttawit.dang@gmail.com | — |
| Stream I.T. Consulting internship (May–Jul 2026) | listed | **missing** | — |
| SolveServe start | Dec 2025 | undated ("currently") | — |

Inconsistencies like these are what a careful reviewer catches first, and they cost more trust than a
missing project.

## Keep from the current site

- Monochrome discipline and the serif + mono pairing (the identity carries over, just quieter).
- The classical-sculpture motif, cut down to a single static 1-bit image instead of three WebGL models.
- `content.ts` as the single source of truth (it becomes Astro content collections).
