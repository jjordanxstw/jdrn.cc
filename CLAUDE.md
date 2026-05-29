# CLAUDE.md — Portfolio NOIR

Monochrome (B/W) portfolio for Suttawit Kaewmuangfang. Aesthetic is **fixed**: Greek
sculpture / gothic / cyber-sigilism, serif display (Cormorant Garamond) + mono labels
(JetBrains Mono). A **subtle** right-side 3D sculpture sits in the background and must
**never block reading**.

## Stack
Vite + React 18 + TypeScript + `@react-three/fiber` + `@react-three/drei` +
`gsap` (ScrollTrigger) + `lenis`.

## Commands
```bash
npm run dev        # http://localhost:5173
npm run build      # production build (must stay warning-free)
npm run preview     # serve the build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run format     # prettier --write
```

## Where things live
- Content (single source of truth): `src/data/content.ts`
- Design tokens (color/font/spacing): `:root` at top of `src/styles/global.css`
- Scroll wiring: `src/hooks/useSmoothScroll.ts`, `src/lib/{lenis,scrollState}.ts`
- 3D: `src/three/{Stage,Rig,Sculpture}.tsx`; model tuning constants at top of `Rig.tsx`
- Sections: `src/components/{Hero,Atmospheric,Skills,Gallery,Experience,Footer,Nav,Frame}.tsx`

# ⚠️ ANIMATION INVARIANTS — DO NOT BREAK THESE
These keep the complex scroll/3D choreography working. Changing them silently breaks the
site (model floats to the top, scroll desyncs, the gallery pin collapses). Preserve them
verbatim.

1. **`src/three/Stage.tsx`** — the `<Canvas>` MUST be positioned via the **`style` prop**
   (`position:fixed; inset:0; pointerEvents:none`), **NOT** a `className`. R3F sets an
   inline `position:relative` on its wrapper; a CSS class cannot override inline styles →
   the model floats to the top of the page. **Never convert this to a CSS class.**

2. **`src/lib/scrollState.ts`** — a plain mutable object `{ p, v, dim }` read inside
   `useFrame` (in `Rig.tsx`). Keep it **OUT of React state** — no `useState`/context
   updates per frame. (`p` = page scroll progress 0..1, `v` = scroll velocity,
   `dim` = model opacity multiplier set per-viewport so the model never overpowers text.)

3. **`src/hooks/useSmoothScroll.ts`** — exactly one Lenis instance driven by
   `gsap.ticker`; `lenis.on('scroll', …)` sets `scrollState.p = lenis.progress` and calls
   `ScrollTrigger.update()`; `ScrollTrigger.refresh()` runs on load/resize. The Lenis
   instance is stored in `src/lib/lenis.ts` (`setLenis`/`getLenis`/`scrollToSection`),
   which powers navbar smooth-scroll. Keep this wiring intact.

4. **`src/components/Gallery.tsx`** — horizontal "Work" section using `gsap.matchMedia()`:
   - **≥721px**: pin the section + scrub-tween the track's `x`, with
     `end: () => '+=' + getDist()` and **`invalidateOnRefresh: true`**.
   - **≤720px**: native `overflow-x` swipe (no pin).
   Do **not** remove `matchMedia`, the pin, `invalidateOnRefresh`, or refresh-on-load.

5. **`src/three/Rig.tsx`** — model crossfade via `weight(i, p)` (smoothstep); opacity is
   multiplied by `scrollState.dim`; the model is kept to the right and dimmed so text
   stays readable. Tuning constants (`POS_WIDE`, `POS_NARROW`, `DIM_WIDE`, `DIM_NARROW`,
   `BASE_SCALE`) live at the top of the file. Preserve the "subtle background, never
   overlaps text" behavior.

6. **Section `id`s must equal the `nav` items lowercased** in `src/data/content.ts`
   (`nav = ['Index','About','Work','Contact']` → ids `index`/`about`/`work`/`contact`;
   plus `skills`, `experience`). Navbar scroll targets `#<item.toLowerCase()>`.

## Accessibility / reduced motion (must keep working)
- Honor `prefers-reduced-motion: reduce`: Lenis smoothing off (native scroll), no
  ScrollTrigger pin/scrub (sections flow normally and are all reachable), no continuous
  3D motion (render the static backdrop instead of the Canvas).
- 3D is decorative: Canvas/backdrop are `aria-hidden` and never capture pointer/focus.

## 3D models
Real `.glb` sculptures are **meshopt-compressed + texture-stripped** (materials are
overridden to flat marble in `Sculpture.tsx`, so textures + UVs are intentionally
discarded; only POSITION + NORMAL survive). Decoding uses the `MeshoptDecoder` bundled in
`three-stdlib` via drei's `useGLTF` — **no CDN, no `/public/draco` hosting**. We call
`useGLTF(url, false)` (Draco off, meshopt on) to guarantee zero network at runtime.

Optimized models (`public/models/psyche.glb`, `angel.glb`, ~1.8 MB total) are committed;
the large source `.glb` files are gitignored. To (re)compress a model, drop the source in
`public/models/` and run `npm run optimize:models` (pipeline in
`scripts/optimize-models.mjs`), then update `models` in `content.ts`.
