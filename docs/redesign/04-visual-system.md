# 04 — Visual system: paper & ink, 1-bit

**Concept:** a technical journal printed in one ink. Hierarchy comes from type, space and
**inversion**, never from color. The single bold element is a 1-bit dithered sculpture. Everything
else stays quiet.

## Tokens

### Color (4 + 2 per theme, no accent)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#FAFAF9` | `#000000` | Ground. Neutral rather than cream (warm cream is the #1 AI-design tell) |
| `--ink` | `#000000` | `#F2F2F0` | Text, rules, the dither's "on" pixel |
| `--graphite` | `#5C5C5C` | `#A3A3A3` | Secondary text (≥ 4.5:1 on paper, verify) |
| `--rule` | `#D6D6D3` | `#2B2B2B` | Hairlines that mark real structure only |
| `--wash` | `#EDEDEA` | `#121212` | Diagram node fill, code background |
| `--invert-*` | ink ↔ paper | | **Emphasis = inversion**: active diagram node, `::selection`, focused note |

True black/white is deliberate: the sculpture is literally 1-bit, so the page uses the same two values.

### Type

| Role | Face | Setting |
|---|---|---|
| Display + body | **Newsreader** (variable, optical sizes), self-hosted via Fontsource | Body 18px / 1.6, measure ≤ 66ch. Display uses opsz 72, weight 400, tracking −0.015em |
| Notes, diagram labels, code | **JetBrains Mono** (variable; carried over from v1) | 13–14px, sentence case, never all caps |

- One serif family for both headline and body; the mono is a separate voice reserved for
  *engineering commentary* (annotations read like code comments: `// why: …`).
- Scale 1.25 from 18px: 14.4 · 18 · 22.5 · 28 · 35 · 44 (hero sentence ≈ 35–44, clamped).
- Cormorant Garamond is dropped because it's too delicate at reading sizes. Newsreader keeps the
  classical tone and stays legible.

### Layout

```css
grid-template-columns:
  [full-start] minmax(1rem, 1fr)
  [main-start] minmax(0, 40rem) [main-end]
  3rem
  [margin-start] 15rem [margin-end]
  minmax(1rem, 1fr) [full-end];
```

- Left-aligned throughout. The margin column holds captions, sidenotes and annotations.
- Below 1100px the margin column folds into the main column (notes go inline).
- Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112 (px). Sections are separated by 112.
- Radius: 0 on rules and figures, 4px on interactive controls only.

### Links & controls

- Links: 1px **dotted** underline (a dither in miniature) that turns solid on hover/focus. No `→`
  appended.
- Focus: 2px ink outline, 3px offset, in both themes.
- Buttons are text with a hairline box; pressed state = inverted.

## Signature 1: 1-bit dithered sculpture (the one bold element)

**Look (Pinterest-style, 1-bit):** tight, off-center crop of a classical marble (face, wing or hand),
lots of negative space, coarse visible pixels (dither computed at ⅓ resolution and upscaled with
`image-rendering: pixelated`), with a museum-plate caption in the margin:
`Fig. 1 Psyche, after Canova. Carried over from v1 of this site.`

**Source image** (pick one, see open questions):
- A. Render the existing `models-src/cupid_and_psyche.glb` headlessly (Playwright is already a dev dep)
  under a single hard key light. That keeps continuity with v1, but **needs the model's license checked**.
- B. **CC0 photo** from The Met Open Access. No license risk. **Chosen:** Augustus Saint-Gaudens,
  *Victory* (1892–1903), accession 17.90.1, cropped to the head and wing.

**Pipeline:** `scripts/dither.mjs` (sharp) → grayscale, levels, crop →
1. static Atkinson-dithered 1-bit PNG (target < 30 KB). This is the default and the reduced-motion,
   no-JS and mobile version.
2. a small grayscale source (≈ 360px) for the interactive canvas.

**Interaction (as built):** a magnifying **loupe**. The static image is a 360×480 Atkinson dither shown 1:1.
On hover (fine pointers only) a 720×960 dither is loaded lazily, and a 56px lens shows it at 2×
magnification, so the grain stays the same size while the detail doubles: "look closer and there is
more". The lens edge is itself dithered with a Bayer mask. On first load the image "develops" in Bayer
order (600ms), which is skipped under reduced motion. Dark theme draws ink pixels in `--ink`, giving a
white-on-black negative.

## Signature 2: annotation mode ("show the reasoning")

- Header button **"Why?"** (`aria-pressed`) plus key `A`. Choice persisted in `localStorage` (wrapped
  in try/catch; default off).
- Authored inline in MDX: `<Note for="hero">Two projects, not eight, because…</Note>`.
- **On:** notes appear in the margin column in mono as `// why: …` comments, aligned to their anchor,
  and anchors get a subtle inverted marker. On mobile they appear inline under the paragraph.
- **Off:** notes are hidden (`hidden` plus CSS) and the page reads as a clean portfolio.
- The home page is annotated as well, so the site explains its own design decisions. That's the
  "explains design decisions" trait shown as an interaction, and it's the thing people remember.

## Signature 3: interactive system diagrams

- Hand-authored SVG as Astro components (`<Diagram nodes edges flows />`), with no diagram library and
  no runtime layout.
- Nodes: hairline boxes in `--wash`, mono labels. Edges: 1px ink with arrowheads.
- **Hover/focus a node** → it inverts and its edges darken; unrelated nodes fade to `--rule`.
- **"Step through"** control walks a named flow, e.g. ARTHEN checkout:
  `storefront → API → core.assertTransition → claim_quota() SQL → inventory_movements`, with
  one sentence per step in the caption.
- Text equivalent in `<details>` for screen readers and for no-JS.

## Self-review against generic defaults (done before building)

| Default I avoided | Instead |
|---|---|
| Warm cream paper + serif + clay accent | Neutral near-white, **no accent**, emphasis by inversion |
| All-caps tracked eyebrow labels | Sentence-case headings that are claims |
| 01/02/03 on non-sequential lists | Numbers only in case-study sections (a real sequence) |
| `A · B · C` meta strings everywhere | Meta set as a small definition list (Role / Team / Year) |
| `→` on every link | Dotted-underline links whose text names the destination |
| Card kit with shadows | No cards and no shadows. Rows and whitespace instead |
| Fade-up on every section | One load moment; all other motion is user-triggered |
| Logo wall of skills | Toolbox as prose with reasons |

Chanel rule: if the sculpture, annotations *and* diagrams all compete on one screen, the sculpture
appears on the home page only and case studies get only diagrams.
