# HELL IS FULL

*Eternal suffering. Limited capacity.*

A first-person 3D incremental factory game for desktop browsers. You are the newest intern at Hell Incorporated, and souls are falling in faster than anyone can process them. Bonk them, carry or launch them into the Payroll Press, and file the paperwork that comes out for Credits. Grow a cramped processing floor into a department that runs itself, then take the freight lift down. Eventually, Hell acquires Heaven.

## Status · 13 December 2026

- **Design:** revision 2, The Floor, an explorable factory floor where moving around is the game. See [game design](docs/GAME_DESIGN.md). It is documented and awaits the owner's review.
- **Build:** the Phase 2 chamber prototype, build `922d9a5a5a47a48d`. It exercises the engine foundations (renderers, physics, input, saving and offline play) with the earlier fixed-chamber design. The floor rebuild starts with Phase 2D once the owner authorizes it.
- **Delivery:** private development of a static build that fits Vercel Free Hobby, then a standalone Electron release on Steam. Version **0.0.1** is the complete game.
- The current checkpoint and next steps are in [docs/PROGRESS.md](docs/PROGRESS.md).

## Try the Phase 2 prototype

Build and start the preview as described below, then open http://127.0.0.1:4174/ in a desktop browser. Keep the preview running while you play online.

1. Click **Clock in** and wait for the mint soul. A left click from the starting view sends it into the press for **10 Credits**. Hold and release while the meter is green for a better slip.
2. Hold the right button and click the left button for a guided bank shot. A miss returns the soul without paying. Catch a moving soul with **E**, then click to throw it.
3. At **60 Credits** press **Tab** to buy the return plate. Use **E** at the left panel to change the return arc, and at the desk on the right for upgrades.
4. **160 more Credits** buy the clock feeder, which launches the center soul every six active seconds. **F** toggles it.
5. File one manual bank and earn **1,200 gross Credits** to open the freight gate. Press **Esc** for the last slip. Reload and choose **Continue** to check the save.

| Input | Action |
| --- | --- |
| Mouse or arrow keys | Look around. Sensitivity is in the pause menu |
| WASD, Shift, Space | Walk, sprint, hop |
| Left click or hold | Strike, charge and release, or throw a held soul |
| Right held + left click | Assisted bank off the left panel |
| E | Grab, catch, set down or use a station |
| R | Recall loose souls and return to the opening view |
| Tab, F | Upgrades, toggle the feeder |
| M, Esc | Mute, pause. Click Resume to capture the pointer again |

**Saving and offline play.** Progress saves locally after payouts, purchases, station changes, pausing and every 15 seconds. Use one tab per browser profile. Nothing accrues while paused or closed. On the title screen, **Install offline** caches the game: wait for **Offline ready**, then it starts without the server. Clearing site data removes both the cache and the save. To start from zero, use a fresh browser profile. [Forced WebGL 2](http://127.0.0.1:4174/?renderer=webgl) runs on the same origin.

## Build from source

You need Node 22.18 or later and npm. From the repository root in Windows PowerShell:

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

On macOS or Linux, type `npm` instead of `npm.cmd`.
- `npm run dev` starts Vite on a separate local origin without offline installation.
- The production output in `dist/` includes software and font notices. Serve it over localhost or HTTPS. Opening the HTML file directly does not work.
- After a build, `npm run test:browser -- chrome` or `-- msedge` runs the scripted browser scenario with a fresh profile. `node tests/firefox.mjs` and `node tests/recovery.mjs` are extra checks.
- Captures and browser profiles go to the ignored `.artifacts/` folder. [QA](docs/QA_REPORT.md) records what was measured.

## Documentation

Coding agents start with [CLAUDE.md](CLAUDE.md).

| Question | Read |
| --- | --- |
| Current status, authorized scope and next task | [Progress](docs/PROGRESS.md) |
| The owner's decisions and open questions | [Owner decisions](docs/OWNER_DECISIONS.md) |
| Why the project is the way it is | [Decision log](docs/DECISIONS.md) |
| Mechanics, souls, tools, machines, departments and the finale | [Game design](docs/GAME_DESIGN.md) |
| Prices, pacing and currencies | [Economy](docs/ECONOMY_DESIGN.md) |
| The 108-node Development Board | [Skill tree](docs/SKILL_TREE.md) |
| Look, sound and animation | [Art direction](docs/ART_DIRECTION.md) |
| What must be built and its status | [Asset manifest](docs/ASSET_MANIFEST.md) |
| Architecture, physics, rendering and saving | [Technical design](docs/TECHNICAL_DESIGN.md) |
| Free Hobby limits, privacy and budgets | [Hosting](docs/VERCEL_HOBBY.md) |
| Phases and exit criteria | [Roadmap](docs/ROADMAP.md) |
| Work queue, risks and handoff rules | [Production plan](docs/PRODUCTION_PLAN.md) |
| Test evidence and the acceptance register | [QA report](docs/QA_REPORT.md) |
| What changed in each iteration | [Changelog](docs/CHANGELOG.md) |
| The original brief, kept unchanged | [Master prompt](docs/MASTER_PROMPT.md) |
