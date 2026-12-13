---
name: verify
description: Verify a HELL IS FULL change. Runs the Node tests and the production build with its budget check, reports the build ID and sizes, and runs the browser scenario when rendering, input, saving or offline code changed. Use after every code change, before every commit, and as the first step of a phase handoff.
---

# Verify a change

Run the steps in order. Stop at the first failure and report it.

1. **Install if needed.** If `node_modules/` is missing or `package-lock.json` changed, run `npm ci --ignore-scripts --no-audit --no-fund`.
2. **Unit tests.** Run `npm test`. Every test must pass. On failure, report the failing test names and assertion messages and do not continue.
3. **Build.** Run `npm run build`, which type-checks, builds with Vite and packs. The pack step prints `{ version, files, bytes, gzip }`:
   - `version` is the 16-character build ID
   - `files`, `bytes` and `gzip` are the output totals
   
   A `static budget exceeded` error is a failure. Report the totals and the largest files from `ls -laS dist/assets`.
4. **Compare.** Compare the totals with the latest build recorded in `docs/QA_REPORT.md`. Explain any growth of more than 5% in bytes or gzip.
5. **Browser check.** Run it only when rendering, input, saving or offline code changed.
   - In the cloud container: `npm run test:browser -- chromium`. It has no GPU and uses software WebGL 2, so the full scenario takes more than 5 minutes. Run it in the background with a generous timeout, and treat any timing it reports as software-rendered.
   - On the owner's machine: the `chrome` and `msedge` channels.
   - Captures land in `.artifacts/`. Look at them before reporting.
6. **Report.** Give the commands run, pass or fail for each, the build ID, the sizes and their change, the browser result, and anything skipped and why.

Rules:
- Do not mark QA register items as passed here. Evidence goes into `docs/QA_REPORT.md` at handoff, with the build ID and environment.
- Never weaken a test, a budget or a type check to get green. Fix the cause or report it.
