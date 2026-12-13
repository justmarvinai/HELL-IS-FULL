# Asset manifest • Production inventory

**Revision 2 · 13 December 2026.** IDs match [game design](GAME_DESIGN.md). Test fixtures stay isolated from the final roster. Lifecycle: planned → in production → integrated → reviewed in game → verified in production. Reopen an asset on any art, animation, licensing or budget regression.

## Existing fixtures

### Phase 2 chamber · build 922d9a5a5a47a48d

| Test ID | Project sources | Integrated behavior | Fate in revision 2 |
| --- | --- | --- | --- |
| P2-S1/S2 | `src/soul.ts`, `src/floor.ts` | Skinned fixture with a paper slip, blue inflatable variant, moving hands, facing, contact and pressing poses | The reference for CHAR S1 and S2. Add hop-waddle and an instanced crowd variant |
| P2-T1 | `src/floor.ts` | Camera-local stamped mallet with brass ends, wind-up, swing and charge stop | The base for VIEW T1 |
| P2-M1–3 | `src/chamber.ts`, `src/floor.ts` | Enclosed bay, aim rings, press jaw, clock, bank panel, feeder, paired intakes, upgrade desk, quota gate | The press and clock inform LINE M1. The rest is replaced by the D1 floor |
| P2-FX/UI | `src/floor.ts`, `index.html`, `src/style.css`, `src/main.ts` | Trajectory dots, paper flecks, live title, prompts, receipts, charge, quota, pause, five-item board | The title, HUD typography and clipped-corner style carry forward |
| P2-SFX | `src/audio.ts` | Oscillator cues for grab, launch, bank, collision, recovery, press, payout and purchase | Placeholder level. Replace with SFX sets |

These are original internal gameplay assets. Their code shares the 38,720-byte application module, the existing mark and the bundled fonts. No hero set, final room art, production audio or decoded-memory audit is claimed.

### Phase 1 fixtures · build 58ac76c76a30f1b6

| Test ID | Source | Status |
| --- | --- | --- |
| P1-SPEC | `src/soul.ts`: a swept custom profile with two bones, a face, hands and a halo | Integrated on both backends. Superseded by P2-S1 |
| P1-BAY | `src/chamber.ts`: room, plate, pressure door, instanced trim, sparks, canvas textures from seed 127 | Superseded |
| P1-UI | `public/mark.svg`, `index.html`, `src/style.css` | The mark is still in use. Review against production UI in Phase 3 |
| P1-TONE | `src/audio.ts`: descending note pair and pitched impact | Superseded by P2-SFX |

The mark is 299 bytes. Two unmodified local Latin font files total 34,200 bytes. Notices ship in `dist/licenses.txt`. A 1080p sample reported 139 draws and about 85k triangles for the Phase 1 scene.

## Planned production inventory

| Group | Deliverables | First pass | Acceptance sample |
| --- | --- | --- | --- |
| CHAR S1–S12 | Twelve soul bodies with shared face controls, hands, slips, accessories, hop-waddle cycles, class actions, and a matching hero mesh and instanced crowd variant | 2E graybox behavior, Phase 3 S1–S2, S12, Phase 5 the rest | Identify by silhouette and motion at 20 m. The crowd matches the hero timing |
| ITEM | Form (pressed-soul document with blinking face), Dossier (bound card and brass clip), Ember (hot paper fleck), Merger documents | 2E graybox, Phase 3 final | Readable in a wobbling carried stack and on a belt |
| STAFF | Receivables clerk (D1), animated clerk for M12, PA grille, empty manager portrait, heavenly inspector, heavenly registrar silhouette | Phase 3 clerk, Phases 4–5 the rest | The clerk visibly receives, stamps and despairs. M12 visibly fetches and returns work |
| VIEW T1–T8 | First-person gloves or hands, eight tools, benefit-rank variants, rack views, contact arcs | Phase 3 T1, Phase 5 the rest | Equip, idle, move, use, alternate, recoil, inspect and switch |
| LINE M1–M16 | Sixteen working assemblies with moving subparts, collision proxies, socket footprints, blocked, jammed and overload cues, and rank-5 and rank-10 variants | Phase 3 M1–M5, Phases 4–5 the rest | Visible intake, work and output match the interaction |
| LANE | Chutes, belts, pneumatic tubes, junctions and supports along authored lanes, plus their blueprint ghosts | 2F graybox, Phase 3 D1 | Items read clearly moving through them |
| KIT structure | Floor, wall and ceiling modules, bay dividers, stairs, mezzanine, catwalks, railings, freight lift and doors | 2D graybox, Phase 3 final | Seamless joins and clear walkways |
| KIT services | Vents, pipes, valves, cable looms, lights, panels, gauges, hatches and the HELL IS FULL sign | Phase 3 | Reusable modules with deliberate terminations |
| KIT dressing | Signs, posters, budget tape, vending machine, contract board, desk stationery, office and factory props, architectural trim | Phases 3–5 | Every cluster tells a local story |
| ROOM D1–D6 | Six authored layouts in the project level format, with landmarks, lighting, backdrops, colliders, nav grids, sockets and lanes | 2D–2F D1 graybox, Phase 3 D1 final, Phases 4–5 the rest | See the compositions in [art direction](ART_DIRECTION.md) |
| MAT | Iron, brass, enamel, rubber, paper, soul, glass, stone, cloud, lava and field materials, wear masks, environment probes | Phases 3–5 | Neutral and room lighting, reduced shader variant |
| FX | Contact, stun stars, stamp punch, charge, ricochet, inhale, portal, split, burst, gravity, overload, merge, build-assembly, acquisition | 2E basic, Phases 3–5 final | Direction readable on a busy floor. Reduced variants work |
| UI | Wordmark, timecard, menus, HUD, clipboard map, requisition signs, tool and machine icons, six branches, 108 node symbols, 24 achievement marks, input glyphs, captions, results | 2E–2F functional, Phases 3–5 final | Legible at every scale with keyboard focus |
| SFX | Tool sets, impacts by material, soul vocal pitch families, machine cycles, the clerk's stamp, the HELL IS FULL buzz, gates, ambience, reward and menu sounds | Phase 2 cues, Phases 3–5 final | Each sound identifies its action without the picture |
| MUSIC | Title, six adaptive department arrangements, merger, credits, endless variation | Phases 3–5 | Seamless loops and transitions on the original motif |
| COPY/VO | Six PA sets, synthesized voice treatments, instruction and reaction captions, contracts, descriptions, secret and achievement copy | 2E onboarding lines, Phases 3–5 | Spaced reactions, one consistent voice, readable text |
| END | Advancing desk, three documents, giant seal, tube journey, envelope, statistics, credits, continuation | Phase 5 | Fully in-engine, with skip and replay, and a safe resume |

## Source to runtime

**Owner constraint.** Every original asset is generated by project code: custom mesh, texture, animation, icon and sound generators written in TypeScript for the browser, or Node scripts that bake output into the build. No Blender, Unity or similar suites, no asset packs, no remote generation services. Every generator must be reproducible from recorded inputs without manual editor steps.

1. Start each asset with a silhouette brief: scale, pivot, contact points, moving parts and intended camera distances. Model the Phase 3 hero set first and review it against the bible before mass production.
2. Keep authored sources, generator inputs and seeds in the project. Favor custom profiles, swept contours, layered assemblies and hand-directed variation. Synthesize music, voice treatments and sound effects.
3. Produce optimized runtime meshes, material maps, rigs or vertex-animation parameters, clips, collision proxies, shared atlases and lower-detail versions. Check winding, normals, UVs, scale, pivots, seams and animation bounds. Bake costly work ahead of deployment.
4. For each asset record the source, authorship, generator version, runtime path, consumers, dependency group, packed bytes, decoded memory, triangle and draw counts, revision hash, review capture and status. Check that every file resolves in a cold production build without external requests.
5. Assign each file once, to boot, shared or a department pack. Reuse shared resources by stable hash. Include optional effects and the finale in the complete offline audit. Keep editable sources and review captures out of the web payload.

Before release, reconcile this manifest against the shipped files and every referenced ID, in both directions. Audit third-party software and font licenses separately from the original game art.
