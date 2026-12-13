# Technical design • Browser first

**Revision 2 · 13 December 2026 · brief §§20–28.** Part 1 describes the code that exists today, the Phase 2 chamber at build `922d9a5a5a47a48d`. Part 2 is the target architecture for the floor redesign in [game design](GAME_DESIGN.md). Part 2 is a plan: nothing in it is implemented or measured yet.

## Constraints that never change

- **Static output only.** One Vite build served from the site root, compatible with Vercel Free Hobby. No serverless functions, middleware, accounts, remote databases, analytics, runtime CDNs or remote generation. See [hosting](VERCEL_HOBBY.md).
- **Project-owned assets.** All art and audio come from project code: procedural meshes, canvas and TSL textures, Web Audio synthesis, and Node tools that bake output into the build. No Blender, Unity or comparable suites, no asset packs, no remote generation services.
- **Targets.** English only for 0.0.1. Desktop keyboard and mouse. Windows Chrome, Edge and Firefox first. 60 FPS at 1080p on reasonable hardware, measured and never claimed.
- **Later Electron release.** Keep platform code behind adapters. The game must also run without a service worker, Vercel or an internet connection.

# Part 1 · What exists (Phase 2 chamber)

About 1,500 lines of strict TypeScript. The style is very dense: single-letter names and several statements per line. Plan a readability pass when code moves (task 2D.2).

| File | Role | Keep / change in 2D |
| --- | --- | --- |
| `src/main.ts` (311 lines) | Boot, WebGPU/WebGL 2 renderer, title, pause, upgrade board, HUD, input, pointer lock, autosave cadence, frame loop | Split into `main.ts`, `app/`, `platform/input` |
| `src/shift.ts` (387) | **Simulation.** Fixed 60 Hz, two Rapier ball bodies, hand-rolled player clamp, hammer charge, bank assist, swept press plane, stamps, `priceSlip`, settlement, feeder, 5 upgrades. No three.js import, so it is testable in Node | Logic moves into `sim/`. Keep `priceSlip`, the settlement invariants and the input cancellation |
| `src/payroll.ts` (53) | IndexedDB v1 "intern" book, validation, serialized revision-checked writes | Becomes `save/` v2 with migration from v1 |
| `src/chamber.ts`, `src/floor.ts` (445) | Procedural room, press, plate, desk, gate, glow sprites, trajectory dots, first-person mallet | Replaced by `render/kit`, `render/machines`, `render/viewmodel` |
| `src/soul.ts` (122) | Skinned flame body with 2 bones, face, hands, slip, halo | The S1 reference. Add hop-waddle and an instanced crowd variant |
| `src/audio.ts` (47) | Oscillator cues per signal | Becomes `audio/` with buses and a cue table |
| `src/offline.ts`, `scripts/pack.mjs`, `scripts/worker.js` | Explicit offline install, verified SHA-256 manifest, budget check, cache rollover | Keep. Raise budgets per phase |
| `src/rig.ts`, `src/store.ts` | Phase 1 fixtures used only by `tests/fixture.test.mjs` | Keep as regression fixtures until 2D.2, then delete or move under `tests/` |

**Techniques worth keeping.**
- Catch-up capped at 125 ms, and wall time reset on resume.
- Escape, blur, hidden tab and pointer unlock all cancel held input.
- CCD plus a swept plane for fast entry into thin triggers.
- One-way state changes before publishing a receipt, so an action cannot settle twice.
- Validated saves with revision-checked transactions and a session-only fallback.
- `esbuild.keepNames`, because r169 keys node materials by constructor name. Recheck after the upgrade.

# Part 2 · Target architecture

## Dependency refresh first (task 2D.1)

| Package | Pinned | Latest on 13 Dec 2026 | Plan |
| --- | --- | --- | --- |
| three, @types/three | 0.169.0 | 0.187.0 | **Upgrade before writing new rendering code.** WebGPURenderer and TSL changed a great deal since r169. Recheck the `keepNames` workaround, WebGL 2 parity, bundle size and both renderer captures |
| @dimforge/rapier3d-compat | 0.14.0 | 0.21.0 | Upgrade. Use the `KinematicCharacterController`. Measure `rapier3d-simd-compat` for speed against bundle size |
| vite | 7.3.6 | 8.4.2 | Stay on 7 during 2D. Upgrade to Vite 8 (Rolldown) later as its own measured change |
| typescript | 5.9.3 | 7.0.2 | Stay on 5.9. TS 7 (native compiler) later, as its own change |
| playwright | 1.63.0 | 1.66.0 | Keep unless the cloud browser image requires otherwise |

Run the refresh as a spike on its own commit. Pass the Node tests, build the same scenes, compare captures and sizes, and record everything in [QA](QA_REPORT.md). Pin exact versions and commit the lockfile.

## Module layout

```
src/
  main.ts          boot: capability check, renderer, app state machine
  app/             DOM UI: title, pause, HUD, clipboard map, Development Board, settings
  core/            fixed-step loop, event bus, seeded RNG, IDs, math, integer/decimal money
  content/         DATA ONLY: souls, tools, machines, benefits, requisitions, board nodes,
                   departments, contracts, achievements, English copy (stable IDs, no logic)
  levels/          per-department ASCII layouts + socket, lane and bay tables
  sim/             deterministic game state — never imports three.js or the DOM
    world.ts         Rapier world, collision groups, sensors, queries
    player.ts        character controller, tool use, carrying
    souls/           lifecycle, steering AI, archetype behaviours
    items/           Forms, Dossiers, Embers
    machines/        press, receivables, plate, funnel, arm, … (state machines)
    logistics/       chutes, belts, tubes (routed tier)
    economy/         slips, stamps, settlement, wallet, prices
    progression/     benefits, requisitions, board, contracts, achievements, stats
    tiers/           active ↔ routed ↔ aggregated handoff
  save/            schema v2, validation, migration chain, export/import (pure)
  render/          three.js presentation: reads sim snapshots and events, never mutates sim
    kit/             procedural modular environment from level data
    materials/       shared materials, TSL and canvas textures
    souls/ machines/ items/ fx/ viewmodel/
  audio/           Web Audio synth, mixer buses, voice limits, cue table
  platform/        IndexedDB storage, offline worker client, input, pointer lock,
                   fullscreen, visibility — Electron adapters later
  dev/             developer overlay and cheats (excluded from release builds)
tests/
  unit/            node:test for core, sim, economy and save
  sim/             headless shift scenarios and bot profiles
  browser/         Playwright smoke, renderer parity, captures
scripts/           pack.mjs, worker.js, shift-sim.mjs (planned)
```

**Dependency rules.**
1. `content/` and `levels/` are plain data. `sim/`, `save/` and `core/` depend only on each other, `content/`, `levels/` and Rapier, never on `render/`, `app/`, `platform/` or the DOM.
2. `render/`, `audio/` and `app/` read an immutable snapshot plus events after each tick. A dropped frame, a missed sound or a disabled effect can never change income.
3. Files imported by Node tests use explicit `.ts` import extensions and erasable TypeScript only: no `enum`, `namespace` or parameter properties. Node runs them with native type stripping. Use explicit extensions everywhere for consistency.
4. Stable string IDs from `content/` are the only cross-references in saves. Display text lives with content and is never used as an ID.

## Simulation

**Tick order (60 Hz, fixed).**
1. Input commands
2. Player controller and tool actions
3. Soul AI at 20 Hz, staggered
4. Physics step
5. Contacts and sensors (hoppers, swept planes)
6. Machines
7. Logistics lanes
8. Settlement
9. Progression (unlocks, contracts, achievements)
10. Publish events and snapshot

Render interpolates between snapshots. Catch-up is bounded and wall time resets on resume.

**Simulation tiers.** The economy must not depend on the tier.

| Tier | Who | How |
| --- | --- | --- |
| **Active** | Souls and items near the player, in flight, held, contested, or on machine intakes | Rapier dynamic bodies, CCD for fast flights, sleeping when calm. Start with ≤ 40 bodies in D1 and measure caps at 32/64/128/256 |
| **Routed** | Items on chutes, belts and tubes, souls in queues | Path distance, speed and reserved occupancy, with no rigid body. Promote to active when a player or event touches them |
| **Aggregated** | Departments that are not loaded | When you leave, run that department's automation headlessly for 60 s of simulated time to measure its rate and mean value. While you are away it pays deterministically with integer remainder accumulators. On return it rebuilds a plausible floor with all value accounted for |

**Handoff.** Move ownership at a tick boundary, exactly once, keeping identity, slip and value. Use distance hysteresis and protect the selected target. Under overload, trim decorative work first, then defer admissions through visible queues. Never erase earned value.

**Souls.**
- **Steering** on a 2D nav grid baked from the level: wander, seek, flee and separation through a spatial hash.
- **Locomotion** with hop impulses on dynamic bodies, so being hit mid-hop stays physical. Archetypes are parameter sets (speed, curiosity, fear radius, mass, restitution, special behavior) in `content/souls`.
- **Recovery.** Track the last safe pose and time without progress. Stuck for more than 8 s or out of bounds sends the soul to the Lost & Found chute: same ID, no payout. A manual reset stays available.

**Player.** Rapier `KinematicCharacterController` with a 1.8 m capsule, autostep about 0.3 m, a maximum slope around 45°, snap-to-ground, and the slide state. Souls give way under a soft push. This replaces the hand-rolled clamp in `shift.ts`.

**Machines.** Each machine is a state machine: ready, intake, work, release, blocked, jammed, recovery. Hoppers are sensors plus swept checks for fast entries. Outputs reserve space before releasing, which provides backpressure.

## Levels: a project-owned format

Departments are authored as text: ASCII grid layers with 1 m cells, plus typed tables for bays, hatches, sockets and lanes. This is quick to iterate, diffable, easy for agents to edit and needs no external editor.

```ts
// levels/d1.ts (illustrative)
export const D1 = {
  layers: [{ y: 0, rows: [
    '############################',
    '#cccccccccccc#ddddddddddddd#',
    '#bbbbbbbbbbbb#aaaaaaaaaaaaa#',
  ]}],
  bays: [{ id: 'A', glyph: 'a', capacity: 10, hatches: ['H1'], sealed: false }],
  sockets: [{ id: 'D1.press.A', at: [20, 6], face: 'W', accepts: ['M1'] }],
  lanes: [{ id: 'D1.chute.press-recv', from: 'D1.press.A', to: 'D1.recv', path: [[20, 6, 3], [9, 6, 3]] }],
}
```

The level builder generates:
- merged render geometry per bay from the modular kit
- static colliders
- the nav grid
- socket and lane graphs
- signage anchors

Validate every level in a unit test: closed walls, reachable sockets, lanes connecting real sockets, hatches over the floor and the freight lift reachable.

## Rendering

- **Renderer.** WebGPURenderer with automatic WebGL 2 fallback and the forced `?renderer=webgl` path, both kept at parity. Device loss pauses and offers recovery from the last save.
- **Static kit.** Procedural modules merged per bay, shared materials, vertex-color ambient occlusion and wear, and a few shadow-casting lights. Effects such as fog volumes, reflections and restrained bloom are added only when a comparison shows they read better.
- **Crowds.** Souls render as an `InstancedMesh` with shader vertex animation for hop, squash, lean and stretch, and per-instance attributes for color, expression and accessory. The held, charged or nearest souls get the full-detail hero mesh. Forms and Embers are instanced as well.
- **Presets.** Low, Medium, High, Ultra and Custom, as planned in the brief. Keep the UI at display resolution. Reduced flash, shake, bob and motion are independent of the preset.

**Initial performance budgets**, to be measured and revised:

| Scene | Active bodies | Represented souls | Draw calls | Triangles | Frame |
| --- | ---: | ---: | ---: | ---: | --- |
| D1 full floor | ≤ 40 | ≤ 60 | ≤ 250 | ≤ 600k | 16.7 ms at 1080p |
| D3–D5 busy | ≤ 128 | ≤ 600 | ≤ 400 | ≤ 1.2M | 16.7 ms |
| D6 endless | ≤ 150 | ≤ 2,000 | ≤ 450 | ≤ 1.5M | 16.7 ms |

Profile CPU and GPU separately. Record the hardware, browser, backend and preset for every number. The owner's machine is an RTX 5060 Ti. Also measure Low on an integrated GPU.

## Persistence

- **Save v2** stores: wallet (Credits, Energy, Influence), lifetime statistics, benefits, tools, per-department bays, socket types and levels, lanes, hatch ranks, unfiled items (Forms and Dossiers with values), loose soul counts, contracts, board nodes, achievements, tutorial flags, settings, ending pages and endless records.
  - Finite money is integers. Endless values use canonical decimal strings with a format version.
- **Volatile state is not saved**: soul positions and AI, flights and open slips. On load, loose souls respawn at hatches up to the saved count, and unfiled items return to their nearest output tray. Nothing is duplicated or lost.
- **Migration** runs one schema step at a time on a copy, is verified, then replaces the original. **v1 → v2:** keep the lifetime statistics and refund the installed Phase 2 purchases (60 + 160 + 120 + 190 + 240 CR) as spendable Credits. Unsupported future schemas are refused without being overwritten.
- **Keep from Phase 2:** serialized writes, revision checks inside IndexedDB, the session-only warning, rotating last-known-good backups, export and import with validation, and one writer per slot.

## Offline and delivery

Keep `scripts/pack.mjs` and `scripts/worker.js`: a verified SHA-256 manifest, explicit install, repair and cache rollover only after old tabs close. Raise the per-phase budget constants deliberately, by the targets in [hosting](VERCEL_HOBBY.md). The current Phase 1 limits are 60 files and 8 MB gzip. Later departments can load lazily, but the offline install must cache everything.

## Input and accessibility

Escape, blur, pointer unlock, a hidden tab or opening a modal cancels held actions and charges, pauses, ducks audio, restores menu focus and requires a new gesture to capture the pointer. Settings to provide:
- sensitivity, invert Y, FOV and rebinding
- shake, bob, flash, reduced motion and UI scale
- non-color cues, captions, and master, music, effects, ambience and voice volumes

Settings persist across Continue. Test keyboard traversal and cancellation in every menu.

## Platform boundary

`platform/` holds browser adapters for storage, offline, fullscreen, pointer lock, visibility and file transfer. Future Electron adapters (local files, Steam achievements, stats and cloud) implement the same interfaces. No Steam code or claims before it exists.

## Developer tools

`dev/` provides an overlay: grant currency, spawn an archetype, set the time scale, teleport to a socket, unlock a node, show simulation tiers, colliders and the nav grid, a performance HUD, and a path logger that records the player's route and idle time for the floor-flow test (QA session Q11). It is available in `npm run dev` and in owner test builds behind `?dev=1`. Phase 10 strips it from release builds with a build flag and verifies that it is gone.

## Testing

| Layer | Tooling | Runs |
| --- | --- | --- |
| Unit | `node --test` on core, sim, economy, save and level validation | `npm test`, every change |
| Scenario | Headless shift simulator, bots on real `sim/` code with an accelerated clock | `npm test` (short), `scripts/shift-sim.mjs` (cohorts) |
| Browser | Playwright: boot, renderer parity, scripted shift, offline install, recovery, captures | Before every handoff |
| Performance | Fixed saves and camera paths, 30 s warm-up, 3 × 120 s samples | From Phase 4, then Phase 8 |

---

## History

**Phase 1 (`58ac76c76a30f1b6`)** proved WebGPURenderer with WebGL 2 fallback on r169 and found the `keepNames` fix for minified material lookup. It also proved:
- a Rapier 0.14 compat bundle with embedded WASM, about 762 kB gzipped
- a downward swept sensor with CCD
- a gesture-unlocked Web Audio cue
- an IndexedDB test counter
- a verified offline install

Runtime licenses: Three.js MIT, Rapier Apache-2.0, Anton and IBM Plex Mono under SIL OFL 1.1, all bundled locally with notices in `dist/licenses.txt`.

**Phase 2 (`922d9a5a5a47a48d`)** added the first-person chamber, input cancellation, two arrival lanes, stamps, the plate, the feeder, five purchases, the quota gate and the v1 book. The same build ID reproduced byte for byte on Linux on 13 December 2026. See [QA](QA_REPORT.md).
