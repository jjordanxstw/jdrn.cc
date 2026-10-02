# 08 — UX audit (round 2)

Prompted by the owner's note that the ARTHEN title didn't look clickable. I went through every
interactive element and checked what it affords, what it does, and how it reads on keyboard, screen
reader, touch and 320–1600px. Each finding below lists the problem, why it matters and the fix.

| # | Finding | Why it matters | Fix |
|---|---|---|---|
| 1 | Project titles were the only link in a row of text, styled without an underline | The most important action on the page had the weakest affordance | Each project is now a **card that is one link** (stretched-link pattern): cover image, title, summary, stack chips, and an explicit "Read the case study →". One tab stop, accessible name "ARTHEN case study", clear hover/focus state |
| 2 | No primary call to action in the hero | Readers had to scroll to find the next step | Hero CTAs: **Read the ARTHEN case study** (primary), Résumé, Email |
| 3 | Résumé was a plain nav link | It's the thing recruiters want first | Résumé is a filled button with a download icon, top-right on every page |
| 4 | Nav had only Work and About | Experience and Stack were unreachable from the header | Nav: Work, Experience, Stack, About, with `aria-current` on the active page |
| 5 | Header scrolled away on long case studies | There was no way to navigate without scrolling back up | Sticky header on ≥900px. `scroll-margin-top` keeps anchored sections out from under it |
| 6 | "Why? · 5" was cryptic | Nobody knew it was a toggle or what it toggled | First a labelled Notes switch. Later, at the owner's request, **removed**: "Why" notes are always visible, but only on case studies, next to the architecture decisions they explain |
| 7 | Theme button showed a half-circle glyph | Ambiguous state | Moon/sun icon showing the theme you'll switch *to*, with an aria-label stating it |
| 8 | External links left the site with no warning | Lost the reader's place | ↗ icon, new tab, plus screen-reader text "(opens in a new tab)" |
| 9 | Email was a `mailto:` link only | Many desktop users have no mail client configured | **Copy** button with "Copied" feedback |
| 10 | Case study had only a text breadcrumb back | Weak way out | "← All work" breadcrumb plus a large **Next case study →** link at the end |
| 11 | No product imagery | "Visuals as story" requires showing the product | Real screenshots (ARTHEN run locally on seed data; Meducation cropped to remove the school's name), each captioned with *what to look at*. They open in an accessible `<dialog>` lightbox |
| 12 | Skills were prose only | Hard to scan; no evidence | **Stack** section: 6 groups × logo + name + "used in", with project filters ("what did he use on ARTHEN?") |
| 13 | Mobile header wrapped into a lone "S" + a jumble | Looked broken on the most common screen size | Phones: row 1 = name, theme, Résumé; row 2 = nav. Verified at 320/360/375/414 |
| 14 | Name wasn't visible on mobile | Identity is the first thing a portfolio must show | Hero opens with name + role line |
| 15 | Brand link's accessible name didn't match its visible text on phones | WCAG 2.5.3 Label in Name | Visible text is the name; no override |

## Verified

- Playwright: 23 tests including the card click target, stack filter, lightbox, copy email, the switch,
  theme persistence, diagram stepping and axe (WCAG 2.2 AA) in light and dark with notes on.
- Lighthouse (mobile, throttled): 99–100 on every page, Accessibility 100 everywhere.
