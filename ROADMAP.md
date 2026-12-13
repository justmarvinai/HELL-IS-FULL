# HELL IS FULL • Roadmap to 0.0.1

**Development authorized · 13 December 2026.** The owner authorized all ten phases in §29. Phase 1A is complete and implementation starts at 1B.1. Phase boundaries are technical reviews. See [owner decisions](USER_QUESTIONS.md) for private development and release constraints.

## Destination

A fresh player can understand a launch and payout in one minute, change the room in five, build a six-department operation over about 2–5 hours, finish an in-engine takeover and keep playing the same save indefinitely. The proposed scope is 12 mechanically distinct souls, eight tools, 16 machine families, 108 permanent upgrades including 36 transformative nodes, six departments, a complete soundtrack and an optional postgame. The [brief](HELL%20IS%20FULL%20MASTER%20PROMPT.md) sets the quality bar.

## Milestones and exit evidence

| Phase | Deliver in order | Evidence required to advance |
| --- | --- | --- |
| 1 · Creative and technical foundation | **1A** Record scope, art bible, systems, economics, QA and owner decisions. **1B** Verify dependencies and static build. **1C** Prove both renderer paths, local physics, storage, audio unlock and offline boot in one small room. | 1A documents reviewed for coverage. For 1B–C, clean reproducible build, dependency lock, capability report, measured payload and cold/warm/offline results. Record private hosted verification separately. |
| 2 · Core gameplay | **2A** First-person controls, input cancellation, interact and charge. **2B** Arrival, launch, catch, redirect, processing and recovery. **2C** Combo stamps, first purchase, basic autosave, active and automatic routes. | Play the first ten minutes from empty storage. Demonstrate a deliberate bank shot, missed shot recovery, one payout per soul, affordable first purchase and reload without duplication. Record timings. |
| 3 · Visual production | **3A** Finish one soul, hammer, processor and room at close range. **3B** Build the shared environment kit, lighting, animation, HUD, sound and effects. **3C** Review in motion across presets. | Capture ordinary player views with and without HUD, a close-up and a busy route on both renderers. Fix weak silhouettes, impact timing or cheap materials before duplicating assets. |
| 4 · Complete systems | **4A** Content registry, economy and upgrade graph. **4B** Department travel, hybrid automation, achievements, stats and challenges. **4C** Save recovery, migration, import/export, menus, rebinding, accessibility and offline updates. | Two connected departments exercise all system boundaries. Test advancing, returning, migrating, losing focus, interrupting a write, changing origin via export, and trading a live group for aggregated flow and back. |
| 5 · Complete content | **5A** Finish D1–D2. **5B** Build D3–D4. **5C** Build D5–D6. **5D** Finish the takeover, results, credits, continuing play, optional prestige, secrets and repeatable challenges. | Each department passes the content checklist in [production](PRODUCTION_PLAN.md). All planned content and 36 transformative nodes demonstrable. An uninterrupted fresh run can reach credits, resume and enter endless. |
| 6 · Balancing | **6A** Run seeded play styles and exploit tests. **6B** Compare with real play sessions. **6C** Adjust routes, costs, accessibility and recovery, then repeat. | Report time distributions, idle gaps, active advantage, stalled paths, optional unlock reachability and human results separately. No forced timer, mandatory rare roll or dead-end specialization. |
| 7 · Polish | **7A** Refine controls, impacts, reactions and mixes. **7B** Refine navigation, copy, onboarding, menus and transitions. **7C** Review all eight visual scenes. | Before/after captures, complete button walk, reduced-motion and subtitle pass, long-session sound review, no placeholder content or missing feedback. |
| 8 · Optimization | **8A** Profile CPU, GPU, memory, audio and network by scenario. **8B** Tune pooling, instancing, visibility, level of detail, compression and adaptive presets. **8C** Repeat stress and soak tests. | Record 1080p results against 60 FPS on specified hardware, stable memory, economy parity under load and a complete Hobby budget report. Re-review image quality after optimization. |
| 9 · Quality assurance | **9A** Freeze a candidate. **9B** Run the full browser, offline, save, accessibility and gameplay matrix. **9C** Fix regressions and repeat affected runs. | Every §33 item has a result and evidence or an explicit gap. No open critical crashes or progression blockers. Verify a fresh unassisted ending, postgame, recovery and update on the candidate. |
| 10 · Full release | **10A** Rebuild independently from pinned sources. **10B** Audit all deliverables and document verified install, run, build, launch and rollback steps. **10C** Deliver the complete English 0.0.1 browser build privately with release notes. | All 36 [acceptance checks](QA_REPORT.md) pass, assets and licenses accounted for, deployable static output verified, limitations disclosed. Preserve the handoff to standalone Electron distribution. |

## Commercial release after browser completion

Package the finished game as a standalone Electron application for Steam. Verify packaged assets, local storage, save transfer, offline startup and a full playthrough without Vercel. Retire private Vercel hosting before commercial distribution. Extra languages remain outside 0.0.1.

## Rules across phases

- Keep a working production route at each playable checkpoint. Run the [Hobby checks](VERCEL_HOBBY.md) from the first build. Do not defer size, save compatibility, accessibility or performance until Phase 8.
- Carry the same test scenes and save fixtures forward. Reopen earlier work if a later phase breaks a requirement. A failed gate becomes a named repair task.
- Record viable partial work without treating it as finished. Unverified evidence stays open. For actual status, consult [PROGRESS.md](PROGRESS.md).
- No calendar dates are promised. Time the first finished room and a subsequent department before estimating remaining production.
