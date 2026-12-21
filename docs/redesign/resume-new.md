# Résumé

The résumé is generated, not designed in Canva. Its content and layout live in
`scripts/resume.mjs`; `npm run assets:resume` renders `public/resume.pdf` (A4, at most two pages) with the
site's fonts. Add `-- --png <file>` to also write a preview image. Edit the script, re-run it and
commit both files.

There are two copies of the same résumé:

- `public/resume.pdf`, linked from the site, has **no phone number**.
- `private/resume-with-phone.pdf` is for sending directly to an employer. It is written only when
  `.env.local` sets `RESUME_PHONE="+66 …"`, and both files are gitignored, so the number never
  reaches the repo or the site.

## Notes

**What changed and why**
- **Objective removed.** It's replaced by a positioning summary that says what you're trusted with.
- **Experience vs. projects separated.** ARTHEN and Meducation are your strongest evidence; they get
  4 bullets each, and older items get 2.
- **Every bullet leads with a result or a guarantee**, then the how. Numbers are only the real ones:
  233 accounts, 682 lectures, 4 of 5 sprints, 50/200 concurrency tests, 288 wake-ups/day, ~2 weeks.
- **Removed:** address, LINE ID, Objective, coursework line, PetBridge, the chat app, CEDT/BCOZ, Dart,
  SourceTree, Postman, Ant Design.
- **SolveServe part-time → full-time** is stated openly so the overlap with Stream I.T. reads as
  deliberate, not as a timeline error. Confirmed by the owner (2026-11-17).
- **OIC is not named** (owner's choice, 2026-11-17): "a Thai government regulator".
- **Python removed from skills** (owner, 2026-11-18): no shipped work used it then.
- **Two pages, shorter** (owner, 2026-12-21). First version listed every skill with evidence; the owner
  found it too long, so the skills are now 7 short lines of mainstream tools (no ERPNext, Frappe,
  PHP and the like), each bullet is one or two lines, and the open-source projects get two bullets
  each. Body text went up to 9.8pt so the two pages read balanced. Python is back, with evidence:
  thai-codeswitch-asr and the motion-bridge and tinyembed tooling. Numbers come from the projects'
  READMEs and benchmark notes, the co-op report or git history.

**Layout** (in `scripts/resume.mjs`)
- Single column, no photo, icons or skill bars (ATS parsers break on columns). Real text, not an image.
- A4, Geist (the site's font), body 9.8pt, name 20pt, margins 11 × 13 mm, dates right-aligned on the
  role line. Black only, to match the site.
- The script fails if the résumé spills onto a third page. If it does, shorten the SolveServe and
  Meducation bullets first.
