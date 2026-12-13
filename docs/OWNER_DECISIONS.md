# HELL IS FULL • Owner decisions

**Updated 13 December 2026.** Sections 1–3 record the owner's answers from the original planning sessions. Section 4 records the instruction that started design revision 2. Section 5 lists the owner questions and their answers. Section 6 records the authorization for Phase 2D–2E. The owner's latest instruction always wins.

## 1. Private development and commercial distribution

The owner intends to keep the project fully private through completion. Vercel Free Hobby is the development target. The owner plans to sell the finished game on Steam as a standalone Electron application and discontinue Vercel hosting before commercial release.

On 13 December 2026 the owner clarified that the source repository may stay public. Private development covers builds, deployments, saves and captures, and means no public release. The owner considers private development suitable for Hobby. The [hosting plan](VERCEL_HOBBY.md) tracks provider terms and privacy checks separately. Keep the build locally runnable throughout development.

## 2. Phase review and asset creation

After the Phase 1 handoff the owner explicitly authorized Phase 2 only. Complete 2A–C, hand over the playable chamber for testing and pause. Wait for explicit permission before continuing after every phase. This supersedes the earlier continuous authorization.

Generate all art and build the supporting tools within the project. Exclude Blender, Unity and comparable external production suites. No owner-supplied assets are needed. Keep development materials private.

## 3. Language and test targets

- **Language.** English only for 0.0.1, including interface text, signage, announcements and subtitles. Additional languages may follow later. Keep text replaceable without building a language selector for this release.
- **Hardware.** Use the recommended starting matrix of current Chrome, Edge and Firefox on Windows. Target 60 FPS at 1080p and report the actual hardware, preset and backend for each measurement. No specific GPU was designated.

## 4. Design direction · 13 December 2026

The owner handed the project over from an earlier assistant and asked for development to continue. The instruction, in summary:

- Get to know the project and continue developing it. Anything may change, including documents, folder structure and game mechanics.
- The Phase 2 build gives the player very little reason to move. Make it **a true 3D incremental game that feels similar to Can 'Em All** (LuisDev, 2026) **without copying it.**
- **For this session, write no new code.** Update what needs updating and add files for fast, efficient development, such as a `CLAUDE.md`.
- The game must keep running on **Vercel Free Hobby** during private development.
- Report back with the current state, what changed and what comes next.

**Result.** Design revision 2, The Floor: an explorable factory floor with roaming souls, a spatial production chain and in-world purchases. See [game design](GAME_DESIGN.md) and the [decision log](DECISIONS.md). The planned phases gained 2D–2G to rebuild the base and the D1 loop before visual production. Implementation waits for the owner's explicit authorization.

## 5. Open questions for the owner

| # | Question | Why it matters | Recommendation or answer |
| --- | --- | --- | --- |
| Q-01 | Make the GitHub repository private? | It was public on 13 December 2026 | **Answered 13 December 2026: no.** The repository may stay public |
| Q-02 | Push the revision 2 documentation commit? | It existed only in the cloud session | **Answered 13 December 2026: push.** Pushed to branch `claude/brave-fermat-bxkkrb` |
| Q-03 | Approve revision 2 as the direction? | Roaming souls, Forms filed at a window, the capacity sign, curated machine sockets and three upgrade surfaces replace the chamber loop | **Answered 13 December 2026: approved** (recommended default) |
| Q-04 | Authorize which work next? | Phase rules require explicit permission | **Answered 13 December 2026: 2D–2E authorized**, with a stop for owner playtesting after 2E |

## 6. Authorization · 13 December 2026

The owner asked to continue development as planned, with a break for playtesting after each milestone, and to use the recommended default for every open question.

- **Authorized:** Phase 2D (rebuild the base) and Phase 2E (the manual loop on the floor).
- **Stop:** after 2E, with a playable build and test instructions. 2F–2G need a new instruction.
- **Open questions:** take the recommended default and record it in the [decision log](DECISIONS.md).

See the [roadmap](ROADMAP.md) for milestones and [progress](PROGRESS.md) for the current implementation state.
