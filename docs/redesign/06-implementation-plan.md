# 06 — Implementation plan

Branch: `refactor/redesign`. Each phase is sized for **one Claude Pro session** and ends with a commit,
so work can stop and resume at any phase boundary. To resume: *"Continue docs/redesign, phase N."*

## Stack (decided)

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Astro 7** (static output) | `npm view astro` → 7.3.5 at planning time |
| Styling | **Tailwind CSS v4** via `@tailwindcss/vite`, tokens in `@theme` | Prose styles hand-written (no `@tailwindcss/typography`) for a distinct look |
| Content | `@astrojs/mdx` + content collections | Case studies in MDX; site data in typed TS |
| Interactivity | **Vanilla TS in Astro `<script>`**, no React | Annotation toggle, theme, diagrams and dither are all < 10 KB total. React adds ~45 KB for nothing |
| Fonts | `@fontsource-variable/newsreader`, `@fontsource-variable/jetbrains-mono` | Self-hosted: no Google Fonts request |
| Images | `astro:assets` + `sharp` | Screenshots → AVIF/WebP; dither script uses sharp |
| SEO | `@astrojs/sitemap`, static OG PNG | |
| Quality | `astro check`, ESLint flat config + `eslint-plugin-astro`, Prettier + `prettier-plugin-astro`, Playwright + `@axe-core/playwright`, `knip` | |

Package manager: **npm** (`package-lock.json` is tracked; the stray `pnpm-lock.yaml` gets deleted).

## Removed

`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, `gsap`, `lenis`, `react-icons`,
`react`, `react-dom`, `@vitejs/plugin-react`, `@gltf-transform/*`, `meshoptimizer`,
`eslint-plugin-react-*`. Files: `src/three/`, `src/hooks/`, `src/lib/`, all v1 components,
`public/models/`, `public/corner-*.png`, `public/sky.png`, `scripts/optimize-models.mjs`,
`tests/verify.mjs`, `vite.config.ts`.

v1 stays available through a tag: `git tag v1-noir main` before merging.

> ⚠️ **CLAUDE.md invariants**: the six "animation invariants" protect the 3D/Lenis/GSAP system this
> redesign deletes. They become obsolete, and CLAUDE.md is rewritten in the **same commit** that removes
> that code (Phase 2), with new invariants (below).

## Target structure

```
src/
  content.config.ts            collections: work (MDX)
  content/work/arthen.mdx
  content/work/meducation.mdx
  data/site.ts                 identity, nav, hero, khavee, alsoBuilt, experience, toolbox, contact, seo
  layouts/Base.astro           <head>, theme no-flash script, skip link, header, footer
  layouts/CaseStudy.astro      title, meta dl, AtAGlance, prose grid with margin
  components/
    Header.astro  Footer.astro  ThemeToggle.astro  AnnotationToggle.astro
    Note.astro                 margin/inline annotation (// why:)
    AtAGlance.astro  Decision.astro  WorkRow.astro  AlsoBuilt.astro  ExperienceList.astro
    Sculpture.astro            static 1-bit <img> + progressive <canvas>
    Diagram.astro              SVG nodes/edges/flows + <details> text equivalent
  scripts/  annotations.ts  theme.ts  diagram.ts  dither.ts
  styles/global.css            @import "tailwindcss"; @theme tokens; prose + grid
  pages/ index.astro  about.astro  work/[slug].astro  404.astro
public/ resume.pdf  favicon.svg  og.png  sculpture/
scripts/ dither.mjs  og.mjs
tests/ smoke.spec.ts  a11y.spec.ts
```

## Phases

### Phase 0: plan ✅ (this session)
Branch, audit, positioning, IA, visual system, content draft, resume draft, open questions.

### Phase 1: content lock (you, then one short session)
- You answer `07-open-questions.md` (inline is fine).
- I update `05-content-draft.md` and `resume-new.md`, and fix every inconsistency in 01.
- **Gate:** no `[?]` left in 05.

### Phase 2: scaffold & teardown
- Remove the v1 deps and files listed above; install the Astro stack; configure Tailwind v4, MDX,
  sitemap, ESLint flat config, Prettier, fonts.
- `global.css` tokens (light/dark), grid, prose and link/focus styles. Theme no-flash inline script.
- `Base.astro`, `Header`, `Footer`, `ThemeToggle`; empty pages.
- Rewrite `CLAUDE.md` + `README.md` with the new invariants.
- **Gate:** `npm run check && npm run lint && npm run build` clean; no v1 code left (`knip` clean).

### Phase 3: home + about
- `site.ts` with locked content; `WorkRow`, `AlsoBuilt`, `ExperienceList`, toolbox, contact.
- Static sculpture placeholder (real asset comes in Phase 5).
- Responsive pass at 360 / 768 / 1280 / 1600. Screenshot review in both themes.
- **Gate:** home reads in 30 s (the hero, two work rows and the contact link all fit by ~1.5 screens on desktop).

### Phase 4: case studies + annotation mode
- Content collection schema (title, claim, year, team, role, glance{}, links, order).
- `CaseStudy.astro`, `AtAGlance`, `Decision`, `Note`; write both MDX files.
- `annotations.ts`: toggle, `A` key, `aria-pressed`, persisted preference, margin alignment.
- Annotate the home page itself (4–6 notes).
- **Gate:** notes off = clean read; notes on = no overlap at 1100–1600px; inline on mobile.

### Phase 5: diagrams + 1-bit sculpture
- `Diagram.astro` + `diagram.ts` (hover/focus highlight, step-through, keyboard).
  ARTHEN checkout flow; Meducation topology. Small static thumbnails for home rows.
- `scripts/dither.mjs`: source → crop → Atkinson 1-bit PNG + small grayscale source.
- `dither.ts`: Bayer cursor-reactive canvas; IntersectionObserver pause; touch and reduced-motion → static.
- **Gate:** sculpture < 30 KB static; total page JS < 10 KB gz; no jank (60fps on pointer move).

### Phase 6: polish
- SEO meta, `og.png` (scripts/og.mjs), sitemap, robots, 404, favicon (1-bit crop of the sculpture).
- Optimized screenshots for case studies.
- The single load moment (hero + dither develop, ≤ 600ms, skipped under reduced motion).
- **Gate:** Lighthouse ≥ 98 in all four categories on mobile; axe: 0 violations.

### Phase 7: verify & ship
- Full checklist below; `git tag v1-noir main`; open a PR `refactor/redesign → main`.

## Verification checklist (end of every phase where applicable, all at Phase 7)

- [ ] `npm run check` (astro check + tsc): 0 errors, 0 warnings
- [ ] `npm run lint`: 0 warnings (`--max-warnings 0` kept)
- [ ] `npm run format:check`: clean
- [ ] `npm run build`: warning-free
- [ ] `npx knip`: no unused files, deps or exports
- [ ] `npm audit --omit=dev`: 0 high/critical
- [ ] Playwright smoke: every route 200, no console errors, theme + annotation toggles work,
      no horizontal scroll at 360px, reduced-motion renders the static sculpture
- [ ] axe-core: 0 violations in light and dark themes
- [ ] Lighthouse mobile ≥ 98 (Perf / A11y / Best Practices / SEO)
- [ ] Every fact on the site matches `resume-new.md`

## New CLAUDE.md invariants (replacing the v1 six)

1. **Content lives in `src/data/site.ts` and `src/content/work/*.mdx` only.** Components never
   hard-code copy.
2. **No scroll hijacking.** No smooth-scroll library, pinning or scroll-scrubbed animation.
3. **Motion budget:** one load moment; everything else responds to user input; all of it is
   disabled under `prefers-reduced-motion`.
4. **No accent color.** Emphasis = inversion (`--ink` ↔ `--paper`). New colors need a reason in
   `04-visual-system.md`.
5. **JS budget < 10 KB gz per page**, vanilla TS islands only. Adding a UI framework needs a written
   reason.
6. **Every decorative visual has a caption; every diagram has a text equivalent.**
7. **No invented metrics.** Every number traces to a test, a repo or the owner.
