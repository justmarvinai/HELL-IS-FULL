# Vercel Hobby • Development and delivery constraints

**Mandatory target at every playable milestone.** The whole browser game must fit a static deployment on the free Hobby plan, including the final department and endless mode. Revision 2 changes nothing here: the larger floor and soul crowds must fit the same budgets. No live project has been connected or tested.

## Status on 13 December 2026

- **The GitHub repository `justmarvinai/hell-is-full` is public.** The GitHub API reported `private: false` for this personal-account repository, with the Phase 1 and docs commits on `main`. This conflicts with fully private development. The owner should switch it to private (repository Settings → General → Danger Zone → Change visibility) before more work is pushed or Vercel is connected. A private repository on a personal account works with Hobby's Git integration.
- **Deployment protection needs a dashboard check.** A [Vercel changelog entry](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan) reports that production deployments can now be protected on every plan, while parts of the documentation still describe All Deployments as a paid option. Confirm what the project's Deployment Protection settings actually offer before uploading game content. If All Deployments is not offered, never create a production deployment: deploy previews only and verify signed-out access to each preview URL.
- No Vercel project, deployment or upload exists. All evidence so far is local.

## Private development only

The [owner's decision](OWNER_DECISIONS.md) is to keep development fully private, use Free Hobby during development and retire Vercel hosting before selling the standalone Electron game on Steam. No public browser release is planned.

[Vercel Terms §4](https://vercel.com/legal/terms) limit Hobby to personal or non-commercial use. Private access controls do not establish eligibility for development of a future paid game. Verify the applicable terms before deployment. Continue local static development independently. Do not switch to paid services.

### Privacy checks before uploading game content

1. Verify repository visibility before any remote push or connection. It was public on 13 December 2026. Keep sources, development artifacts, captures and saves private. Prefer uploading only the validated static output.
2. Enable [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) with [All Deployments](https://vercel.com/docs/deployment-protection) if the dashboard offers it. Standard Protection leaves production domains open, so without All Deployments use preview deployments only. Restrict access to the owner and avoid public share links and protection exceptions.
3. Use a harmless test page first. From a signed-out, clean browser verify that preview, generated and production URLs and direct asset requests cannot return game content. Confirm authorized access works. Recheck after domain or protection changes.
4. Review the team's model-training setting before uploading proprietary content. [Vercel Terms §3](https://vercel.com/legal/terms) describe the Hobby opt-out. Use the private configuration and keep uploads minimal.
5. Test offline play on a trusted device. Previously cached files can survive a hosting shutdown. Export required saves and verify standalone play before retiring hosting.

## Development workflow on Hobby

Day-to-day work never touches Vercel. Iterate with `npm run dev`, check offline behavior and budgets with `npm run build` and `npm run preview`, and keep `dist/` as the portable candidate. A private deployment is optional and happens at phase handoffs, for testing on other devices. A few deployments per phase stays far below the daily deployment limit. `scripts/pack.mjs` fails the build when the output breaks the local budget, so the budget check runs on every build.

## Delivery model

- One Vite static output served via HTTPS from the site root. Use a single application entry, in-game navigation and local versioned assets. No functions, middleware, accounts, remote database, remote generation, image optimization, analytics, asset hotlinks or runtime CDN dependencies outside the deployment.
- Keep expensive generation and high-resolution source material outside the deployed bundle. Ship the complete optimized game, with everything needed to decode it. Use a clean build environment and pinned packages. Audit emitted files for missing assets, case-sensitive paths, unexpected requests and oversized content.
- Deploy a validated prebuilt static directory or use a compatible private personal Git integration. Check actual ownership. Vercel documents limitations on organization repositories for Hobby. Never upload the entire art workspace as CLI input.
- Use one stable origin for long-running saves. Preview URLs can have separate browser storage. Offer export/import between origins. Verify update and rollback on the same origin. Keep a portable, independently testable copy of each candidate.

## Provider figures and project targets

Checked 13 December 2026 in [Hobby](https://vercel.com/docs/plans/hobby), [limits](https://vercel.com/docs/limits) and [fair use](https://vercel.com/docs/limits/fair-use-guidelines). Recheck the live plan and actual remaining team allocation before release. These figures can change.

| Provider metric | Published Hobby figure | Internal guardrail |
| --- | --- | --- |
| Fast Data Transfer | 100 GB monthly | Forecast at most 70 GB including testers, repeat visits, previews and updates |
| Fast Origin Transfer | 10 GB monthly | Investigate by 7 GB. Track cache misses separately from client downloads |
| CDN requests | 1,000,000 monthly | Forecast at most 700,000 including checks and retries |
| CLI source upload | 100 MB, 15,000 source files | Keep staged upload under 90 MB and 2,000 files. Measure actual upload input separately from compressed network bytes |
| Deployment build step | 45 minutes maximum | Target under 10 minutes from clean inputs, with expensive generation already baked |
| Deployment creation | 100 per day, one concurrent | Test locally, batch previews at meaningful checkpoints, avoid needless rebuilds |

The CLI source limit does not define the size of the game's in-memory assets or all build outputs. The internal margins are production choices. No forecast guarantees uninterrupted hosting. Hobby usage may be paused at limits. Measure the team's actual remaining quota before inviting more testers.

### Proposed payload budget

Use decimal MB for these estimates. Record transferred, deployed and decoded sizes separately.

| Unique content | Target transfer |
| --- | ---: |
| App, renderer, physics, fonts, decoders, title and D1 essentials | 8 MB |
| Additional reusable geometry, materials, audio and UI | 12 MB |
| D2–D6 at an average of 7 MB each | 35 MB |
| Ending, endless and reserve | 5 MB |
| **Complete offline cache fill from cold** | **60 MB** |

Aim for at most 60 requests before first control and 300 for a full install. One thousand complete cold installs at 60 MB and 300 requests each would use roughly 60 GB and 300,000 requests before other traffic. This is arithmetic, not a simultaneous-player estimate. Cache misses at the origin, updates, other sites and bandwidth spikes can be limiting sooner.

Use shared geometry, small tiled surfaces, compact mesh attributes, texture compression with local fallback, procedural variation, reusable musical stems and lazy decoding. Load the playable opening first. Show progress and an explicit full offline download option. Cache every required asset for offline readiness. Do not conceal a missing department behind streaming or remove release content to meet a budget.

## Checks for each playable milestone

1. Rebuild cleanly. Record revision, dependency lock, deployment input bytes/files, output bytes/files, build duration, boot requests, cold transfer, warm transfer, full offline bytes and missing files.
2. Serve static output locally with production-style paths. Check MIME types for scripts, WASM and media, HTTPS or localhost secure context, service worker scope, immutable hashed assets and revalidated entry and update manifest. Test browser startup without developer tools.
3. On an eligible, authorized Hobby deployment, repeat the same cold, warm and offline test. Inspect actual network traffic and remaining quotas. Run simulation stress locally. Never load-test the hosted site without authorization.
4. Force a partial download, cancel, resume, update and roll back. Load the same save before and after each supported change. Refuse an incompatible newer save safely. Keep the prior complete cache until replacement is verified and old clients are finished.
5. If a target is missed, identify the largest files or churn, retest compression and caching, and remeasure. If a provider limit is threatened, pause rollout, record the issue and keep testing the local artifact. Report local and hosted evidence separately in [QA](QA_REPORT.md).
