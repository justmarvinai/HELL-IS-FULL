# HELL IS FULL

*Eternal suffering. Limited capacity.*

First-person industrial comedy for desktop browsers. Launch a rubbery little soul through a badly run factory. Turn one good bank shot into an automated department. Acquire Heaven and find out what happened to your pay rise.

**Phase 2 · Owner testing.** The private build contains the first playable Employee Processing chamber. Version **0.0.1** remains reserved for the complete game. This checkpoint ends at the freight gate. You can continue playing the same chamber after filing the contract.

## Try a shift

Open [Employee Processing](http://127.0.0.1:4174/) in a desktop browser. If the server has stopped, run `npm.cmd run preview` from the project directory in PowerShell. Keep that window open during online testing. Ctrl+C stops the preview. Phase 2 uses port 4174 to keep its offline files separate from the previous test.

1. Click **Clock in**. Wait for the mint soul. A left click from the starting view should send it into the press for **10 Credits**. Hold and release when the meter turns green for a better slip.
2. Hold the right button and click the left button for a guided bank. For free aim, start a charge near a soul, turn and release. A miss returns the soul without paying. Try catching a moving soul with **E**, then click to throw it.
3. At **60 Credits** press **Tab** to buy the return plate. Resume and bank again to see the spring stamp. Walk to the left panel and use **E** to change the return arc. Walk to the desk on the right and use **E** for upgrades.
4. Save **160 more Credits** for the clock feeder. Every six active seconds it tries to send the center soul through the plate. Grab one before launch to intervene. **F** starts or stops future launches. Try the second intake, clean bank seal and charge ratchet.
5. File one manual bank and earn **1,200 gross Credits** to open the freight gate behind you. Purchases leave the gross quota intact. Press **Esc** for the last slip. Reload, select **Continue** and check the balance and installed machinery.

| Input | Action |
| --- | --- |
| Mouse or arrows | Look around. Adjust mouse sensitivity in the pause menu |
| WASD, Shift, Space | Walk, sprint, hop |
| Left click or hold | Strike, charge and release, or throw a held soul |
| Right held + left click | Assisted bank off the left panel |
| E | Grab, catch, set down or operate a nearby station |
| R | Recall loose souls and return to the opening view |
| Tab, F | Open upgrades, toggle the purchased feeder |
| M, Esc | Mute, pause. Click Resume to capture the pointer again |

**Save and offline play.** Progress saves locally after payouts, purchases, station changes, pause and at 15-second intervals during play. Use one tab per browser profile. Closing mid-flight restores the last committed book with fresh arrivals. Unsettled stamps and held inputs are discarded. No income accrues while paused or closed. A session-only warning indicates that progress cannot be saved. The Phase 1 counter is separate.

On the title screen click **Install offline**. Wait for **Offline ready**, close the tab, stop the server and reopen the same URL. Reconnect and use **Repair offline** if offered. Close all tabs for this origin to activate a waiting update. Clearing site data removes both cache and payroll. To test from zero without disturbing an existing shift, use a fresh browser profile. Compare [forced WebGL 2](http://127.0.0.1:4174/?renderer=webgl) on the same origin.

## Build from source

Tested with Windows, Node 22.23.3 and npm 10.9.9. Use Node 22.18+ with native TypeScript stripping for the tests. Starting in the repository root, run these in order.

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

`npm.cmd run dev` starts Vite on a separate local origin without offline installation. Production output is in `dist/`, including software and font notices. Serve it over localhost or HTTPS. Opening the HTML directly will not work. No deployment is required.

After building, `npm.cmd run test:browser -- chrome` and `npm.cmd run test:browser -- msedge` use installed browsers and new local profiles. Additional checks are `node tests/firefox.mjs` and `node tests/recovery.mjs`. They run local test servers on temporary ports. Captures and browser profiles stay in ignored `.artifacts/`. See [QA](QA_REPORT.md) for what was measured.

## Start here

1. Read [PROGRESS.md](PROGRESS.md) for the current authorization, facts and next action.
2. Read the [owner's decisions](USER_QUESTIONS.md). Stop after every phase for owner testing and await explicit permission to continue. Generate original assets in the project without Blender, Unity or similar software.
3. Follow [ROADMAP.md](ROADMAP.md) for phase outcomes and [PRODUCTION_PLAN.md](PRODUCTION_PLAN.md) for the work order, risks and handoff rules.
4. Use the brief for requirements. In a conflict, follow the owner's latest instructions. Preserve the original file. Record intentional changes and their reasons.

## Working references

| If the question is about… | Read |
| --- | --- |
| The first minute, tools, machines, characters, rooms or finale | [Game design](GAME_DESIGN.md) |
| The palette, sound, animation or visual quality bar | [Art direction](ART_DIRECTION.md) |
| What needs to be built and how to track it | [Asset manifest](ASSET_MANIFEST.md) |
| Rewards, pacing, repeatable progression or simulation | [Economy](ECONOMY_DESIGN.md) |
| What each of the 108 proposed finite upgrades does | [Skill tree](SKILL_TREE.md) |
| Physics, rendering, browser storage and offline updates | [Technical design](TECHNICAL_DESIGN.md) |
| Free Hobby eligibility, build budgets and release checks | [Hosting plan](VERCEL_HOBBY.md) |
| What has actually passed and what evidence is missing | [QA report](QA_REPORT.md) |
| What changed in each iteration | [Changelog](CHANGELOG.md) |

Develop privately in English. Every playable milestone must fit Vercel Free Hobby as a self-contained static build. The full 0.0.1 browser game includes the ending and endless mode. The planned commercial release will run as a standalone Electron game on Steam, independent of Vercel.
