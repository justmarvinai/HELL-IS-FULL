# HELL IS FULL • Agent guide

A first-person 3D incremental factory game for desktop browsers, built with TypeScript, three.js (WebGPU with WebGL 2 fallback), Rapier physics and Vite. Development is private. The build is static and must fit Vercel Free Hobby. A standalone Electron release on Steam comes later. Version 0.0.1 is the complete game, not a demo.

**Where things stand.** Read [docs/PROGRESS.md](docs/PROGRESS.md) first. As of 13 December 2026 the runnable build is the Phase 2 chamber prototype (build `922d9a5a5a47a48d`). The design has moved to revision 2, The Floor ([docs/GAME_DESIGN.md](docs/GAME_DESIGN.md)), and its implementation (Phase 2D onward) waits for the owner's go-ahead.

## Hard rules

These come from the owner ([docs/OWNER_DECISIONS.md](docs/OWNER_DECISIONS.md)). The owner's latest instruction overrides anything in this file.

1. **Phase gate.** Work only inside the phase the owner has explicitly authorized. PROGRESS.md names it. After each phase, stop, hand over a testable build with instructions, and wait. Test feedback alone does not authorize the next phase.
2. **Private builds, public source allowed.** By owner decision (13 December 2026) the GitHub repository may stay public. Deployments, test builds, saves and captures stay private, and no public release is planned.
3. **Static on Vercel Free Hobby.** No serverless functions, middleware, accounts, remote databases, analytics or runtime CDN requests. Everything ships inside `dist/`. Read [docs/VERCEL_HOBBY.md](docs/VERCEL_HOBBY.md) before any upload.
4. **Original assets from project code.** Meshes, textures, animation, UI art, music and sound come from generators in this repository. No Blender, Unity or similar suites, asset packs or remote generation services.
5. **English only** for 0.0.1. Keep player-facing text in content tables so it stays replaceable.
6. **Inspired by Can 'Em All, never copied.** Follow the originality guardrails in game design §3.
7. **Never edit [docs/MASTER_PROMPT.md](docs/MASTER_PROMPT.md).** It is the original brief, kept verbatim. Record deliberate departures in [docs/DECISIONS.md](docs/DECISIONS.md).
8. **Evidence before claims.** Keep proposals apart from observed results. A QA check passes only with a build ID and evidence.

## Session start

1. Read the owner's latest message, then [docs/PROGRESS.md](docs/PROGRESS.md) (checkpoint, authorized scope, next task) and §5 of [docs/OWNER_DECISIONS.md](docs/OWNER_DECISIONS.md) (open questions).
2. Find the current task in [docs/PRODUCTION_PLAN.md](docs/PRODUCTION_PLAN.md) and its "Done when" column.
3. `git status`, then install if `node_modules/` is missing, then `npm test`.

## Commands

Use Node 22.18 or later, because the tests rely on native TypeScript stripping. In Windows PowerShell, type `npm.cmd` instead of `npm`.

| Task | Command | Notes |
| --- | --- | --- |
| Install | `npm ci --ignore-scripts --no-audit --no-fund` | The lockfile is committed. Pin exact versions |
| Unit tests | `npm test` | `node --test tests/*.test.mjs`, about a second |
| Build | `npm run build` | `tsc --noEmit`, Vite, then `scripts/pack.mjs`, which writes the SHA-256 manifest and build ID and fails on budget overruns |
| Preview | `npm run preview` | http://127.0.0.1:4174/ with a strict port. Required for offline tests |
| Dev server | `npm run dev` | Vite on 127.0.0.1, without offline install |
| Browser scenario | `npm run test:browser -- chrome` | Channels are `chrome`, `msedge` and `chromium`. Needs a fresh build. Output goes to `.artifacts/` |
| Owner-machine checks | `node tests/firefox.mjs`, `node tests/recovery.mjs` | Firefox comes from `FIREFOX_PATH`. Recovery needs installed Google Chrome |

**Every task ends with `npm test` and `npm run build` passing**, and a commit. The 16-character build ID printed by the pack step, also found in `dist/sw.js`, names a build in QA evidence. The `/verify` skill runs this routine.

**Cloud container.** Playwright's Chromium is preinstalled, so use the `chromium` channel. There is no GPU: WebGPU is unavailable, WebGL 2 runs in software, and the full browser scenario takes more than 5 minutes. Label container performance numbers as software-rendered. The owner measures real performance on their own machine.

## Code map

**Today (Phase 2 prototype, about 1,500 dense lines).**

| Path | Role |
| --- | --- |
| `src/main.ts` | Boot, renderer selection, title, pause, upgrade board, HUD, input, pointer lock, autosave, frame loop |
| `src/shift.ts` | Fixed-step simulation: Rapier bodies, player clamp, hammer, bank assist, press plane, stamps, `priceSlip`, settlement, upgrades. No three.js, so Node tests import it |
| `src/chamber.ts`, `src/floor.ts` | Procedural room, press, plate, desk, gate and first-person mallet |
| `src/soul.ts` | Skinned procedural soul, the S1 reference |
| `src/payroll.ts` | Save v1: IndexedDB, validation, serialized revision-checked writes |
| `src/offline.ts`, `scripts/pack.mjs`, `scripts/worker.js` | Explicit offline install, verified cache, build manifest and budgets |
| `src/audio.ts` | Synthesized cues |
| `src/rig.ts`, `src/store.ts` | Phase 1 fixtures, kept for `tests/fixture.test.mjs` |
| `tests/*.test.mjs` | Node unit tests that import `src/*.ts` directly |
| `tests/*.mjs` | Playwright scenarios and the static test server |

**Target (task 2D.2 onward).** `src/` splits into `core/`, `content/` (data only), `levels/` (text level format), `sim/` (deterministic, no three.js or DOM), `save/`, `render/`, `audio/`, `app/`, `platform/` and `dev/`. The full layout, dependency rules and tick order are in [docs/TECHNICAL_DESIGN.md](docs/TECHNICAL_DESIGN.md).

## Conventions

- **Strict TypeScript** with `verbatimModuleSyntax`: use `import type` for types.
- **Node-testable files** use explicit `.ts` import extensions and erasable syntax only: no `enum`, `namespace` or parameter properties. Use explicit extensions in all new code.
- **The simulation never touches presentation.** `sim/`, `core/` and `save/` never import three.js or the DOM. Rendering, audio and UI read snapshots and events. Income must not depend on frame rate or settings.
- **Money is integers.** Multipliers are basis points (10,000 = ×1), rounded down once when a product is created. Never use floats for currency.
- **Stable IDs** are the only cross-references: souls S1–S12, tools T1–T8, machines M1–M16, departments D1–D6, benefits B1–B4, board nodes such as P1A. Display text is never an ID.
- **One settlement per item.** Every soul and product keeps one ID and one owner and pays exactly once. Tests guard this.
- **Style.** The current code is dense. Prettier arrives in task 2D.2. Until then, match the style of the file you edit, and write clear names in new modules.
- Keep `esbuild.keepNames` in `vite.config.ts` until the three.js upgrade (task 2D.1) proves it unnecessary.

## Game vocabulary

| Term | Meaning |
| --- | --- |
| Soul | A rubbery, expressive new arrival. Souls drop through ceiling hatches, roam the floor and are never destroyed |
| Form | What the Payroll Press (M1) turns a soul into: a flat paper soul that still blinks |
| Dossier | Five Forms bound together by the Binder (M9) |
| Accounts Receivable | The window (M2) where Forms are filed and paid. The demon clerk stamps them RECEIVED |
| Slip, stamps | The routing slip collects stamps for skilled routes and raises the Form's value |
| CR, HE, CI | Credits, Hell Energy (from Embers), Corporate Influence |
| HELL IS FULL | The capacity sign. At capacity the hatches close and arrivals are turned away |
| Benefits | Personal upgrades from the Procurement vending machine |
| Requisitions | Machines, lanes, bays and ranks bought on the floor at their socket |
| Development Board | The 108-node skill tree |

## Documents

| When you… | Read or update |
| --- | --- |
| Need the current status or next task | [docs/PROGRESS.md](docs/PROGRESS.md), [docs/PRODUCTION_PLAN.md](docs/PRODUCTION_PLAN.md) |
| Touch mechanics, content or the first 15 minutes | [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md) |
| Touch prices, pacing or currencies | [docs/ECONOMY_DESIGN.md](docs/ECONOMY_DESIGN.md), [docs/SKILL_TREE.md](docs/SKILL_TREE.md) |
| Touch architecture, saves, rendering or budgets | [docs/TECHNICAL_DESIGN.md](docs/TECHNICAL_DESIGN.md) |
| Make art, sound or UI | [docs/ART_DIRECTION.md](docs/ART_DIRECTION.md), then record it in [docs/ASSET_MANIFEST.md](docs/ASSET_MANIFEST.md) |
| Change a design, scope or architecture decision | Add an entry to [docs/DECISIONS.md](docs/DECISIONS.md) |
| Produce test evidence | [docs/QA_REPORT.md](docs/QA_REPORT.md), with build ID and environment |
| Deploy or check budgets | [docs/VERCEL_HOBBY.md](docs/VERCEL_HOBBY.md) |
| Finish a phase | The `/phase-handoff` skill, then [docs/CHANGELOG.md](docs/CHANGELOG.md) and PROGRESS.md |
| Plan beyond the current phase | [docs/ROADMAP.md](docs/ROADMAP.md) |

## Git

- Work on the branch named for the session and push it when work is committed. Never push to `main` without the owner's approval.
- Keep `dist/`, `.artifacts/`, `.vercel/`, `.env*` and logs out of Git. `.gitignore` covers them.
- One task per commit where practical, with a message that names the task ID, for example `2D.1: upgrade three to 0.187`.
