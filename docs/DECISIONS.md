# HELL IS FULL • Decision log

Why the project is the way it is. Add one entry for every decision that changes design, scope, architecture or workflow. Never rewrite an accepted entry: add a new one that supersedes it and mark the old one. Owner instructions are recorded in [owner decisions](OWNER_DECISIONS.md) and always win.

**Status values.** *Proposed* waits for the owner. *Adopted* is in force but not yet reviewed by the owner. *Accepted* is confirmed by the owner or by playtest evidence. *Superseded* names its replacement.

| ID | Decision | Status |
| --- | --- | --- |
| DEC-001 | Pivot from the fixed chamber to The Floor | Adopted, owner review pending (Q-03) |
| DEC-002 | Souls roam, become Forms and are filed at Accounts Receivable | Adopted, owner review pending |
| DEC-003 | Capacity is the pressure: HELL IS FULL | Adopted, owner review pending |
| DEC-004 | Curated sockets and lanes instead of free building | Adopted, revisit after the 2F playtest |
| DEC-005 | Three upgrade surfaces | Adopted, owner review pending |
| DEC-006 | Refresh dependencies before new code | Adopted |
| DEC-007 | Project-owned text level format | Adopted |
| DEC-008 | Deterministic simulation separate from presentation | Adopted |
| DEC-009 | Docs in `docs/`, `CLAUDE.md` as the agent guide | Adopted |
| DEC-010 | Instanced soul crowds | Adopted, verify in 2G and Phase 8 |
| DEC-011 | Aggregated departments, still no offline earnings | Adopted, revisit for endless |
| DEC-012 | Developer overlay behind `?dev=1` | Adopted |
| DEC-013 | Save schema v2 refunds Phase 2 purchases | Adopted |

## DEC-001 · Pivot from the fixed chamber to The Floor

*13 December 2026.*

- **Context.** The owner found that the Phase 2 build gave the player almost no reason to move. They asked for a true 3D incremental game that feels similar to Can 'Em All without copying it.
- **Decision.** The game takes place on an explorable first-person factory floor. Souls arrive and roam, the production chain spans the room, purchases happen where machines will stand, and sealed bays open as you grow. The full design is in [game design](GAME_DESIGN.md), with eight movement reasons, MV1–MV8.
- **Rejected.** A larger chamber with moving targets would keep stationary play. A top-down management layer would lose the physical first-person identity. Free-placement building costs too much scope (see DEC-004).
- **Consequences.** Phase 2 reopens with 2D–2G. The 2A–2C chamber stays as a reference prototype, and its proven systems carry over ([game design](GAME_DESIGN.md) §20). Originality guardrails sit in §3 of the game design and are checked by QA item R2-06.

## DEC-002 · Souls roam, become Forms and are filed at Accounts Receivable

*13 December 2026.*

- **Context.** Hauling a product gives the player a reason to cross the floor (MV2). The product must fit the satire without echoing the reference game's crush-into-cans-and-sell loop.
- **Decision.** The Payroll Press flattens a soul into a Form: a paper document of the same soul, still blinking. Forms are carried in stacks or sent along lanes to the Accounts Receivable window, where a demon clerk stamps RECEIVED and pays. Souls are never destroyed. The routing slip closes at the press, and value settles once, at filing.
- **Why.** Paperwork is already the game's language through slips, payroll and departments. A clerk at a window is a comedic character. Keeping the soul recognizable keeps the humor gentle.
- **Consequences.** Settlement moves from the press to Receivables. Every soul ID must end in a known state (QA R2-04).

## DEC-003 · Capacity is the pressure: HELL IS FULL

*13 December 2026.*

- **Decision.** Each department has a capacity. At capacity the HELL IS FULL sign lights, hatches close and arrivals are turned away and counted. There is no fail state. A crowded floor turns into a bowling alley that pays Strike stamps.
- **Why.** The title becomes the central mechanic. A full floor creates urgency to move and process without punishing the player.
- **Consequences.** Capacity ranks, a turned-away statistic and rush-hour events. QA R2-05 checks that the run never stalls.

## DEC-004 · Curated sockets and lanes instead of free building

*13 December 2026.*

- **Decision.** Machines install into authored sockets, and lanes follow authored routes. Each requisition appears as a blueprint at its location.
- **Why.** It keeps the scope finite, lets level art compose around machines, keeps performance budgets predictable and keeps floors readable. The player still chooses the order, upgrades the ranks and watches each machine being built.
- **Revisit** after the 2F playtest ([game design](GAME_DESIGN.md) §21, question 2).

## DEC-005 · Three upgrade surfaces

*13 December 2026.*

- **Decision.** The Procurement vending machine sells personal benefits. Requisitions on the floor buy machines, lanes, bays and machine ranks. The Development Board holds the 108-node tree from the brief and opens with the Punch-Clock Arm, about 8–9 minutes in.
- **Why.** In-world buying is a reason to walk (MV4). Separating personal, factory and strategic upgrades keeps each one readable and keeps the brief's tree intact. See [skill tree](SKILL_TREE.md) and [economy](ECONOMY_DESIGN.md).

## DEC-006 · Refresh dependencies before new code

*13 December 2026.*

- **Decision.** Task 2D.1 upgrades three 0.169 to 0.187 and Rapier compat 0.14 to 0.21 as an isolated spike. Vite 8 and TypeScript 7 follow later, each as its own measured change.
- **Why.** New rendering code written against r169 would need rewriting. The newer Rapier character controller is needed for 2D.4. The upgrade is cheapest while the codebase is smallest.

## DEC-007 · Project-owned text level format

*13 December 2026.*

- **Decision.** Departments are TypeScript data: ASCII grid layers plus tables for bays, hatches, sockets and lanes. A builder creates merged geometry, colliders, the nav grid and lane graphs. A unit test validates every level.
- **Why.** The owner excludes external editors. Text is diffable, testable and easy for people and agents to edit. See [technical design](TECHNICAL_DESIGN.md).

## DEC-008 · Deterministic simulation separate from presentation

*13 December 2026.*

- **Decision.** `sim/`, `core/` and `save/` never import three.js or the DOM. Rendering, audio and UI read snapshots and events after each fixed tick. Source imported by Node tests uses explicit `.ts` extensions and erasable TypeScript only.
- **Why.** Income cannot depend on frame rate, presets or dropped effects. Headless bot runs and economy simulations stay fast. The Electron port only swaps `platform/` adapters.

## DEC-009 · Docs in `docs/`, `CLAUDE.md` as the agent guide

*13 December 2026.*

- **Decision.** The root keeps only `README.md`, `CLAUDE.md` and a short `AGENTS.md` that points to it. All design and process documents live in `docs/`. The brief moved unchanged to `docs/MASTER_PROMPT.md`, and `USER_QUESTIONS.md` became `docs/OWNER_DECISIONS.md`. Earlier versions stay in Git history under the old root paths.
- **Why.** A clean root, one entry point for coding agents and a faster session start. Project skills in `.claude/skills/` cover the repeatable verify and handoff routines.

## DEC-010 · Instanced soul crowds

*13 December 2026.*

- **Decision.** Distant souls render as one instanced mesh with vertex-shader hop, squash and lean. Held, charged and nearby souls use the full hero mesh with identical timing.
- **Why.** Later departments represent hundreds to thousands of souls within about 450 draw calls. Budgets are in [technical design](TECHNICAL_DESIGN.md).

## DEC-011 · Aggregated departments, still no offline earnings

*13 December 2026.*

- **Decision.** A department you leave runs its automation headlessly for 60 simulated seconds to measure its rate, then pays deterministically while unloaded. Nothing accrues while the game is closed, as decided in Phase 1.
- **Why.** It is deterministic and cheap, cannot be exploited by changing the clock and keeps active play central. An "overnight shift report" for endless play is an open question ([game design](GAME_DESIGN.md) §21).

## DEC-012 · Developer overlay behind `?dev=1`

*13 December 2026.*

- **Decision.** A developer overlay grants currency, spawns souls, scales time, teleports, shows debug layers and logs the player's path. It runs in `npm run dev` and in owner test builds behind `?dev=1`. Phase 10 strips it from the release build and verifies the removal.
- **Why.** Fast iteration and repeatable playtests without exposing cheats in the release.

## DEC-013 · Save schema v2 refunds Phase 2 purchases

*13 December 2026.*

- **Decision.** Migrating a Phase 2 save (schema v1) keeps lifetime statistics and refunds the five Phase 2 purchases as spendable Credits: 60 + 160 + 120 + 190 + 240 = 770 CR. Purchases that never happened are not refunded.
- **Why.** The plate, feeder and twin intake no longer exist in the same form. A refund keeps owner test saves meaningful without inventing machine equivalents.
