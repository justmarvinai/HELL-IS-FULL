# Asset manifest • Production inventory

**All entries planned. Zero runtime assets produced.** IDs match [game design](GAME_DESIGN.md). Ranges reserve work. Expand to individual records as assets enter production.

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
