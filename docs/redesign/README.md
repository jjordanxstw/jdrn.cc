# Redesign plan: `refactor/redesign`

Goal: rebuild the portfolio so it **reads senior**. It should be compact, scannable and professional,
with explained decisions and one clear focus. A few small, purposeful signature details keep it from
looking like a component-library template.

## Decision log

| Date | Decision | Choice |
|---|---|---|
| 2026-10-02 | Stack | Astro + Tailwind v4, vanilla TS islands (no React runtime) |
| 2026-10-02 | Target | Full-stack product engineer, global/remote market, English-first |
| 2026-10-02 | Visual | Paper & ink: neutral near-white, true black, no accent, light default + dark toggle |
| 2026-10-02 | Signatures | Annotation mode ("why?" margin notes) · interactive system diagrams · 1-bit dithered sculpture (Pinterest-style) |
| 2026-10-02 | Not chosen | ⌘K command palette |
| 2026-10-02 | Sculpture | Saint-Gaudens, *Victory* (The Met, CC0), replacing v1 .glb models of unknown licence |
| 2026-10-02 | Loupe | Interactive dither = 2× magnifying loupe (more detail, same grain) instead of a cursor-biased Bayer threshold |
| 2026-10-02 | Cut | Diagram thumbnails on home rows (Chanel rule: home stays text-only besides the sculpture) |
| 2026-10-02 | Fonts | Geist + Geist Mono replace Newsreader + JetBrains Mono (owner: cleaner, easier to read) |
| 2026-10-02 | Imagery | Real product screenshots in full colour, monochrome tech/social icons, company logo marks, Khavee screenshot |
| 2026-10-02 | Stack | Grouped Stack section with logos and "used in" evidence + project filter; replaces the prose Toolbox |
| 2026-10-02 | UX | Round-2 audit, 15 fixes ([08-ux-audit.md](08-ux-audit.md)) |
| 2026-10-02 | Notes | Toggle removed. "Why" notes are always visible, case studies only, architecture reasoning only (owner) |
| 2026-10-02 | Branding | "S" monogram and favicon removed; browsers show their default tab icon (owner) |
| 2026-10-02 | Live links | arthencloth.com, medpi-edu.vercel.app (owner chose to link it although it names the school), platform.khavee.ai, shown as a browser address bar on each screenshot plus a Visit button |
| 2026-10-02 | Logo colour | Tech-stack logos in official brand colours on a fixed dark badge (owner); Playwright and Oracle from Devicon |
| 2026-10-04 | Company logos | Real colours on a fixed white plate (88×68, fits the Index Living Mall wordmark); Chula emblem added to education (owner) |
| 2026-10-04 | Pookie Woofie | Third case study (SolveServe, backend + architecture + CI/CD); ARTHEN becomes a full-width featured card; owner-supplied screenshots composed into the cover; Stack filter "SolveServe" renamed "Khavee AI" |
| 2026-10-02 | Title | "Software Engineer". Read senior, don't claim it (see 02) |

## Documents

| File | What |
|---|---|
| [01-audit.md](01-audit.md) | What reads junior today + factual inconsistencies |
| [02-positioning-and-narrative.md](02-positioning-and-narrative.md) | The one clear problem, narrative arc, keep/cut list |
| [03-ux-ia.md](03-ux-ia.md) | Sitemap, wireframes, case-study template, scanning + a11y rules |
| [04-visual-system.md](04-visual-system.md) | Tokens, type, grid, the three signatures, anti-default review |
| [05-content-draft.md](05-content-draft.md) | Locked content decisions (copy now lives in code) |
| [06-implementation-plan.md](06-implementation-plan.md) | Phases 0–7, structure, deps, verification checklist, new invariants |
| [07-open-questions.md](07-open-questions.md) | Questions + your answers |
| [08-ux-audit.md](08-ux-audit.md) | UX audit, round 2: findings and fixes |
| [resume-new.md](resume-new.md) | One-page resume rewrite for Canva |

## Status

- [x] Phase 0: plan
- [x] Phase 1: content lock (answers in 07, decisions in 05, resume final)
- [x] Phase 2: scaffold & teardown
- [x] Phase 3: home + about
- [x] Phase 4: case studies + annotation mode
- [x] Phase 5: diagrams + 1-bit sculpture
- [x] Phase 6: polish (SEO, OG, a11y, perf)
- [x] Phase 7: verified; `v1-noir` tagged on main (local). **PR not opened, nothing pushed**:
      waiting for the owner's review. See "Open items" below.

## Open items for the owner

- Check the inferred month in "full-time from August 2026" (site + resume).
- Check your Stream I.T. internship agreement for an NDA before OIC is named publicly.
- Replace `public/resume.pdf` with the new Canva export of `resume-new.md`.
- Review the drafted principles on `/about`. They're written from your work; make sure they sound like you.
- When ready: `git push -u origin refactor/redesign` and open the PR (and push the `v1-noir` tag).

Resume a session with: *"Continue docs/redesign, phase N."*
