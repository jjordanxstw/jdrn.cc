# CLAUDE.md — Portfolio (v3, "paper & ink")

Portfolio for Suttawit Kaewmuangfang, a full-stack software engineer. The site is written for a hiring
manager who gives the home page ~30 seconds and a case study ~2 minutes: compact, scannable, and
explaining **why** rather than listing **what**. Design rationale and the full plan live in
`docs/redesign/` (start with `docs/redesign/README.md`).

## Stack

Astro 7 (static output) + Tailwind CSS v4 (`@tailwindcss/vite`) + MDX. Vanilla TypeScript
`<script>` islands — **no UI framework runtime**. Fonts self-hosted via Fontsource (Newsreader,
JetBrains Mono). Deployed on Vercel (`vercel.json`, `cleanUrls`).

## Commands

```bash
npm run dev            # http://localhost:4321
npm run build          # astro check + astro build (must stay warning-free)
npm run preview        # serve dist/ on :4321
npm run check          # astro check (types for .astro/.ts/.mdx)
npm run lint           # eslint, --max-warnings 0
npm run format         # prettier --write .   (format:check in CI)
npm run knip           # unused files / deps / exports — must be clean
npm test               # Playwright: smoke, interactions, axe a11y (needs a build first)
npm run assets:sculpture   # rebuild the 1-bit sculpture PNGs (scripts/dither.mjs)
npm run assets:og          # rebuild public/og.png (scripts/og.mjs)
```

## Where things live

- Site copy (single source of truth): `src/data/site.ts`
- Case studies: `src/content/work/*.mdx` (schema in `src/content.config.ts`)
- Diagram data: `src/data/diagrams.ts`, rendered by `src/components/Diagram.astro`
- Tokens (color, fonts, layout widths): top of `src/styles/global.css`
- Client behaviour: `src/scripts/{ui,diagram,loupe}.ts`
- Pages: `src/pages/{index,about,404}.astro`, `src/pages/work/[slug].astro`

## Invariants — keep these true

1. **Content lives only in `src/data/site.ts` and `src/content/work/*.mdx`.** Components never
   hard-code copy.
2. **No invented metrics.** Every number traces to a repo, a test, or the owner. Unknown → leave it
   out; never round up or estimate.
3. **No scroll hijacking.** No smooth-scroll library, no pinned or scroll-scrubbed sections.
4. **Motion budget:** one load moment (the sculpture "develops"); everything else answers user input.
   All of it is skipped under `prefers-reduced-motion`.
5. **No accent color.** Emphasis = inversion (`--ink` ↔ `--paper`). Hierarchy comes from type and
   space. A new color needs a written reason in `docs/redesign/04-visual-system.md`.
6. **JS budget < 10 KB gzipped per page**, vanilla TS only. Adding a UI framework needs a reason.
7. **Every decorative visual has a caption and credit; every diagram has a text equivalent**
   (`<details>` in `Diagram.astro`).
8. **Annotations (`<Note>`) explain decisions**, never repeat the content. Hidden by default; the
   header "Why?" button or the `A` key reveals them.
9. **Image rights:** only public-domain / CC0 or owned images. The sculpture is Saint-Gaudens,
   _Victory_, The Met 17.90.1 (CC0). The v1 `.glb` models had unknown licences and were removed —
   do not reintroduce them (`models-src/` stays gitignored).
10. **Private work stays private:** ARTHEN's repo is private — describe its design in prose and
    diagrams, no code excerpts. Meducation's school is not named.

## Accessibility (must keep passing)

- `npm test` runs axe (WCAG 2.2 AA) on every page in light and dark with notes on — 0 violations.
- Toggles are real `<button aria-pressed>`; diagram nodes are focusable and keyboard-operable.
- Theme + annotation preferences are applied by the inline script in `Base.astro` before paint;
  `localStorage` access is always wrapped in try/catch.
