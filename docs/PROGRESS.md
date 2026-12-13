# HELL IS FULL • Current checkpoint

**13 December 2026 · Phase 2D–2E authorized · In progress.**

## Read this first

- **Authorized: Phase 2D–2E**, approved by the owner on 13 December 2026 ([owner decisions](OWNER_DECISIONS.md) §6). **Stop after 2E** with a playable build for owner playtesting. 2F–2G need a new instruction. Open design questions take the recommended default. See the [roadmap](ROADMAP.md).
- **The runnable build is still the Phase 2 chamber**, build `922d9a5a5a47a48d`. No source file changed in this pass. It shows the engine, physics, saving and offline foundations, not the new design. The [README](../README.md) explains how to run it.
- **Repository.** It stays public by owner decision. This pass is pushed to branch `claude/brave-fermat-bxkkrb`. Merging it into `main` is the owner's call.
- **Current task: 2D.1**, the dependency refresh spike (three 0.169 → 0.187, Rapier 0.14 → 0.21). See the [production plan](PRODUCTION_PLAN.md).

## What this pass changed

- **Design revision 2, The Floor.** The fixed chamber gave the player no reason to move. The game now takes place on an explorable factory floor: roaming souls, a production chain across the room, in-world purchases, bays to open and capacity pressure. The rewritten documents are game design, economy, skill tree, technical design, art direction, asset manifest, roadmap, production plan, QA and hosting. The reasons are in the [decision log](DECISIONS.md).
- **Workflow.** Documents moved into `docs/`. Earlier versions stay in Git history under the old root paths. Added a root `CLAUDE.md` as the agent guide, an `AGENTS.md` pointer, project permissions in `.claude/settings.json`, and the `verify` and `phase-handoff` skills.
- **Verification.** The unchanged source passed `npm ci`, 10 of 10 tests and the build on Linux, reproducing build `922d9a5a5a47a48d` byte for byte. Details are in [QA](QA_REPORT.md).

## Known risks

- **Dependencies are far behind:** three r169 against r187, and Rapier 0.14 against 0.21. Task 2D.1 upgrades them before any new rendering code.
- **Deployment protection on Hobby** must be confirmed in the Vercel dashboard before any upload. See [hosting](VERCEL_HOBBY.md).

## Verified baseline

- **Brief.** [MASTER_PROMPT.md](MASTER_PROMPT.md) is the original 1,847-line brief, moved unchanged from the repository root. Its SHA-256 is `d0f962b53fdec15281747bb0b5bf8b5970df077203b38b3ff418e92909474125` with LF line endings as stored in Git, and `A9824673390886978CC8E450BAA7F1D867D779C1D99BF9BEC0D0498C34E1E06B` in the CRLF Windows checkout recorded earlier.
- **Build.** `922d9a5a5a47a48d`: 10 files, 2,751,660 raw bytes and 984,298 gzip bytes. Identical on Windows and Linux.
- **Tests.** 10 Node tests pass. The browser scenario passed on Windows Chrome and Edge in Phase 2. In the container it did not finish within 300 s under software rendering.

## Ledger

| Work | Status | Next evidence |
| --- | --- | --- |
| 1A–1C plan, runtime and static feasibility | Complete locally | Private hosting checks when a deployment exists |
| 2A–2C chamber prototype | Complete locally. Design superseded by revision 2 | Its systems carry over in 2D–2E |
| Revision 2 design | Approved by the owner | The 2E playtest |
| 2D–2E floor rebuild | Authorized, in progress | 2E playtest build |
| 2F–2G automation and validation | Not authorized | Owner instruction after the 2E playtest |
| Phases 3–10 | Unstarted | See the roadmap |
| Release | 0 of 36 release checks and 0 of 6 revision 2 checks closed | [QA register](QA_REPORT.md) |

## Handoff rule

At each handoff replace this checkpoint, record actual changes in the [changelog](CHANGELOG.md) and decisions in the [decision log](DECISIONS.md), and link only real QA evidence. The `phase-handoff` skill in `.claude/skills/` walks through the steps.
