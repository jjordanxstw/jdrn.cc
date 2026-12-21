# CLAUDE.md — Portfolio (v3, "paper & ink")

Portfolio for Suttawit Kaewmuangfang, a full-stack software engineer. The site is written for a hiring
manager who gives the home page ~30 seconds and a case study ~2 minutes: compact, scannable, and
explaining **why** rather than listing **what**. Design rationale and the full plan live in
`docs/redesign/` (start with `docs/redesign/README.md`).

## Stack

Astro 7 (static output) + Tailwind CSS v4 (`@tailwindcss/vite`) + MDX. Vanilla TypeScript
`<script>` islands — **no UI framework runtime**. Fonts self-hosted via Fontsource (Geist,
Geist Mono). Icons: Simple Icons (brands) + Lucide (UI), inlined at build time. Deployed on Vercel (`vercel.json`, `cleanUrls`).

## Commands

```bash
npm run dev            # http://localhost:4321 (tests use a preview on :4322)
npm run build          # astro check + astro build (must stay warning-free)
npm run preview        # serve dist/ on :4321
npm run check          # astro check (types for .astro/.ts/.mdx)
npm run lint           # eslint, --max-warnings 0
npm run format         # prettier --write .   (format:check in CI)
npm run knip           # unused files / deps / exports — must be clean
npm test               # Playwright: smoke, interactions, axe a11y (needs a build first)
npm run assets:sculpture   # rebuild the 1-bit sculpture PNGs (scripts/dither.mjs)
npm run assets:og          # rebuild public/og.png (scripts/og.mjs)
npm run assets:resume      # rebuild public/resume.pdf, at most two A4 pages (content in scripts/resume.mjs)
npm run assets:logos -- <dir>  # company/university logos → trimmed real-colour PNGs in public/logos
```

## Where things live

- Site copy (single source of truth): `src/data/site.ts`
- Case studies: `src/content/work/*.mdx` (schema in `src/content.config.ts`; `site` = live product link
  shown as an address bar on covers via `SiteBar.astro`)
- Diagram data: `src/data/diagrams.ts`, rendered by `src/components/Diagram.astro`
- Tech stack (groups, icons, where each tool was used): `src/data/tech.ts`
- Screenshots: `src/assets/work/<project>/*.webp` (optimized by `astro:assets`)
- Icons: `src/components/Icon.astro` (`si:<slug>` = Simple Icons, `dev:<name>` = Devicon, otherwise a
  Lucide name; `brand` = official colour)
- Tokens (color, fonts, layout widths): top of `src/styles/global.css`
- Client behaviour: `src/scripts/{ui,diagram,loupe,lightbox}.ts`
- Pages: `src/pages/{index,about,404}.astro`, `src/pages/work/[slug].astro`

## Invariants — keep these true

1. **Content lives only in `src/data/site.ts` and `src/content/work/*.mdx`.** Components never
   hard-code copy.
2. **No invented metrics.** Every number traces to a repo, a test, or the owner. Unknown → leave it
   out; never round up or estimate.
3. **No scroll hijacking.** No smooth-scroll library, no pinned or scroll-scrubbed sections.
4. **Motion budget:** one load moment (the sculpture "develops"); everything else answers user input.
   All of it is skipped under `prefers-reduced-motion`.
5. **No accent color in the UI.** Emphasis = inversion (`--ink` ↔ `--paper`). UI and social icons
   are single-colour and follow `--ink`. Full colour appears in exactly three places: product
   screenshots; **tech-stack logos** in their official colours on a fixed dark badge (`<Icon brand>`
   inside `.brand-badge`, falling back to white where a colour would not read); and **company /
   university logos** in their real colours on a fixed white plate (`CompanyLogo.astro`, assets from
   `npm run assets:logos`).
6. **JS budget < 10 KB gzipped per page**, vanilla TS only. Adding a UI framework needs a reason.
7. **Every decorative visual has a caption and credit; every diagram has a text equivalent**
   (`<details>` in `Diagram.astro`).
8. **"Why" notes appear only on case-study pages, always visible, and only for architecture
   reasoning.** Put them on a decision with `<Decision why="…">` (margin on wide screens, after the
   decision on phones), or use a standalone `<Note>` after the paragraph it explains. No notes on the
   home or About page, and no toggle.
9. **Image rights:** only public-domain / CC0, owned, or the owner's own product screenshots.
   Screenshots come from local builds with seed data, or from the live product cropped to remove
   personal data; the caption says which. Brand logos identify
   tools and employers only. The sculpture is Saint-Gaudens,
   _Victory_, The Met 17.90.1 (CC0). The v1 `.glb` models had unknown licences and were removed —
   do not reintroduce them (`models-src/` stays gitignored).
10. **Private work stays private:** ARTHEN's repo is private, so describe its design in prose, diagrams
    and screenshots, with no code excerpts. Meducation's school is not named, and its screenshot is cropped to
    remove the school name.
    **Employer work is never named or shown:** SolveServe's products (a client's mobile app, the
    company's own avatar product) and Stream I.T.'s client ("a Thai government regulator") appear only
    as loose prose in Experience, with no product names, screenshots, case studies or code. Selected
    work is personal projects only.
11. **Stack evidence is real:** every `usedIn` in `src/data/tech.ts` must be a place the tool was
    actually used.

## Accessibility (must keep passing)

- `npm test` runs axe (WCAG 2.2 AA) on every page in light and dark — 0 violations.
- Filter chips and diagram flows use `aria-pressed`; diagram nodes are focusable and keyboard-operable; screenshots open in a native `<dialog>`.
- Theme + annotation preferences are applied by the inline script in `Base.astro` before paint;
  `localStorage` access is always wrapped in try/catch.
