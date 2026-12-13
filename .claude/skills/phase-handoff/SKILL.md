---
name: phase-handoff
description: Close a HELL IS FULL phase or sub-phase for owner testing. Verifies the build, updates PROGRESS, QA_REPORT, CHANGELOG, ASSET_MANIFEST, DECISIONS and README, writes test instructions for the owner, commits, and stops until the owner explicitly authorizes the next phase. Use when the authorized work queue is done, or when the owner asks for a handoff or a testable build.
---

# Phase handoff

The owner tests every phase before the next one starts. A handoff ends the work: afterwards, wait for an explicit instruction. Test feedback alone is not authorization.

1. **Check scope.** Compare the finished tasks with the authorized phase in `docs/PROGRESS.md` and the "Done when" column in `docs/PRODUCTION_PLAN.md`. List unfinished work as unfinished. Never present partial work as done.
2. **Verify.** Run the `verify` skill, including the browser check. Note the build ID, sizes, browser result and environment.
3. **Update the documents** with observed facts only, each dated and tied to the build ID:
   - `docs/QA_REPORT.md`: a new evidence section at the top with environment, commands, results, captures and limitations. Register rows stay untested unless the evidence closes them.
   - `docs/PROGRESS.md`: replace the checkpoint with the date, phase status, build ID, what the owner can test, what is not authorized, the next task and open owner questions.
   - `docs/CHANGELOG.md`: what actually changed, grouped by task ID.
   - `docs/ASSET_MANIFEST.md`: new or changed assets and their status.
   - `docs/DECISIONS.md`: every decision made during the phase.
   - Design documents: only where the implementation changed the design, with the reason recorded in `DECISIONS.md`.
4. **Write the owner's test instructions** in `README.md`:
   - the commands for Windows PowerShell (`npm.cmd ci`, `npm.cmd run build`, `npm.cmd run preview`) and the URL
   - what to try in the first minutes, the controls and what is new
   - known issues, and which feedback is most useful
5. **Commit** with a message such as `Phase 2E handoff: <summary>`. Push only if the repository is private or the owner has approved pushing (rule 2 in `CLAUDE.md`).
6. **Stop and report.** Say what was delivered, how to test it, the known issues and the recommended next phase. End with a question asking the owner to authorize it. Do not start the next phase.
