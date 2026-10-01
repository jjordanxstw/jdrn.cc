# 02 — Positioning & narrative

## A note on "Senior"

The site should **read** senior: clear judgement, focus, explained decisions. It should **not** claim a
senior title. You are a Chulalongkorn student with ~1 year of professional work. A global hiring
manager who sees "Senior" next to "B.Eng. 2023–present" stops trusting everything after it. When the
work demonstrates senior-level thinking and the title is honest, readers come away with "this person
is ahead of their level", which is the reaction we want.

Title used everywhere: **Software Engineer** (full-stack, product).

## Positioning (the one clear problem)

Across ARTHEN, Meducation, the fintech chat app and PetBridge, the common thread isn't a framework.
It's **the parts of a product that have to be right**: money, orders, auth, sessions, and the data
underneath them. That thread is the focus.

> **Positioning line (draft):**
> I'm a full-stack engineer who works on the parts of a product that can't be wrong: orders,
> payments, auth, and the data underneath them.

Alternates (pick one in review):
- "I build product systems where correctness is the feature: commerce, auth, and data that holds up under load."
- "Full-stack engineer. I care most about the parts users never see until they break."

Khavee AI (3D/real-time avatars) doesn't fit that thread, so it is presented as **range at work**
rather than as the focus. It proves you can ship UI-heavy, real-time product work in a team.

## Narrative arc (intentional, not a diary)

1. **Hook (hero):** what I work on + where I am now. One sentence. No timeline.
2. **Proof, deep (2 case studies):** ARTHEN → Meducation. Each one is a single problem, the decisions,
   and the outcome.
3. **Proof, breadth (1 work entry + compact index):** Khavee at SolveServe; "Also built" table.
4. **Credibility (experience):** short, outcome-first lines.
5. **Why I work this way (About):** TOI → algorithms taught me to think before typing → now I
   design invariants before features. This replaces the "late-night algorithms… the rush" copy.
6. **Close:** what I'm looking for + how to reach me.

## Depth vs. breadth: what stays, what goes

| Item | Decision | Why |
|---|---|---|
| **ARTHEN** commerce platform | **Flagship case study** | Strongest senior evidence: domain core, dependency rule enforced by test, oversell impossible by construction, payment seam, edge runtime |
| **Meducation** | **Case study** | 3-app monorepo, shared contracts, dual auth, SQL-first migrations, free-tier hardening |
| **Khavee AI** @ SolveServe | **Work entry** (short, under Experience/Work) | Paid team work; range |
| **PetBridge** | "Also built" row | Solid but similar to Meducation; RLS + materialized view worth a line |
| **Fintech chat app + admin dashboard** | **Merged** into one "Also built" row | Two cards for one system is padding |
| Calendar app (Index Living Mall) | **Removed as project**; one line under the internship | Intern-level, 2024 |
| "This Portfolio" card | **Removed** | Self-referential; the site itself is the proof |
| LivableSense, Armoire/Outzy | **Excluded** | Prototype-sized (1 and 16 commits) |
| CEDT Summit, BCOZ Camp | **Removed from site**; optional single line on resume | Low signal for global SWE roles |
| TOI Camp 2 | **Keep**, one line (About + resume education) | Signals algorithmic depth; it's the origin of the narrative |
| 31-chip skills grid | **Replaced** by a short "Toolbox" written as prose: what I reach for and why | Shows focus + judgement instead of quantity |

## Junior → Senior, applied

| Brief | Applied as |
|---|---|
| Explains why it matters | Every project opens with the stakes ("an oversold drop means refunding customers who already paid") |
| One clear problem | One problem per case study, stated in one sentence at the top |
| Explains design decisions | "Considered / Chose / Because" decision blocks + annotation mode on the site itself |
| Shows thinking | Constraints and tradeoffs before solutions; "what I'd change" section |
| Balances breadth & depth | 2 deep, 1 medium, 2 one-liners |
| Connects to outcomes | Outcome section with real numbers only (tests, scale, users), with no invented metrics |
| Designs for scanning | TL;DR block per case study; home readable in 30 s; headings that are claims |
| Sounds clear | Plain verbs, no adjectives doing the work, ≤ 20-word sentences in summaries |
| Intentional narrative | The arc above; no dated diary |
| Quality over quantity | 5 projects total instead of 8 + 31 chips |
| Shows focus | Positioning line + "Toolbox" with reasons |
| Tries to explain | Diagrams that teach the system, not decoration |
| Visuals as story | The only decorative image (the sculpture) is captioned and tied to the About story; every other visual is a diagram or a real screenshot |
