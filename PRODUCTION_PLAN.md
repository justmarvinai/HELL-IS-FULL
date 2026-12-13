# Production plan • How to carry the work forward

**Stop for owner testing after every phase.** Continue only on explicit instruction. Use [PROGRESS.md](PROGRESS.md) for the latest checkpoint and [ROADMAP.md](ROADMAP.md) for phase exits. Keep development private and generate the original art with project tools, without Blender, Unity or comparable external suites.

## Requirements map

| Master prompt | Working reference | Main validation |
| --- | --- | --- |
| §§1–7 identity, escalation and physical play | [Game design](GAME_DESIGN.md) | P2 first session, P7 feel review |
| §§8–10 characters, tools and machines | [Game design](GAME_DESIGN.md), [inventory](ASSET_MANIFEST.md) | P3 close-ups, P5 roster audit |
| §§11–15 economy, skills, pacing and ending | [Economy](ECONOMY_DESIGN.md), [tree](SKILL_TREE.md), [game design](GAME_DESIGN.md) | P4 reachability, P5 completion, P6 timing |
| §§16–19 writing, visuals and animation | [Art bible](ART_DIRECTION.md), [inventory](ASSET_MANIFEST.md) | P3 hero review, P7 comparison captures |
| §§20–22 rendering, performance and sound | [Technical design](TECHNICAL_DESIGN.md), [art bible](ART_DIRECTION.md) | P1 capability checks, P8 load and mix |
| §§23–28 interface, controls, persistence and architecture | [Technical design](TECHNICAL_DESIGN.md), [game design](GAME_DESIGN.md) | P2 onboarding, P4 systems, P9 recovery |
| §§29–32 workflow, visual and gameplay quality | [Roadmap](ROADMAP.md), [QA](QA_REPORT.md) | Each checkpoint, full P9 rerun |
| §§33–35 completion and handoff | [QA](QA_REPORT.md), [changelog](CHANGELOG.md) | P10 evidence and distribution |
| Owner instructions | [Decisions](USER_QUESTIONS.md), [Hobby](VERCEL_HOBBY.md) | Every build and before deployment |

## First authorized work queue

| Task | Depends on | Work and stopping condition |
| --- | --- | --- |
| 1B.1 | 1A complete | Recheck tree, confirm package access, compatible runtime versions, redistribution licenses and browser test access. Preserve user files. |
| 1B.2 | 1B.1 | Establish minimal strict, pinned project with clean build, test and static preview. Measure empty boot overhead and verify case-sensitive asset resolution. |
| 1C.1 | 1B.2 | Render one original lit asset with animation and instances. Compare default and forced fallback, record device and any shader differences. |
| 1C.2 | 1B.2 | Prove local physics initialization, contact, high-speed trigger, pause/resume, sound unlock and keyboard/mouse focus. |
| 1C.3 | 1C.1–2 | Combine on one route. Write and restore a versioned test save, verify cache installation and offline cold restart, measure full payload. |
| 1C.4 | 1C.3 | Reproduce from a clean build without external editors. Record local evidence and private hosting checks separately. Resolve incompatibilities before broad production. |
| 2A–C | Foundation viable | Finish a ten-minute chamber with the full interaction loop. Measure first receipt, upgrade, transformed route and repeat play. |
| 3A–C | Stable interaction envelope | Replace all internal test art in that chamber, capture ordinary gameplay and approve a reusable visual and sound standard. |

## Building departments

For each of D1–D6, create a ledger entry covering the following work. D1 establishes quality, D2 tests extension, D3–D4 prove travel and automation, D5–D6 stress scale and deliver the finale.

1. Define the entry view, local problem, shortest solution, high-skill route, one surprise, secret, exit and repeatable recovery.
2. Walk the space without effects. Check aim angles, player clearance, accessible controls, signage, shortcuts, interaction distances, line backpressure and travel back to prior rooms.
3. Integrate the assigned tools, souls and machines. Add 18 finite nodes, four achievements, a contract, accessible cues and save coverage per department. Keep optional branches optional.
4. Dress and light the room, animate machinery and characters, write the PA and placement jokes, build music layers and mix in the busiest section.
5. Play the contract from a fresh preceding save. Reload midway, retry the hardest action, leave and return, compare factory totals with the distant simulation and verify the exit.
6. Review visual captures, sound, performance, memory, full offline availability and payload delta. Resolve missing assets or regressions before treating the room as complete.

## Early risks and responses

| Risk | Early signal | Response |
| --- | --- | --- |
| Private work exposed | An unauthenticated visitor can reach the project, a deployment or an asset | Verify repository visibility and all-domain protection before uploading project content. Keep work local until access is restricted. |
| Hobby terms and planned Steam sale | Eligibility for private development is uncertain | Check current provider terms before hosting and continue local builds independently. |
| Asset growth or update churn | Cold or repeat transfer exceeds budget | Inspect pack deltas, split changing content, reuse texture and audio sources, remeasure. |
| Browser feature divergence | Fallback loses critical cues or physics load fails | Use shared supported effects, local decoders and explicit backend tests before adding content. |
| Poor visual foundation | Silhouettes or targeting fail with HUD hidden | Rework hero set and lighting before multiplying rooms. |
| Simulation exploits | Totals change with camera, save or repeated gate | Replay an identical route with ownership and settlement traces. Block advancement on discrepancies. |
| Save loss between previews | Continue empty on a different host | Use stable origin, migration fixtures, portable saves and tested recovery. |
| Late-game stalls | Frame spikes, excess voices, memory growth | Reproduce with fixed scenarios. Bound effects, contacts and decoded assets before reducing authored density. |
| Economy becomes passive | Active route earns little, long purchase gaps | Compare profiles, fix route incentives and retest with people. |

## Handoff discipline

At each work session read the latest owner instruction, progress, open questions and relevant phase. Inspect the working tree before changing it. Keep changes scoped to the authorized work. Record the task ID, behavior delivered, affected files, checks run, unresolved risks and exact next action. Update the inventory for assets, the design when decisions change, QA for evidence, the changelog for actual changes and progress for current state. Preserve any superseded decision with its reason in the changelog.

Keep records concise. Refer to evidence by build and scenario. Identify issues by severity, reproduction, observed result, expected result, affected save and retest status. No unverified box becomes a pass.

## Release handoff

The final package must include source, original and generated assets, models, materials, textures, shaders, animations, audio, configuration, content and progression data, dependency declarations and lockfile, development and production scripts, verified static build, licenses, documentation, QA results and 0.0.1 notes. Replace planning-only startup text in the README with tested install, development, production build, launch, offline, save recovery and rollback instructions. Verify the package independently of the original working directory.
