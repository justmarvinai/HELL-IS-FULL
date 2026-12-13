# HELL IS FULL • Current checkpoint

**13 December 2026 · Design revision 2, documentation only · Waiting for the owner.**

## Read this first

- **No code work is authorized.** Phase 2 was authorized through 2C, which is complete. The owner's 13 December instruction asked for a documentation-only pass, which this checkpoint delivers. Phases 2D–2G rebuild the game as The Floor and each needs explicit authorization. The recommendation is to authorize 2D–2E first. See the [roadmap](ROADMAP.md).
- **The runnable build is still the Phase 2 chamber**, build `922d9a5a5a47a48d`. No source file changed in this pass. It shows the engine, physics, saving and offline foundations, not the new design. The [README](../README.md) explains how to run it.
- **Owner actions** from [owner decisions](OWNER_DECISIONS.md) §5:
  1. Q-01: make the GitHub repository private.
  2. Q-02: decide when to push this pass.
  3. Q-03: approve revision 2.
  4. Q-04: authorize 2D–2E.
- **Next task once authorized: 2D.1**, the dependency refresh spike (three 0.169 → 0.187, Rapier 0.14 → 0.21). See the [production plan](PRODUCTION_PLAN.md).

## What this pass changed

- **Design revision 2, The Floor.** The fixed chamber gave the player no reason to move. The game now takes place on an explorable factory floor: roaming souls, a production chain across the room, in-world purchases, bays to open and capacity pressure. The rewritten documents are game design, economy, skill tree, technical design, art direction, asset manifest, roadmap, production plan, QA and hosting. The reasons are in the [decision log](DECISIONS.md).
- **Workflow.** Documents moved into `docs/`. Earlier versions stay in Git history under the old root paths. Added a root `CLAUDE.md` as the agent guide, an `AGENTS.md` pointer, project permissions in `.claude/settings.json`, and the `verify` and `phase-handoff` skills.
- **Verification.** The unchanged source passed `npm ci`, 10 of 10 tests and the build on Linux, reproducing build `922d9a5a5a47a48d` byte for byte. Details are in [QA](QA_REPORT.md).

## Known risks

- **The GitHub repository was public** on 13 December 2026. Its `main` branch exposes the full Phase 2 source and the design documents (the commit labelled "Phase 1", `328db33`, already contains the Phase 2 code). This pass is committed on branch `claude/brave-fermat-bxkkrb` and has not been pushed.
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
| Revision 2 design | Documented, owner review pending | Owner approval, then the 2E playtest |
| 2D–2G floor rebuild | Not authorized | Owner authorization |
| Phases 3–10 | Unstarted | See the roadmap |
| Release | 0 of 36 release checks and 0 of 6 revision 2 checks closed | [QA register](QA_REPORT.md) |

## Handoff rule

At each handoff replace this checkpoint, record actual changes in the [changelog](CHANGELOG.md) and decisions in the [decision log](DECISIONS.md), and link only real QA evidence. The `phase-handoff` skill in `.claude/skills/` walks through the steps.
