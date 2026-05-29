# Portfolio — Suttawit Kaewmuangfang (Noir)

Monochrome portfolio exploring typography, motion, and a subtle 3D backdrop.
This repo is a Vite + React + TypeScript site that blends 3D sculpture with scroll-driven
animation to create a cinematic, editorial portfolio.

TL;DR
- Preview: `npm run dev` → http://localhost:5173
- Build: `npm run build` (should complete warning-free)

Quick start
```bash
npm install
npm run dev
```

Scripts
- `npm run dev` – Start development server (http://localhost:5173)
- `npm run build` – Type-check and build for production
- `npm run preview` – Serve the production build locally
- `npm run typecheck` – `tsc --noEmit`
- `npm run lint` – `eslint` (project expects 0 warnings)
- `npm run format` – `prettier --write`
- `npm run optimize:models` – Run the GLB → meshopt compression pipeline (see `scripts/optimize-models.mjs`)

Where to edit site copy
- All editable site text, nav labels, SEO, and model definitions live in `src/data/content.ts`.
  Components render this data; do not duplicate editable copy elsewhere.

Animation invariants — DO NOT BREAK
These invariants keep the choreography working. Read them carefully before changing scroll/3D code.

1. `src/three/Stage.tsx` — the `<Canvas>` MUST be positioned via the `style` prop
   (`position:fixed; inset:0; pointerEvents:none`), NOT a `className`. R3F sets an
   inline `position:relative` on its wrapper; a CSS class cannot override inline styles →
   the model floats to the top of the page. Never convert this to a CSS class.

2. `src/lib/scrollState.ts` — a plain mutable object `{ p, v, dim }` read inside
   `useFrame` (in `Rig.tsx`). Keep it OUT of React state — no `useState`/context
   updates per frame. (`p` = page scroll progress 0..1, `v` = scroll velocity,
   `dim` = model opacity multiplier set per-viewport so the model never overpowers text.)

3. `src/hooks/useSmoothScroll.ts` — exactly one Lenis instance driven by
   `gsap.ticker`; `lenis.on('scroll', …)` sets `scrollState.p = lenis.progress` and calls
   `ScrollTrigger.update()`; `ScrollTrigger.refresh()` runs on load/resize. The Lenis
   instance is stored in `src/lib/lenis.ts` (`setLenis`/`getLenis`/`scrollToSection`),
   which powers navbar smooth-scroll. Keep this wiring intact.

4. `src/components/Gallery.tsx` — horizontal "Work" section using `gsap.matchMedia()`:
   - **≥721px**: pin the section + scrub-tween the track's `x`, with
     `end: () => '+=' + getDist()` and `invalidateOnRefresh: true`.
   - **≤720px**: native `overflow-x` swipe (no pin).
   Do not remove `matchMedia`, the pin, `invalidateOnRefresh`, or refresh-on-load.

5. `src/three/Rig.tsx` — model crossfade via `weight(i, p)` (smoothstep); opacity is
   multiplied by `scrollState.dim`; the model is kept to the right and dimmed so text
   stays readable. Tuning constants (`POS_WIDE`, `POS_NARROW`, `DIM_WIDE`, `DIM_NARROW`,
   `BASE_SCALE`) live at the top of the file. Preserve the "subtle background, never
   overlaps text" behavior.

6. Section `id`s must equal the `nav` items lowercased in `src/data/content.ts`
   (`nav = ['Index','About','Work','Contact']` → ids `index`/`about`/`work`/`contact`;
   plus `skills`, `experience`). Navbar scroll targets `#<item.toLowerCase()>`.

Accessibility / reduced motion
- Honor `prefers-reduced-motion: reduce`: Lenis smoothing off (native scroll), no
  ScrollTrigger pin/scrub (sections flow normally and are all reachable), no continuous
  3D motion (render the static backdrop instead of the Canvas).
- 3D is decorative: Canvas/backdrop are `aria-hidden` and never capture pointer/focus.

3D models
- Models are meshopt-compressed and texture-stripped; materials are overridden to flat marble
  in `src/three/Sculpture.tsx`. Only POSITION + NORMAL attributes survive to keep files small.
- The decoder is meshopt bundled in `three-stdlib` via `@react-three/drei` — no CDN and
  no `/public/draco` hosting. Calls use `useGLTF(url, false)` (Draco off, meshopt on).
- Optimized models (committed) live in `public/models/`. Source `.glb` files belong in
  `models-src/` (gitignored). To re-compress and commit new models:

```bash
# drop original .glb into models-src/
npm run optimize:models
# commit generated files in public/models/
```

Folder overview
```
src/
├─ data/content.ts        # single source of truth for site copy, nav, models, SEO
├─ styles/global.css      # design tokens: colors, fonts, spacing
├─ lib/                  # lenis, scrollState, capabilities
├─ hooks/                # useSmoothScroll, useReveal
├─ three/                # Stage, Rig, Sculpture, Background
└─ components/           # sections: Hero, Gallery, Skills, Experience, Footer, etc.
scripts/optimize-models.mjs  # GLB → meshopt pipeline
public/models/           # optimized runtime .glb files (committed)
```

Development notes
- Edit copy in `src/data/content.ts` — components render this file.
- Keep the animation invariants intact when changing `Rig`, `Stage`, `useSmoothScroll`, or `Gallery`.
- Run the project locally and check both desktop and mobile behaviors (Gallery pin vs swipe).

If you want, I can also add a short CONTRIBUTING section and a one-line CI hint. Reply to proceed.

## Model prominence / tuning
The model tuning constants live at the top of `src/three/Rig.tsx`. Example:
```js
const POS_WIDE   = { x: 2.0, y: 0.1, z: -1.2 } // wide view: push right, slight depth
const POS_NARROW = { x: 0.3, y: 0.4, z: -2.0 } // narrow/mobile: farther back, centered
const DIM_WIDE   = 0.6   // opacity multiplier on wide screens (0–1)
const DIM_NARROW = 0.28  // opacity multiplier on narrow screens
const BASE_SCALE = 0.85  // global model scale
```
Adjust overall lighting (brightness/contrast of the sculpture) in `src/three/Stage.tsx`.

Edit content / design
- Site copy and lists → `src/data/content.ts`
- Colors / fonts / spacing → `:root` at the top of `src/styles/global.css`
- Model crossfade timings → `weight()` in `src/three/Rig.tsx`
- Navbar labels → `nav` in `src/data/content.ts` (must match section ids)

Project structure
```
src/
├─ data/content.ts            # site copy, models, SEO
├─ types.ts                   # content TypeScript types
├─ styles/global.css          # design tokens: fonts, colors, spacing
├─ lib/{scrollState,lenis,capabilities}.ts
├─ hooks/{useSmoothScroll,useReveal}.ts
├─ three/{Background,Stage,Rig,Sculpture}.tsx
└─ components/{Hero,Atmospheric,Skills,Gallery,Experience,Footer,Nav,Frame,
              StaticBackdrop,ErrorBoundary}.tsx
scripts/optimize-models.mjs   # GLB → meshopt compressor
```
