# 03 — UX & information architecture

UX first: a hiring manager gives the home page **~30 seconds** and a case study **~2 minutes**,
and the layout is designed around those numbers.

## Sitemap

```
/                      Home: positioning, work, experience, toolbox, contact
/work/arthen           Case study (flagship)
/work/meducation       Case study
/about                 Why I work this way + principles + now
/resume.pdf            Static file (also linked from header)
/404
```

Khavee and the "Also built" rows link out (live site / repo). They don't get pages of their own, which
keeps the depth balance honest.

## Home (desktop ≥ 1100px)

Two-column **text + margin** grid (Tufte-style). The margin holds sidenotes, figure captions and,
when annotation mode is on, the "why" notes. Left aligned, body measure ~66ch.

```
┌───────────────────────────────────────────────────────────────────────────┐
│ Suttawit Kaewmuangfang           Work   About   Résumé    [why?]  [◐]     │
├──────────────────────────────────────────────────┬────────────────────────┤
│                                                  │ ▓▓▒▒░░  1-bit sculpture │
│ I'm a full-stack engineer who works on the       │ ▓▒░  (dithered, tight   │
│ parts of a product that can't be wrong: orders,  │ ▒░    crop, re-dithers  │
│ payments, auth, and the data underneath them.    │ ░     near cursor)      │
│                                                  │ Fig. 1  Psyche, after   │
│ Software Engineer at SolveServe Group, Bangkok.  │ Canova. Kept from v1.   │
│ Open to full-stack roles from [month 2027].      │                         │
├──────────────────────────────────────────────────┼────────────────────────┤
│ Selected work                                    │                         │
│                                                  │                         │
│ ARTHEN                                    2026   │ // why only two?        │
│ A commerce platform where overselling a drop is  │ Depth over breadth:     │
│ impossible by construction.                      │ two systems I can       │
│ [small diagram thumbnail]   Read case study      │ defend line by line.    │
│                                                  │                         │
│ Meducation                                2026   │                         │
│ Exam-season study portal, three apps, one        │                         │
│ contract, zero budget.                           │                         │
│                                                  │                         │
│ At work: Khavee AI (SolveServe)  ·  one line     │                         │
│                                                  │                         │
│ Also built   PetBridge     marketplace  repo     │                         │
│              Fintech chat  Flutter+admin  —      │                         │
├──────────────────────────────────────────────────┼────────────────────────┤
│ Experience   (role, company, dates, outcome)     │                         │
│ Toolbox      (4 short lines of prose)            │                         │
│ Contact      email · GitHub · LinkedIn · Résumé  │                         │
└──────────────────────────────────────────────────┴────────────────────────┘
```

## Mobile (≤ 720px)

Single column. Sculpture moves **below** the positioning sentence at ~60% width (the sentence is the
first thing read, the image second). Margin notes become inline expandable notes under their paragraph.
Header collapses to name + a menu sheet. Tap targets are at least 44px.

## Case study template

Every case study gets the same skeleton, so a reader learns the format once and then scans:

```
Title                                                     2026 · Solo / Team of N · Role
One-sentence problem (the claim).

┌ At a glance ────────────────────────────────────────────┐
│ Problem   …one line                                     │
│ My role   …one line                                     │
│ Key call  …the one decision that mattered               │
│ Outcome   …measurable / verifiable                      │
└─────────────────────────────────────────────────────────┘

1  Context: why it matters (stakes, users, business)
2  Constraints: budget, runtime, team, timeline
3  Decisions: 2–3 × { Considered / Chose / Because / Cost }
   [Interactive system diagram]
4  Outcome: connected to the stakes in §1
5  What I'd change: honest, specific
```

The numbered sections here *are* a sequence, so the numbers stay. On the home page, project numbering
(01/02/…) is dropped because those projects aren't one.

Headings are claims ("Overselling is a SQL problem, not a UI problem"), not labels ("Backend").

## Scanning rules (applied everywhere)

- First sentence of every block carries the point; the rest is support.
- Bold at most one phrase per paragraph, and only a fact.
- No paragraph over 4 lines on desktop.
- Numbers are written as numerals.
- Links say where they go ("Read the ARTHEN case study", "Source on GitHub"), never "Learn more".

## Interaction & motion budget

- **One** orchestrated moment: hero text + sculpture dither "develops" in on first load (~600ms).
  Skipped under `prefers-reduced-motion`.
- Everything else is a response to the user: annotation toggle, diagram highlight, theme toggle.
- No scroll hijacking, no smooth-scroll library, no pinned sections, no per-section fade-ups.

## Accessibility (quality floor)

- WCAG 2.2 AA contrast in both themes (verify the grey token at small sizes).
- Visible focus ring (2px ink outline + offset), skip link, landmark regions.
- Annotation toggle is a real `<button aria-pressed>`; key `A` is a progressive extra, not the only way.
- Diagrams: every node is focusable; a `<figcaption>` plus a text-equivalent `<details>` list describes
  the flow.
- Sculpture is decorative-with-caption: `alt=""` on the canvas, caption is real text.
