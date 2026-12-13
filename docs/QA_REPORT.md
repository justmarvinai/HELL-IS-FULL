# QA report • 0.0.1

**Revision 2 · 13 December 2026.** The runnable build is still the Phase 2 chamber, build `922d9a5a5a47a48d`. The design has since moved to revision 2, The Floor (see [game design](GAME_DESIGN.md) and [decisions](DECISIONS.md)). The chamber evidence below therefore proves the engine, physics, saving and offline foundations, not the final loop. All 36 release checks remain open. No human playtest or hosted result is recorded.

## Cross-platform rebuild · 13 December 2026

Documentation-only session. No source file changed. Linux cloud container, Node 22.23.5, npm 10.9.9, Playwright's bundled Chrome for Testing 158.0.8127.88, headless, **no GPU** (software rendering).

- **Install.** `npm ci --ignore-scripts --no-audit --no-fund` from the committed lockfile succeeded.
- **Tests.** `npm test` passed 10 of 10 Node tests in about 0.44 s.
- **Build.** `npm run build` passed the strict type check, Vite and packing. It produced build `922d9a5a5a47a48d` with 10 files, 2,751,660 raw bytes and 984,298 gzip bytes. `scripts/pack.mjs` derives the ID from every output file's path, size and SHA-256, so the Linux output is byte-identical to the Windows QA build. This is the first cross-platform reproduction.
- **Browser.** `node tests/browser.mjs chromium` ran under a 300 s limit. It wrote the title, automatic-renderer and forced WebGL 2 captures to `.artifacts/phase2-chromium-*.png`, then hit the limit before finishing. **Not a pass.** Software rendering is too slow for the full scenario. Rerun on GPU hardware, or with a longer limit, before relying on it.
- **Design review.** The captures and source confirm what triggered revision 2: the opening soul waits about 1.5 m in front of the player with the press about 3.5 m behind it, and the first click from the spawn view pays. There is no reason to move.

## Core gameplay evidence · 922d9a5a5a47a48d

Working tree over `f1aa221`, npm package `0.0.1-phase.2`, lockfile SHA-256 `C59CCED5FE5A101084CB7A914CF5859C68AA854A724D9BF388F1E4363D69F5A9`. Windows, Node 22.23.3, npm 10.9.9, RTX 5060 Ti, NVIDIA driver 617.42. Chromium measurements use headless desktop profiles, the fixed test detail level at 1920×1080 with requested antialiasing and 1× scale. Each value is one observed run. No FPS or human pacing claim.

| Browser | Cold WebGPU | Warm WebGPU | Forced WebGL 2 | Offline restart WebGPU |
| --- | ---: | ---: | ---: | ---: |
| Chrome 158.0.8127.109 | 3,345 ms | 1,937 ms | 3,302 ms | 2,072 ms |
| Edge 159.0.4402.55 | 3,558 ms | 1,906 ms | 3,259 ms | 3,367 ms |

| Automated session from first target | First receipt | Plate bought | Powered receipt | Feeder bought | First automatic receipt |
| --- | ---: | ---: | ---: | ---: | ---: |
| Chrome | 4.1 s | 19.8 s | 22.7 s | 53.7 s | 61.1 s |
| Edge | 5.5 s | 21.4 s | 24.4 s | 53.5 s | 60.9 s |

- **2A.** Tested cancellation on Escape and a blur event, mute, board entry, resumption, click and arrow aim. The persistent headless profiles reported no pointer capture on the initial sample. A separate Chrome check against the live preview at 1440×810 confirmed pointer capture. Releasing it while charging paused immediately. After resuming, the balance remained zero until the next deliberate strike. Keyboard movement, recall and a 10 CR payment followed.
- **2B.** The two browser runs caught a soul, turned away, threw, observed a return without payment, reset the view and filed four manual banks. Simulation tests also cover an in-flight catch, set down, physical contact between two souls, a redirect and duplicate settlement rejection.
- **2C.** Starting at zero, a direct receipt plus four banks paid 70 CR. The plate cost 60 CR. A powered bank yielded 17 CR, leaving 27 CR across reload and renderer switch. Eight further powered banks, a 160 CR feeder and one automatic payment left 20 CR. Corrected the test's initial 22 CR expectation after checking the arithmetic. Both browsers restored 20 with the HTTP server stopped and paid the next direct delivery exactly once to reach 30.
- **Ten-minute scenario.** The Node test runs the real fixed-step simulation for 600 active seconds with scripted inputs and a book reload. At a six-second cadence the first receipt was observed by 1.67 s, the plate was purchased at 36.67 s and the feeder at 96.67 s. One manual interception, a second intake and feeder stop/restart were included. Final totals were 96 deliveries, 79 automatic, 11 manual banks, 1,595 gross CR and 181 Energy. The contract passed. Faster scripted browser play bought the plate before the 30–90 second design window. Human timing and balancing remain open.
- **Recovery.** Chrome showed the missing graphics diagnostic, fell back to WebGL 2 with WebGPU blocked and continued in session-only mode when storage was denied. Chrome and Edge both passed forced context loss and retry, interrupted install, retry, eviction detection, repair and offline restart. A revision-only Chrome update and rollback retained the book. The first update rehearsal timed out during concurrent tests. A repeat with a two-second activation window passed both transitions. Actual content migration remains open.
- **Firefox 162.0.** A separate headless browser completed a direct delivery with synthetic mouse input, then restored the 10 CR book after reloading on forced WebGL 2. Automatic selection also used WebGL 2. Offline restart, sound, pointer capture and WebGPU are unverified on Firefox.
- **Reproduction.** A fresh directory with copied source inputs passed offline npm ci from the local cache in 107.56 s, all ten Node tests and a 43.58 s build including type checks and packing. All ten SHA-256 file hashes matched the preview build. This is a same-machine reproduction.

The local static candidate contains 10 files, 2,751,660 raw bytes and 984,298 gzip body bytes. The intact install took 10 requests including the worker. The cache holds 9 verified files, 2,748,575 bytes raw. The loopback server saw 9 successful cold requests totalling 976,864 gzip bytes, 3 warm requests totalling 2,042 bytes and zero requests during offline restart for both browsers. Tested case sensitivity with an incorrect mark path. Preview at 127.0.0.1 port 4174 served the expected title and worker revision. No upload or deployment. Provider terms, protection and quotas remain open.

Local evidence is in `.artifacts/phase2-chrome.json`, `.artifacts/phase2-msedge.json` and the matching `-title.png`, `-auto.png` and `-gl.png` captures. Reproduce with the [README](../README.md) commands. Human feedback on feel, audio, onboarding and the test quota is pending.

## Foundation evidence · 58ac76c76a30f1b6

Source is the working tree over `f1aa221`. Lockfile SHA-256 is `BA6FEB88AD8BA36AD08BC92A3D6E56B8F20F7BE0067D04FD04383BC781AB46F5`. Windows, Node 22.23.3, npm 10.9.9, RTX 5060 Ti, NVIDIA driver 617.42. Headless measurements below use the fixed chamber at 1920×1080, 1× scale and requested antialiasing. Single observations measure navigation to the ready mark, with no FPS or player experience claim.

| Browser | Cold WebGPU | Warm WebGPU | Forced WebGL 2 | Offline restart WebGPU |
| --- | ---: | ---: | ---: | ---: |
| Chrome 158.0.8127.109 | 3,075 ms | 1,118 ms | 2,484 ms | 1,292 ms |
| Edge 159.0.4402.55 | 3,630 ms | 847 ms | 2,376 ms | 1,554 ms |

- **1B.1–2.** Verified installed versions and runtime license files. Empty Vite page plus entry totalled 872 bytes, 551 gzipped. Chrome reached its mark at 850 ms in one separate run. The empty page lacked a favicon. Production uses its own local mark. Both Vite dev and the production preview completed a Chrome drop.
- **1C.1.** Initially both production paths reported incompatible materials after minification. Preserving constructor names fixed the error. Compared Chrome captures at 1440×810 and recorded final 1080p captures for both Chromium browsers. No shader errors or missing scene elements observed on retest. Both browsers recovered from forced WebGL context loss by reloading. Chrome showed a diagnostic with both APIs unavailable and automatically selected WebGL 2 with WebGPU blocked.
- **1C.2.** Three Node tests passed, including 60 consecutive WASM cycles with different idle phases, downward high-speed crossing, duplicate command suppression and schema rejection. In Chrome and Edge, a mouse click started the drop, Escape held it for 1.75 s without changing the count, resume completed it, and diagnostics reported crossed sensor, plate contact and running audio. Mute, keyboard drop and simulated window blur also passed. Physical listening and real tab-switch review are left to the owner.
- **1C.3.** Both browsers restored two completed tests. A deliberately damaged download failed verification. Retrying reused valid entries. Deleting the notices entry prompted a successful repair. With the local server stopped, a new browser process on the same profile restored two and completed a third. Chrome also passed denied-storage fallback plus a service worker revision change and rollback with identical assets, retaining the previous cache until tabs closed and preserving the count. Different content and gameplay save migration remain untested.
- **Firefox 162.0.** Separate installed headless Firefox smoke test in a same-origin frame. Automatic WebGL 2 reached ready at 8,783 ms, completed one drop and restored it under forced WebGL 2. Firefox WebGPU, offline restart, sound and focus behavior remain unverified.
- **1C.4.** A separate empty directory with copied source inputs passed `npm ci --offline --ignore-scripts --no-audit --no-fund` using the populated npm cache in 70.27 s. Tests passed. Strict type check, Vite and packing took 42.86 s together. SHA-256 file comparisons matched all ten original output files. This is a same-machine reproduction.

### Static delivery measurements

The local candidate directory contains 10 files and 2,727,482 bytes. It would be the upload input. No upload occurred. The case-sensitive loopback test server rejected incorrect casing, served the supported MIME types and used immutable hashed assets and revalidated entry files. Measurements count successful gzip response bodies excluding headers. Cold boot used 9 requests and 967,355 bytes per browser. Warm boot used 3 requests and 1,525 bytes. A separate intact Chrome installation fetched 10 responses including the worker, 974,790 bytes. Cache Storage held 9 verified files totalling 2,724,397 uncompressed bytes. Offline startup used zero server responses. These observations fit the current [local budgets](VERCEL_HOBBY.md). Vercel eligibility, access protection, quota, cache policy and deployed behavior remain unverified.

Run the [documented tests](../README.md) to reproduce. Local evidence includes `.artifacts/chrome.json`, `.artifacts/msedge.json`, and corresponding `-auto.png` and `-gl.png` captures. Test profiles and captures are excluded from Git and the build. No release criteria are closed by this fixture.

## Release acceptance register

IDs preserve the order of brief §33. Every row starts **untested**. Change a result only when there is a build ID and supporting evidence. Use pass, fail, blocked or untested. A missing test is never a pass.

| ID | Check and required evidence | Result |
| --- | --- | --- |
| 01 | Launch in supported desktop browsers from cold and warm cache | Untested |
| 02 | Clean production build and complete static Hobby deployment verification | Untested |
| 03 | Main menu visual, keyboard and mouse review | Untested |
| 04 | New Game, Continue, multiple slots and overwrite protection | Untested |
| 05 | First-person movement, aiming, frame pacing and focus recovery | Untested |
| 06 | Full arrival, bonk, carry or launch, processing, filing and purchase loop | Untested |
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

### Revision 2 design checks

These test the promises of The Floor. They sit beside the register and close only with human playtest evidence.

| ID | Check and required evidence | Result |
| --- | --- | --- |
| R2-01 | **Movement matters.** In a 15-minute D1 run from a new save, testers move with purpose. Record the Q11 path log and ask "Did you ever have nothing useful to do but stand still?" | Untested |
| R2-02 | **Every automation replaces a chore.** Each requisition in the D1 sheet removes a task the tester has already performed by hand | Untested |
| R2-03 | **Visible growth.** Captures of the same D1 view at 0, 5 and 15 minutes show new machines, lanes and opened bays | Untested |
| R2-04 | **Souls are never destroyed.** Every soul ID ends as a Form, a Dossier, Lost & Found or still on the floor. Matches simulation totals | Untested |
| R2-05 | **Capacity is pressure, not failure.** HELL IS FULL lights, closes hatches and clears. The run cannot stall or soft-lock | Untested |
| R2-06 | **Originality.** Compare the floor, products, terminology and UI against the guardrails in [game design](GAME_DESIGN.md) §3. Nothing reads as a copy of a reference game | Untested |

## Owner constraints to verify

- **01–02.** Start with Windows Chrome, Edge and Firefox. Record local and private hosted results separately. Test signed-out access to every URL class and direct assets according to the [privacy checklist](VERCEL_HOBBY.md).
- **15, 18 and 34.** Rebuild original assets from project sources on a clean machine without Blender, Unity or similar tools. Review the generator inventory and confirm all runtime files are bundled.
- **26 and 28.** Verify English interface text, prompts, signs, voiced instructions and matching subtitles. No other language or language selector is required for 0.0.1.
- **35.** Audit platform boundaries and portable save support for the later standalone Electron release. Track packaged desktop verification separately from browser results.

## Reusable test sessions

| Session | Procedure and pass signal |
| --- | --- |
| Q1 · Boot | Clean install, build and static serve. Record actual browser version, hardware, driver, renderer, preset, output resolution, scale, request count, bytes and time to control. Compare normal WebGPU and forced WebGL 2 where supported. Test missing graphics and lost device. Label software-rendered container runs as such. |
| Q2 · First shift | Empty storage, no developer shortcuts. Record first bonk, first Form, first filing, first benefit, first requisition, Punch-Clock Arm, Development Board and contract. Compare against the first-fifteen-minutes beats in [game design](GAME_DESIGN.md) §16: comprehension by 60 s, first purchase at 30–90 s, first automation by about 3 min, contract at 13–15 min. Keep tester observations apart from bot timings. |
| Q3 · Physical abuse | Bonk mid-hop, grab from a crowd, throw a soul through a hatch, wedge one in the hopper throat, launch at speed across two sensors, drop a Form stack mid-sprint, jam a lane, fill the floor to capacity, cancel a grab, and leave a department while items are in flight. Count every ID. Verify one owner, one Form, one settlement and an accessible recovery. |
| Q4 · Progression | Validate graph IDs, missing prerequisites, cycles, costs, affordability at boundaries, every node effect, achievements and all finite rewards after the ending. Run the [economic profiles](ECONOMY_DESIGN.md). Check records after huge rank purchases and replayed events. |
| Q5 · Persistence | Interrupt autosave, import malformed data, load old and newer schemas, migrate a Phase 2 v1 save, exhaust storage, open two tabs, switch origins via export, restore backup, clear cache separately from saves. Assert the last good slot survives failed writes. |
| Q6 · Offline and updates | Complete a full install, close the browser, disconnect and relaunch. Play through every pack and the ending. Repeat with an interrupted installation, changed cache, old open tab and rollback. Check local and hosted separately. |
| Q7 · Controls and UI | Rebind every action, invert Y, vary FOV and scale, hold keys during blur, unlock, hide, pause or switch tabs. Check no stuck input. Traverse menus at 1280×720, 1920×1080, 2560×1440 and ultrawide with keyboard and mouse. Check captions and all volume controls. |
| Q8 · Art and sound | Capture the eight scenes below at normal player angles. Compare stills and motion, with audio on and muted, low and high detail, reduced motion and flash. Listen through long production runs for clipping, masking or repetitive lines. |
| Q9 · Performance | Repeat identical saved scenarios and camera paths. Warm up 30 s, sample at least 120 s three times per case. Record median, p95 and p99 frame times, sustained FPS, CPU/GPU timings where available, memory, bodies, souls, draws, voices and stalls. Soak for a full long session with repeated department changes. |
| Q10 · Completion | Run from a new slot without cheats, log real active time separately from pauses, test each document checkpoint, interrupt the ending, replay, Continue, earn missing nodes and verify subsidiary restore. Compare results with the ledger. |
| Q11 · Floor flow | Play D1 for 15 minutes from a new save with the dev overlay's path logger. Record distance per minute, distinct stations visited, longest stretch standing still, time carrying, and where testers got lost. Proposed pass signal: no stretch over 20 s where the best action is to wait, and no tester needs help to find the press, the window or the next requisition. Tune and retest. |

### Visual evidence

Capture the starting floor, early action, a mid-game line with crossing lanes, advanced reality manipulation, the Development Board, the main menu, the Heavenly Acquisition and extreme endless play. Also capture one fixed D1 view at 0, 5 and 15 minutes for R2-03. Inspect composition, lighting, materials, models, hierarchy, character appeal, timing, legibility, clutter, details, interface and overall identity. Keep representative before/after frames for regressions.

### Load scenarios and acceptance

Start with D1 at ordinary flow and at capacity, D3 with crossing lanes, D5 with chained pulses and D6 endless at hundreds and then thousands of represented souls. Vary nearby rigid bodies independently. At 1080p target 60 FPS on named desktop hardware at a documented preset, within the per-department budgets in [technical design](TECHNICAL_DESIGN.md). Report frame spikes and internal scale alongside averages. Compare settlement totals with rendering quality changed. Repeated travel must not cause sustained growth after warmup. Missing GPU access means a hardware result is blocked.

### Evidence and defects

For each run record date, revision, scenario, environment, seed or save, steps, expected behavior, observed values, evidence location, pass/fail and remaining limitations. Separate deterministic tests, browser automation, human play and measurements. Internal tools may select milestones, spawn groups, inspect and simulate economics, vary costs, test upgrades and profile scenes. Verify they are inaccessible in the release build.

Critical crashes, save loss and progression blockers prevent release. Reproduce, preserve the failing state, repair, add regression coverage and rerun affected sessions.
