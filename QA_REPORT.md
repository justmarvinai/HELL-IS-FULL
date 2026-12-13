# QA report • 0.0.1

**Baseline · 13 December 2026. No build exists. All 36 release checks are open.** No gameplay, screenshot, performance, hosting, compatibility, economic simulation or human playtest results have been collected. This is the test plan and evidence register.

## Release acceptance register

IDs preserve §33 order. Every row starts **untested**. Change a result only when there is a build ID and supporting evidence. Use pass, fail, blocked or untested. A missing test is never a pass.

| ID | Check and required evidence | Result |
| --- | --- | --- |
| 01 | Launch in supported desktop browsers from cold and warm cache | Untested |
| 02 | Clean production build and complete static Hobby deployment verification | Untested |
| 03 | Main menu visual, keyboard and mouse review | Untested |
| 04 | New Game, Continue, multiple slots and overwrite protection | Untested |
| 05 | First-person movement, aiming, frame pacing and focus recovery | Untested |
| 06 | Full arrival, physical launch, routing, processing and purchase loop | Untested |
| 07 | Expressive soul reactions, impact timing and human feel review | Untested |
| 08 | Combo stamps, breakdown, legitimate loops and exploit prevention | Untested |
| 09 | All 12 archetypes demonstrate distinct behavior | Untested |
| 10 | All eight proposed tools and their distinct uses and upgrades | Untested |
| 11 | All 16 proposed machine families, working automation and backpressure | Untested |
| 12 | All six handcrafted departments, travel and return | Untested |
| 13 | Audit 108 meaningful finite nodes including 36 transformations | Untested |
| 14 | Skill tree traversal, prerequisites, affordability, feedback and completion | Untested |
| 15 | Original 3D asset inventory reconciled to runtime | Untested |
| 16 | No placeholder models or temporary presentation in player paths | Untested |
| 17 | Materials, lighting, animation and effects reviewed against art bible | Untested |
| 18 | Original effects, soundtrack, mix, captions and repeated listening | Untested |
| 19 | Economy simulations, exploit tests and tuning history | Untested |
| 20 | Approximate 2–5 hour progression supported by real first runs | Untested |
| 21 | Fresh unassisted save reaches final contract and completes | Untested |
| 22 | In-engine ending, correct statistics, credits, skip and replay | Untested |
| 23 | Continue without reset, endless growth, challenges, records and optional prestige | Untested |
| 24 | Save, load, backup, migration, corruption, export/import and offline recovery | Untested |
| 25 | Graphics presets, custom settings and audio buses work and persist | Untested |
| 26 | Rebinding, accessibility, focus and reduced effects verified | Untested |
| 27 | Stats and achievements count correctly and survive restoration | Untested |
| 28 | Walk every normal button, shortcut, dialog, cancel and return path | Untested |
| 29 | Measured early, middle, advanced and extreme performance and soak | Untested |
| 30 | Huge balances, rounding, purchases, formatting and repeatable scaling | Untested |
| 31 | Progression blocker register cleared by retest | Untested |
| 32 | Critical crash register cleared by retest | Untested |
| 33 | No essential unfinished work, inactive features or placeholder ending | Untested |
| 34 | Complete runtime manifest verified offline through finale and postgame | Untested |
| 35 | Browser platform boundary reviewed for future Electron packaging | Untested |
| 36 | Consistent recognizable creative identity across all scenes and audio | Untested |

## Owner constraints to verify

- **01–02.** Start with Windows Chrome, Edge and Firefox. Record local and private hosted results separately. Test signed-out access to every URL class and direct assets according to the [privacy checklist](VERCEL_HOBBY.md).
- **15, 18 and 34.** Rebuild original assets from project sources on a clean machine without Blender, Unity or similar tools. Review the generator inventory and confirm all runtime files are bundled.
- **26 and 28.** Verify English interface text, prompts, signs, voiced instructions and matching subtitles. No other language or language selector is required for 0.0.1.
- **35.** Audit platform boundaries and portable save support for the later standalone Electron release. Track packaged desktop verification separately from browser results.

## Reusable test sessions

| Session | Procedure and pass signal |
| --- | --- |
| Q1 · Boot | Clean install, build and static serve. Record actual browser version, hardware, driver, renderer, preset, output resolution, scale, request count, bytes and time to control. Compare normal WebGPU and forced WebGL 2 where supported. Test missing graphics and lost device. |
| Q2 · First shift | Empty storage, no developer shortcuts. Record first control, launch, receipt, purchase, visible transformation and D2. Target comprehension by 60 s, purchase at 30–90 s and transformation by 5 min. Distinguish tester observation from automated timings. |
| Q3 · Physical abuse | Miss, wedge, launch at speed, span two triggers, reverse through a gate, split, rejoin, cancel a grab, jam a line and leave while crossing a simulation boundary. Count every ID, verify one owner, one settlement and accessible recovery. |
| Q4 · Progression | Validate graph IDs, missing prerequisites, cycles, costs, affordability at boundaries, every node effect, achievements and all finite rewards after ending. Run the [economic profiles](ECONOMY_DESIGN.md). Check records after huge rank purchases and replayed events. |
| Q5 · Persistence | Interrupt autosave, import malformed data, load old and newer schemas, exhaust storage, open two tabs, switch origins via export, restore backup, clear cache separately from saves. Assert the last good slot survives failed writes. |
| Q6 · Offline and updates | Complete full install, close browser, disconnect and relaunch. Play through every pack and ending. Repeat with interrupted installation, changed cache, old open tab and rollback. Check local and hosted separately. |
| Q7 · Controls and UI | Rebind every action, invert Y, vary FOV and scale, hold keys during blur, unlock, hide, pause or switch tabs. Check no stuck input. Traverse menus at 1280×720, 1920×1080, 2560×1440 and ultrawide with keyboard and mouse. Check captions and all volume controls. |
| Q8 · Art and sound | Capture the eight scenes below at normal player angles. Compare stills and motion, with audio on and muted, low and high detail, reduced motion and flash. Listen through long production runs for clipping, masking or repetitive lines. |
| Q9 · Performance | Repeat identical saved scenarios and camera paths. Warm up 30 s, sample at least 120 s three times per case. Record median, p95 and p99 frame times, sustained FPS, CPU/GPU timings where available, memory, bodies, draws, voices and stalls. Soak for a full long session with repeated room changes. |
| Q10 · Completion | Run from a new slot without cheats, log real active time separately from pauses, test each document checkpoint, interrupt ending, replay, Continue, earn missing nodes and verify subsidiary restore. Compare results with the ledger. |

### Visual evidence

Capture the starting room, early action, mid-game industrial line, advanced reality manipulation, skill tree, main menu, Heavenly Acquisition and extreme endless play. Inspect composition, lighting, materials, models, hierarchy, character appeal, timing, legibility, clutter, room details, interface and overall identity. Keep representative before/after frames for regressions.

### Load scenarios and acceptance

Start with D1 at ordinary flow, D3 with crossing routes, D5 with chained pulses and D6 endless at hundreds then thousands of represented passengers. Vary nearby rigid bodies independently. At 1080p target 60 FPS on named desktop hardware at a documented preset. Report frame spikes and internal scale alongside averages. Compare settlement totals with rendering quality changed. Repeated travel must not cause sustained growth after warmup. Missing GPU access means a hardware result is blocked.

### Evidence and defects

For each run record date, revision, scenario, environment, seed or save, steps, expected behavior, observed values, evidence location, pass/fail and remaining limitations. Separate deterministic tests, browser automation, human play and measurements. Internal tools may select milestones, spawn groups, inspect and simulate economics, vary costs, test upgrades and profile scenes. Verify they are inaccessible in the release build.

Critical crashes, save loss and progression blockers prevent release. Reproduce, preserve the failing state, repair, add regression coverage and rerun affected sessions. No runtime defects can yet be assessed.
