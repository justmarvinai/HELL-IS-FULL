# Technical design • Browser first

**Proposed, pending Phase 1 validation · §§20–28.** One local simulation owns the game. Production output is a static application. Every core feature must work without a server once assets are available.

## Environment inventory · 13 December 2026

Windows workspace, Git 2.56.0, Node 22.23.3, npm 10.9.9 and Corepack observed. Chrome, Edge and Firefox executables found. The repository began with the master prompt and a GitHub remote, no commits, package manifest, runtime assets or tests. No project dependencies were installed. Blender, FFmpeg, gltfpack, KTX tools, Playwright and the Vercel CLI were not found on PATH during inspection. These observations do not rule out other installations.

Hardware inventory via CIM was denied. Graphics devices, driver support, WebGPU, WebGL 2, audio, browser automation, storage persistence, package access and hosted deployment are unverified. No benchmark or successful build is implied.

## Confirmed production constraints

- Generate original models, animations, materials, interface art and audio with reproducible project tooling. No Blender, Unity or comparable external editor is permitted in asset creation or builds. See the [asset manifest](ASSET_MANIFEST.md).
- Target current Windows desktop Chrome, Edge and Firefox first. Keep 0.0.1 English-only. Separate copy and subtitle text from stable game IDs. Defer translation work and language selection.
- During private development, serve the complete browser build as static files. Resolve runtime assets relative to the application, keep saves portable and isolate browser caching from gameplay. For the later standalone Electron release, load packaged content locally and test without Vercel, a service worker or an internet connection.

## Candidate decisions and validation

| Area | Preferred approach | Test before committing |
| --- | --- | --- |
| Build | Strict TypeScript, Vite, npm lockfile, project-local test runner and browser harness | Check supported Node and library versions, license terms, clean install, production output and reproducibility on Windows and case-sensitive hosting. Pin verified versions. |
| Graphics | Three.js WebGPURenderer, shared materials and TSL where portable | Compare normal WebGPU and forced WebGL 2 on identical lit, skinned, instanced and animated scenes. Test startup failure, unsupported device and context loss. If parity fails, isolate affected effects or use a dedicated WebGL 2 path. |
| Physics | Rapier 3D WASM, simple collision proxies, custom route sensors | Validate asynchronous local initialization, build paths and offline boot. Compare separate WASM and compatibility bundle for startup size, collision behavior and stability. |
| Audio | Web Audio with local synthesis and decoded buffers | Start on explicit gesture, resume after focus, cap voices, inspect decode and memory cost. |
| Persistence | IndexedDB transactions and portable exports | Probe write/read, failed write, eviction handling, migration, multiple tabs and quota denial. Preserve manual export on failure. |
| Delivery | Static output, same-origin hashed files, service worker and Cache Storage | Test cold install, upgrade, failed download, offline boot, full route and rollback under [Hobby constraints](VERCEL_HOBBY.md). |

Documentation consulted for feasibility only: [Three.js renderer](https://threejs.org/docs/pages/WebGPURenderer.html), [Rapier JS](https://rapier.rs/docs/user_guides/javascript/getting_started_js/), [Vite static deployment](https://vite.dev/guide/static-deploy.html), [service worker lifecycle](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) and [browser storage](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).

## Ownership and data flow

| Boundary | Owns | Contract |
| --- | --- | --- |
| Application | Startup, loading, title, active session, menus, pause, transition, ending and recovery states | Only the active session steps the factory. Menus transfer focus explicitly. |
| Platform | Time, storage, fullscreen, focus, pointer lock, availability and local file transfer | Browser adapters now. Future Electron storage and platform achievements, stats and cloud are independent adapters. No Steam dependency. |
| Content | Stable IDs, tools, machines, rooms, variants, upgrades, achievements, copy and balance tables | Validate references, linked assets, prerequisites and schema on build and import. Separate text from identifiers. |
| Simulation | Player, tools, soul lifecycle, station occupancy, contacts, routing, queues and recovery | Consumes commands on fixed ticks. Produces semantic events independent of camera or frame rate. |
| Progression | Settlement, currencies, unlock graph, objectives, achievements and records | Single transaction per action. Reject duplicates, invalid costs and unmet prerequisites before mutation. |
| Presentation | Scene, camera, animation, lighting, VFX, audio and UI | Reads snapshots and events. A skipped frame, missed sound or disabled effect cannot change income. |
| Development | Asset preparation, test fixtures, simulation and profiling | Separate development entry. Exclude cheats, debug controls, sample saves and production secrets from distribution. |

### Simulation and escalation

Start with a fixed 60 Hz simulation, render interpolation and a bounded catch-up window. Pause on focus or visibility loss. Reset accumulated wall time on resume. Sample input, apply commands, advance motion, resolve ordered contacts, advance machines, commit payouts and publish feedback in that order. Use stable IDs and seeded non-physics choices. Test physics with tolerances across devices.

- **Near.** Active rigid bodies for selected, grabbed, recent, airborne or player-relevant souls. Sweep fast objects across thin triggers, use selective continuous collision detection and substeps, filter collisions, sleep quiet bodies and separate visual deformation from collision dimensions.
- **Routed.** Known belt or gate paths use path distance, velocity, expected exit, slip data and reserved occupancy. Render with instancing. Promote before player contact or a contested junction.
- **Distant.** Process occupied line segments as bounded cohorts with input class, principal, stamp state, count and completion schedule. Render representative flow. A thousand visible or accounted-for souls need not become a thousand rigid bodies.
- **Handoff.** At a tick boundary remove the old owner and transfer exactly once with the same identity, state and value. Split one passenger from a cohort before it can become interactive. Use distance hysteresis and protect selected targets. Under overload trim decorative work first, then defer new admissions through visible queues. Never erase earned value.
- **Recovery.** Track last safe pose, time without progress, out-of-bounds, invalid pose and blocked exits. Restore locally or use the marked return gutter with no payout. Keep an accessible manual reset. Portal exits reserve clearance, transform direction and require separation before re-entry.

### Rendering and frame budget

Aim for 60 FPS at 1920×1080, roughly 16.7 ms per frame. Profile CPU and GPU separately because work can overlap. Start testing at 32, 64 and 128 nearby bodies, then choose caps from measured data. Pool short-lived objects, batch materials, use spatial partitions, culling, level of detail, compressed textures and selective shadows. Dispose department resources after safe handoff. Only move measured bottlenecks to workers or GPU compute if fallback behavior stays equivalent.

| Preset | Image priorities |
| --- | --- |
| Low | Baked fill, simple contact shadows, lower render scale, sparse particles and intact gameplay cues |
| Medium | Selective moving shadows, environment probes, restrained depth fog and antialiasing |
| High | Improved contact, material and shadow quality, local lights, limited bloom and denser effects |
| Ultra | Highest practical reflections, volumetric approximations, portal detail and shadow range after profiling |
| Custom | Separate quality controls, render scale, adaptive target and supported effects with clear fallback reasons |

Keep the UI at display resolution. Allow reduced flash, shake, bob and motion independent of preset. If no backend is usable, show a readable diagnostic with retry and save export. On device loss pause, retain state and rebuild resources or recover to the menu.

## Persistence and offline operation

- Use local slots with schema version, build and content revision, sequence, timestamp and integrity check. Save balances, lifetime gross, upgrades, tools, machine layouts and tune levels, departments, objectives, achievements, tutorial, statistics, settings, ending pages, endless records and subsidiaries. Save queue ownership, remaining work, pending splits and settlement boundaries in one consistent snapshot.
- Restore volatile free-flight passengers to a safe intake with original value and identity. Preserve committed processing and deterministic route state. Do not restore momentary input. Clearly disclose the checkpoint policy. Verify interrupted split, payout, purchase and ending cases.
- Autosave on a short interval, after consequential actions and on pause. Treat visibility loss as a best-effort flush. Offer explicit manual saves. Serialize writes and coordinate a single writer per slot. Rotate last-known-good backups only after a validated commit. Surface storage errors immediately and keep an exportable in-memory state.
- Validate length, format, ranges, identity uniqueness, dependencies and totals before import. Migrate a copy one schema step at a time. Verify it before replacing the current slot. Reject unsupported future formats without overwriting them. Allow recovery from backup or export of damaged data. An integrity check detects damage and offers no anti-cheat guarantee.
- Stage a complete asset manifest per version. Check file counts, hashes, byte estimates and required local decoders. Mark offline readiness only after verification. Preserve prior content during partial updates and active sessions. Activate on safe restart. A missing file must lead to a specific repair prompt. Storage eviction or site-data clearing can remove local caches and saves. Offer export and request persistence when supported.

## Input and accessibility

On Escape, blur, pointer unlock, tab hide or modal entry, cancel held actions and pending charges. Pause and duck audio, restore menu focus, and require an explicit gesture to reacquire the pointer. Preserve settings across Continue and restore keys safely if bindings conflict. Include sensitivity, invert Y, FOV, rebinding, shake, bob, flash, reduced motion, motion blur toggle if present, UI scale, non-color cues, captions and master/music/effects/ambience/voice volumes. Test keyboard traversal and action cancellation across every menu.
