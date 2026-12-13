# Production plan • How to carry the work forward

**Revision 2 · 13 December 2026.** Stop for owner testing after every phase and continue only on explicit instruction. [PROGRESS.md](PROGRESS.md) holds the live checkpoint and [ROADMAP.md](ROADMAP.md) the phase exits. Generate all art and audio with project code, without Blender, Unity or comparable suites.

## Requirements map

| Brief | Working reference | Main validation |
| --- | --- | --- |
| §§1–7 identity, escalation, physical play, combos | [Game design](GAME_DESIGN.md) | 2E–2G first shift, Phase 7 feel review |
| §§8–10 souls, tools, machines | [Game design](GAME_DESIGN.md), [assets](ASSET_MANIFEST.md) | Phase 3 close-ups, Phase 5 roster audit |
| §§11–15 economy, tree, pacing, ending | [Economy](ECONOMY_DESIGN.md), [skill tree](SKILL_TREE.md), [game design](GAME_DESIGN.md) | 2G and Phase 6 simulation, Phase 5 completion |
| §§16–19 writing, art, animation | [Art bible](ART_DIRECTION.md), [assets](ASSET_MANIFEST.md) | Phase 3 hero review, Phase 7 captures |
| §§20–22 rendering, performance, audio | [Technical design](TECHNICAL_DESIGN.md), [art bible](ART_DIRECTION.md) | 2D refresh spike, Phase 8 profiling |
| §§23–28 UI, controls, saving, architecture | [Technical design](TECHNICAL_DESIGN.md), [game design](GAME_DESIGN.md) | 2D–2E, Phase 4 systems, Phase 9 recovery |
| §§29–33 workflow, QA, acceptance | [Roadmap](ROADMAP.md), [QA](QA_REPORT.md) | Every checkpoint, full Phase 9 rerun |
| Owner instructions | [Owner decisions](OWNER_DECISIONS.md), [hosting](VERCEL_HOBBY.md), [decisions](DECISIONS.md) | Every build and before any upload |

## Work queue: Phase 2D–2G (awaiting authorization)

Do the tasks in order unless dependencies allow parallel work. Each task ends with `npm test` and `npm run build` passing, and a commit.

### 2D · Rebuild the base

| ID | Task | Done when |
| --- | --- | --- |
| 2D.1 | **Dependency refresh spike.** three 0.187.x, Rapier compat 0.21.x (measure simd-compat). Adapt the current chamber minimally | Tests pass, both renderers boot the chamber, captures and size differences recorded in QA, `keepNames` need re-evaluated |
| 2D.2 | **Restructure and readability.** Move to the [target layout](TECHNICAL_DESIGN.md), add Prettier, rename for clarity, relocate the Phase 1 fixtures. Behavior must not change | All existing tests pass unchanged in intent, the chamber plays identically |
| 2D.3 | **Content registry and level format.** `content/` tables for D1, `levels/d1.ts` graybox, a level builder (merged kit geometry, colliders, nav grid, sockets, lanes) and level-validation tests | The graybox D1 renders on both backends. Validation catches a broken lane and an unreachable socket |
| 2D.4 | **Character controller.** Rapier KCC capsule, walk, sprint, jump, slide, stairs and mezzanine. Input cancellation preserved | You can walk all of D1 including the mezzanine. Tests cover cancellation and collisions |
| 2D.5 | **Save v2.** Schema, validation, migration chain, v1 → v2 refund migration, backup rotation, export and import | Fixture saves for v1, v2, damaged and future schemas behave as specified |
| 2D.6 | **Dev overlay.** `?dev=1`: grant CR, spawn an archetype, time scale, teleport, show colliders and nav grid, performance HUD, path logger | Works in dev and preview. A plan to strip it from release is recorded |

### 2E · The Floor, manual loop

| ID | Task | Done when |
| --- | --- | --- |
| 2E.1 | **Soul lifecycle and AI.** H1 drops S1. Hop-waddle, wander, look-at, flee, stun and recover, Lost & Found, capacity count | Souls roam believably and never stay stuck for more than 8 s in a 10-minute bot soak |
| 2E.2 | **Hammer.** Bonk and stun, charged launch along the aim, perfect window, hopper assist, trajectory preview, bank assist | Phase 2 feel preserved. Long Shot reachable at 10 m |
| 2E.3 | **Grab, carry, throw.** A soul in hand, Form stacks (Grip), dropping into a hopper or onto the counter | No item duplication or loss in tests |
| 2E.4 | **Press and Forms.** Hopper sensor, cycle, physical Form item, slip closure and value, Embers | One soul makes one Form, every time |
| 2E.5 | **Accounts Receivable.** Counter sensor, placeholder clerk, single settlement, wall counter, receipt | One Form pays once, including across a reload |
| 2E.6 | **Capacity.** HELL IS FULL sign, closing hatches, turned-away statistic, rush hour | The sign lights and clears with the expected thresholds |
| 2E.7 | **Stamps and callouts.** The Technique, Route and Incident stamps available in D1, plus the callout UI | Anti-exploit unit tests pass |
| 2E.8 | **Benefits and onboarding.** Vending machine with B1–B4, HUD wallet and contract line, first-90-second prompts, autosave | A fresh save buys its first benefit at 30–90 s in the bot run |

### 2F · First automation

| ID | Task | Done when |
| --- | --- | --- |
| 2F.1 | **Requisitions.** Blueprint signs, hold-E purchase, build animation, socket state, persistence | Purchases survive a reload and cannot double-spend |
| 2F.2 | **Lanes.** Routed-tier chutes, press → Receivables and funnel → press | Items keep their value and ID along lanes. Backpressure works |
| 2F.3 | **Machines M3–M5.** Bounce Plate with angle lever, Intake Funnel, Punch-Clock Arm | Automatic route stamps follow the rules |
| 2F.4 | **Bays B–D.** Budget tape, hatches H2–H4, S2 Inflatable, S12 Golden with escape vent | Capacity and arrivals scale as the sheet says |
| 2F.5 | **Machine ranks.** Admissions, press speed, arm tempo, Receivables window | Visible change at rank 5 (placeholder art is acceptable) |
| 2F.6 | **Events.** Jams with percussive maintenance, rush hour | A jam never destroys items |
| 2F.7 | **Development Board shell.** The 18 tier-1 nodes, purchasable from a list view. The full routing-board UI is Phase 4A | Prerequisites and costs enforced |
| 2F.8 | **Contract and freight lift.** Contract board, promotion, a lift door stub reading "D2 opens in a later phase" | The contract completes in simulation at 13–15 min |

### 2G · Shift validation and handoff

| ID | Task | Done when |
| --- | --- | --- |
| 2G.1 | **Headless 15-minute scenario test** with Newcomer and Precision bots | Timings recorded in QA |
| 2G.2 | **Playwright scenario** on WebGPU and forced WebGL 2: boot, first receipt, benefit, chute, reload, offline restart | Passes, with captures |
| 2G.3 | **Performance sample** of a full D1 floor. Container numbers use software rendering and are labeled as such. The owner measures on their own hardware | Recorded honestly |
| 2G.4 | **Handoff** using the `phase-handoff` skill | PROGRESS, QA, CHANGELOG, ASSET_MANIFEST and README updated. **Stop** |

## Building a department (Phase 3–5 checklist)

D1 sets the quality bar, D2 tests extension, D3–D4 prove travel and staff automation, and D5–D6 stress scale and deliver the finale. For each department:

1. Define the entry view, local movement problem, shortest solution, high-skill route, a surprise, the secret, the exit and the recovery.
2. Walk the graybox without effects. Check aim angles, clearance, signage, shortcuts, interaction distances, lane backpressure and travel back to earlier floors.
3. Integrate the assigned souls, tool and machines. Add 18 board nodes, four achievements, the contract, accessible cues and save coverage. Keep optional branches optional.
4. Dress and light the floor. Animate machines and characters, write the PA and sign jokes, build the music layers and mix in the busiest section.
5. Play the contract from a fresh preceding save. Reload midway, retry the hardest action, leave and return, compare aggregated totals with the live simulation and verify the exit.
6. Review captures, sound, performance, memory, offline availability and payload change. Resolve regressions before calling the department complete.

## Risks

| Risk | Early signal | Response |
| --- | --- | --- |
| Private work exposed | The repository is public (it was on 13 Dec 2026), or a deployment is reachable while signed out | Make the repository private before pushing more work. Follow the [privacy checks](VERCEL_HOBBY.md) |
| Hauling feels like a chore | Testers sigh at the third Form trip | Pull the first chute earlier and make stacks and launches more fun. Never lengthen manual phases to pad time |
| Bigger spaces get confusing | Testers cannot find the window or the requisitions | Signage, floor lanes, the waypoint and the clipboard map. Shrink D1 if needed |
| Crowds cost too much | Frame time grows with loose souls | Tiers, instanced crowds, staggered AI, capacity caps by preset |
| Souls get stuck | Lost & Found fires often | Fix level collision, add nav margins, log stuck positions in dev |
| Free-build scope creep | Requests for arbitrary placement | Keep curated sockets. Revisit only after the 2F playtest |
| Dependency churn | The three or Rapier upgrade breaks features | 2D.1 is an isolated spike. Pin versions and commit the lockfile |
| Economy goes passive | Idle beats active, long gaps between purchases | Compare bot profiles, fix incentives, retest with people |
| Save loss between previews | Continue is empty on another origin | One stable origin, migration fixtures, export and import, tested recovery |
| Late-game stalls | Frame spikes, too many voices, memory growth | Fixed scenarios, bounded effects, then authored density last |

## Handoff discipline

- **At the start of every session:** read the latest owner instruction, [PROGRESS.md](PROGRESS.md), [OWNER_DECISIONS.md](OWNER_DECISIONS.md) and the relevant phase. Inspect the working tree before changing it, and keep changes inside the authorized scope.
- **At the end:** record the task ID, the behavior delivered, the files affected, the checks run, unresolved risks and the exact next action. Update:
  - the asset manifest for assets
  - the design and [DECISIONS.md](DECISIONS.md) when decisions change
  - QA for evidence
  - the changelog for actual changes
  - progress for the current state
- Refer to evidence by build ID and scenario. Report issues with severity, reproduction, observed and expected results, the affected save and retest status. No unverified box becomes a pass. The `phase-handoff` skill in `.claude/skills/` walks through this.

## Release handoff

The final package contains:
- source code and all original and generated assets: models, materials, textures, shaders, animations and audio
- configuration, content and progression data
- dependency declarations and the lockfile, plus development and production scripts
- a verified static build, licenses, documentation, QA results and 0.0.1 notes

Replace the test instructions in the README with tested install, development, build, launch, offline, save-recovery and rollback steps. Verify the package independently of the original working directory.
