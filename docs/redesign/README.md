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
| 2026-10-02 | Title | "Software Engineer". Read senior, don't claim it (see 02) |

## Documents

| File | What |
|---|---|
| [01-audit.md](01-audit.md) | What reads junior today + factual inconsistencies |
| [02-positioning-and-narrative.md](02-positioning-and-narrative.md) | The one clear problem, narrative arc, keep/cut list |
| [03-ux-ia.md](03-ux-ia.md) | Sitemap, wireframes, case-study template, scanning + a11y rules |
| [04-visual-system.md](04-visual-system.md) | Tokens, type, grid, the three signatures, anti-default review |
| [05-content-draft.md](05-content-draft.md) | Draft copy for every page (with `[?]` gaps) |
| [06-implementation-plan.md](06-implementation-plan.md) | Phases 0–7, structure, deps, verification checklist, new invariants |
| [07-open-questions.md](07-open-questions.md) | **Your turn**: facts needed before building |
| [resume-new.md](resume-new.md) | One-page resume rewrite for Canva |

## Status

- [x] Phase 0: plan
- [ ] Phase 1: content lock (needs answers to 07)
- [ ] Phase 2: scaffold & teardown
- [ ] Phase 3: home + about
- [ ] Phase 4: case studies + annotation mode
- [ ] Phase 5: diagrams + 1-bit sculpture
- [ ] Phase 6: polish (SEO, OG, a11y, perf)
- [ ] Phase 7: verify & ship (PR → main, tag `v1-noir`)

Resume a session with: *"Continue docs/redesign, phase N."*
