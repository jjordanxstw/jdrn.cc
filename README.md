# Suttawit Kaewmuangfang — portfolio

Source for [jdrn.cc](https://jdrn.cc). A compact, static portfolio for a full-stack engineer: six
case studies whose architecture decisions carry their reasoning in the margin, an experience list,
and a grouped stack.

- **Astro 7** static output, **Tailwind CSS v4**, **MDX** case studies
- A few kilobytes of vanilla TypeScript; no UI framework runtime
- Lighthouse (mobile) 99–100 across Performance, Accessibility, Best Practices, SEO; axe: 0 violations

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

## Scripts

| Command                                 | What it does                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------ |
| `npm run build`                         | `astro check` + production build into `dist/` (warning-free)                   |
| `npm run preview`                       | Serve the build on :4321                                                       |
| `npm run lint` / `npm run format:check` | ESLint (0 warnings) / Prettier                                                 |
| `npm run knip`                          | Unused files, dependencies and exports                                         |
| `npm test`                              | Playwright: smoke, interactions and axe accessibility checks against the build |
| `npm run assets:sculpture`              | Re-dither the hero sculpture (`scripts/dither.mjs`)                            |
| `npm run assets:og`                     | Re-render the social card `public/og.png` (`scripts/og.mjs`)                   |

## Editing content

- Site copy: `src/data/site.ts`
- Tech stack (groups, icons, where each was used): `src/data/tech.ts`
- Case studies: `src/content/work/*.mdx`. Frontmatter is validated by `src/content.config.ts`.
  Use `<Decision why="…">` for tradeoffs with their reasoning, `<Note>` for other architecture "why"s, `<Diagram spec={…} />` for
  system diagrams (data in `src/data/diagrams.ts`).
- Résumé: edit `scripts/resume.mjs`, then `npm run assets:resume` (two A4 pages at most).

## Design

Paper and ink: two values, no accent color in the UI, emphasis by inversion. Set in Geist and
Geist Mono. Tech logos (Simple Icons, Devicon) in their official colours on dark badges; UI icons from Lucide.
Product screenshots stay in full colour. The one image is Augustus Saint-Gaudens' _Victory_
(The Metropolitan Museum of Art, 17.90.1, public domain, CC0 image), dithered to 1-bit at build time.
On pointer devices a loupe shows a 2× dither under the cursor.

The plan, audit and every design decision are in [`docs/redesign/`](docs/redesign/README.md).
The previous 3D version is preserved at the `v1-noir` tag.
