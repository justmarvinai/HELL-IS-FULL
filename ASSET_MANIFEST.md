# Asset manifest • Production inventory

**Production entries remain planned.** IDs match [game design](GAME_DESIGN.md). Test fixtures are isolated from the final roster.

## Phase 2 chamber · 922d9a5a5a47a48d

| Test ID | Project sources | Integrated behavior |
| --- | --- | --- |
| P2-S1/S2 | `src/soul.ts`, `src/floor.ts` | Adapted the original skinned fixture with a paper slip, blue inflatable variant, moving hands, facing, contact and pressing poses |
| P2-T1 | `src/floor.ts` | Camera-local stamped mallet with brass ends, wind-up, swing and charge stop |
| P2-M1–3 | `src/chamber.ts`, `src/floor.ts` | Enclosed bay, aiming rings, press jaw, clock, bank panel, feeder, paired intakes, upgrade desk and quota gate |
| P2-FX/UI | `src/floor.ts`, `index.html`, `src/style.css`, `src/main.ts` | Trajectory dots, paper flecks, live title, instructions, receipts, charge, quota, pause and five-item board |
| P2-SFX | `src/audio.ts` | Local oscillator cues for grabs, launches, banks, collisions, recovery, press, payout and purchase |

These are original internal gameplay assets. Their code shares the 38,720-byte application module. They use the existing mark and locally bundled fonts. Captures are listed in [QA](QA_REPORT.md). No hero set, final room art, production audio, individual decoded-memory audit or Phase 3 approval is claimed.

## Phase 1 fixtures · 58ac76c76a30f1b6

| Test ID | Project source and runtime use | Status and replacement |
| --- | --- | --- |
| P1-SPEC | `src/soul.ts` sweeps a custom profile, binds two bones and animates a face, hands and halo | Integrated on both backends. Replace with CHAR S1 for production |
| P1-BAY | `src/chamber.ts` builds the room, plate, pressure door, instanced trim, sparks and canvas textures from seed 127 | Integrated. Replace with KIT and ROOM D1 |
| P1-UI | `public/mark.svg`, `index.html`, `src/style.css` draw the test mark, controls and status display | Integrated. Review against production UI in P3 |
| P1-TONE | `src/audio.ts` synthesizes a descending pair of notes and a pitched impact using Web Audio | Gesture unlock tested. Listening review and production SFX pending |

These are project-authored fixtures generated in the browser without external art or audio files. All belong to boot. Their code shares the 18,802-byte application module. The mark is 299 bytes. Two unmodified local Latin font files total 34,200 bytes. Software and font notices ship in `dist/licenses.txt`. A 1080p diagnostics sample reported 139 draws and about 85k triangles for the combined scene. See [QA](QA_REPORT.md) for capture paths and test scope. Individual decoded memory and final art reviews remain open.

## Planned production inventory

| Group | Planned deliverables | First pass | Acceptance sample |
| --- | --- | --- | --- |
| CHAR S1–S12 | Twelve original soul bodies, shared facial controls, hands, slips, accessory variations and class poses | P3 S1, P5 remainder | Identify by silhouette and behavior at lane distance |
| STAFF | Animated clerk, desk props, PA grille, manager portrait gag, heavenly registrar silhouette | P4–5 | Clerk visibly takes, redirects and returns work |
| VIEW T1–T8 | First-person hands or gloves, eight tools, upgrade variants, rack views, contact arcs | P3 T1, P5 remainder | Equip, idle, move, use, alternate, recoil, inspect and switch |
| LINE M1–M16 | Sixteen complete assemblies, moving subparts, collision proxies, sockets, blocked/overload cues | P3 M1–3, P4–5 remainder | Visible intake, work and output match interaction |
| KIT structural | Wall bays, floors, ceilings, supports, gates, lift, stairs, catwalks and railings | P3 | Seamless joins and unobstructed walkable space |
| KIT services | Vents, pipes, valves, cable looms, moving belts, lights, panels and gauges | P3 | Reusable modules with intentional termination |
| KIT dressing | Signs, posters, boiler clutter, desk stationery, office and factory props, architectural trim | P3–5 | Every cluster tells a local story |
| ROOM D1–D6 | Six authored layouts, landmarks, lighting setups, sky or background, collision, nav and return volumes | P3–5 | See each composition in [art direction](ART_DIRECTION.md) |
| MAT | Iron, brass, enamel, rubber, paper, soul, glass, stone, cloud, lava and field materials, wear masks and probes | P3–5 | Neutral and room lighting, reduced shader variant |
| FX | Contact, stamp, charge, ricochet, suction, portal, split, burst, gravity, overload, merge and acquisition | P2–5 | Direction legible in a dense line, reduced variants work |
| UI | Wordmark, timecard, menus, HUD, tool and machine icons, six branches, 108 node symbols, 24 achievement marks, input glyphs, captions and results | P3–5 | Legible in scaled layouts with keyboard focus |
| SFX | Tool sets, impact variations by material, soul efforts, machine cycles, gates, ambience, reward and menu sounds | P2–5 | Sound identifies action without picture |
| MUSIC | Title, six adaptive department arrangements, merger, credits and endless variation | P3–5 | Seamless loops, transitions and original motif |
| COPY/VO | Six PA sets, original voice treatments, instruction and reaction captions, contracts, descriptions, secret and achievement copy | P2–5 | Spaced reactions, consistent voice and readable text |
| END | Advancing desk, three documents, giant seal, tube journey, envelope, statistics, credits and continuation | P5 | Fully in-engine, skip/replay and safe resume |

## Source to runtime

**Owner constraint.** Generate every original game asset within the project. Build custom mesh, texture, animation, icon and sound generators with project code and browser or Node tooling. Do not use Blender, Unity or similar external modeling or engine suites. Every generator must be reproducible from its recorded inputs without manual editor steps.

1. Start with a silhouette brief, scale, pivot, contact points, moving parts and intended camera distances. Model the P3 hero set first. Review against the bible before mass production.
2. Keep authored sources, generation inputs and seeds in the project. Favor custom profiles, swept contours, layered assemblies and hand-directed variation. Synthesize original music, voice treatments and sound effects. Exclude third-party art packs, extracted work and remote generation services.
3. Produce optimized runtime meshes or GLB, material maps, rigs, morphs, clips, collision proxies, shared atlases and lower-detail versions. Check winding, normals, UVs, scale, pivots, seams, animation bounds and local decoder availability. Bake costly work ahead of deployment.
4. Record original source, license or authorship, generator version, runtime path, consumers, dependency group, packed bytes, decoded memory, triangle and draw counts where relevant, revision hash, review capture and status. Recheck that all files resolve in a cold production build without external requests.
5. Assign each file once to boot, shared or a department pack. Reuse shared resources by stable hash. Include optional effects and the finale in the complete offline audit. Keep editable sources and review captures out of the web payload.

## Record lifecycle

Planned → in production → integrated → reviewed in game → verified in production. Reopen on art, animation, licensing or budget regression. Temporary test geometry stays isolated with a replacement ID. Before release, reconcile the manifest against actual shipped files and all referenced IDs in both directions. Audit third-party software and type licenses separately from original game art.
