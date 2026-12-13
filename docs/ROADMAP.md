# HELL IS FULL • Roadmap to 0.0.1

**Revision 2 · 13 December 2026.** The floor redesign reopens Phase 2. The fixed chamber of Phase 2A–2C stays as a working prototype whose systems are reused. Phase 2D–2G rebuild the core loop as an explorable factory floor before any visual production starts. Every phase ends with a testable build and a stop until the owner explicitly authorizes the next one. See [owner decisions](OWNER_DECISIONS.md) and [progress](PROGRESS.md).

## Destination

Version **0.0.1 is the complete game**:
- A new player understands bonk, carry, press and file within one minute, automates their first chore within five, and builds a six-department operation over about 2–5 hours.
- An in-engine takeover of Heaven and an ending, then endless play on the same save.
- Scope: 12 soul archetypes, 8 tools, 16 machine families, 108 finite board nodes with 36 transformations, plus benefits and requisitions, 6 departments, 24 achievements, a full soundtrack and an optional postgame.

The [brief](MASTER_PROMPT.md) sets the quality bar.

## Phases and exit evidence

| Phase | Deliver | Evidence to advance |
| --- | --- | --- |
| **1 · Foundation** ✅ | 1A scope, art bible, systems, economy, QA. 1B pinned static build. 1C both renderers, physics, storage, audio unlock, offline boot | Done: build `58ac76c76a30f1b6`, see [QA](QA_REPORT.md) |
| **2 · Core gameplay** | **2A–2C ✅** fixed-chamber prototype, build `922d9a5a5a47a48d`, superseded design | Done. Bank shot, recovery, single settlement, purchases, autosave, reload |
| | **2D Rebuild the base.** Dependency refresh, modular source layout, content registry, level format, character controller, save v2 with v1 migration, dev overlay | Tests green, both renderers boot a graybox level, the walkable controller works, a v1 save migrates, sizes recorded |
| | **2E The Floor, manual loop.** Graybox D1 Bay A, hatches, roaming S1 and S2, bonk, stun, grab, carry, throw and launch, press → Form → Receivables, slips and callouts, capacity and HELL IS FULL, Procurement benefits | A fresh save reaches the first receipt by about 0:40 and the first benefit at 30–90 s. HELL IS FULL appears and resolves. No duplicate or lost value across reload |
| | **2F First automation.** Requisitions, chutes, Bounce Plate, Intake Funnel, Punch-Clock Arm, Bays B–D, Golden soul, jams, rush hour, Development Board shell with tier-1 nodes, D1 contract and freight lift | First automation by about 3 min and a self-running chain by about 9. Contract filed at 13–15 min in simulation |
| | **2G Shift validation.** 15-minute headless simulation, browser scenario on both renderers, first performance sample, owner test build | Timings, captures, sizes and known issues recorded. **Stop for owner testing** |
| **3 · Visual production** | 3A hero set at close range: S1 with hop-waddle and expressions, T1, M1, M2 with its clerk, the D1 kit. 3B shared kit, lighting, animation, HUD, sound and effects. 3C review in motion on every preset | Ordinary player views with and without the HUD, a close-up and a busy floor on both renderers. Fix weak silhouettes, impact timing and cheap materials before duplicating assets |
| **4 · Complete systems** | 4A full content registry, economy and board UI. 4B freight lift, D2, aggregated simulation, achievements, statistics, challenges. 4C save recovery, import and export, menus, rebinding, accessibility, offline updates | Two connected departments exercise every system boundary. Leave and return with matching totals, migrate, lose focus, interrupt a write, move origin by export |
| **5 · Complete content** | 5A finish D1–D2. 5B build D3–D4. 5C build D5–D6. 5D takeover, results, credits, continue, endless, optional subsidiary prestige, secrets | Each department passes the [production checklist](PRODUCTION_PLAN.md). An uninterrupted fresh run reaches the credits and enters endless |
| **6 · Balancing** | 6A seeded bot cohorts and exploit tests. 6B real play sessions. 6C tune and repeat | Time distributions, idle gaps, active advantage, stalls and reachability. Human results reported separately |
| **7 · Polish** | 7A controls, impacts, reactions, mix. 7B navigation, copy, onboarding, menus, transitions. 7C review all eight visual scenes | Before and after captures, a full button walk, reduced-motion and subtitle passes, a long-session sound review |
| **8 · Optimization** | 8A profile by scenario. 8B pooling, instancing, culling, LOD, compression, adaptive presets. 8C stress and soak tests | 1080p results against 60 FPS on named hardware, stable memory, unchanged totals under load, a Hobby budget report |
| **9 · Quality assurance** | 9A freeze a candidate. 9B full browser, offline, save, accessibility and gameplay matrix. 9C fix and rerun | Every §33 check has evidence or an explicit gap. No open crashes or progression blockers |
| **10 · Full release** | 10A independent rebuild. 10B deliverables and license audit, documented install, run, build and rollback. 10C private English 0.0.1 build with notes | All 36 [acceptance checks](QA_REPORT.md) pass. Electron handoff preserved |

**Recommended authorization path.** First authorize **2D–2E**, a playable manual loop on the floor, which is the riskiest new feeling. Work then stops with a 2E test build, so the owner can judge the feel before automation is built on it. Then authorize **2F–2G**. The owner may authorize all four together, in which case the only stop is after 2G.

## After the browser game

Package the finished game as a standalone Electron application for Steam. Verify packaged assets, local storage, save transfer, offline startup and a full playthrough without Vercel. Retire private Vercel hosting before commercial distribution. Extra languages come after 0.0.1.

## Rules across phases

- Keep a working production build at every checkpoint. Run the [Hobby checks](VERCEL_HOBBY.md) from the first build. Do not defer size, save compatibility, accessibility or performance to Phase 8.
- Carry the same test scenes and save fixtures forward. If a later phase breaks a requirement, reopen the earlier work. A failed gate becomes a named repair task.
- Record partial work as partial. Unverified evidence stays open. [PROGRESS.md](PROGRESS.md) is the only source for current status.
- No calendar dates are promised. Time 2E and the first full department before estimating the rest.
