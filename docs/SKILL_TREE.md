# Skill tree • The Development Board

**Revision 2 · 13 December 2026 · Proposed finite catalog · brief §12.** The board has six branches × six tiers × three nodes = **108** finite nodes. Every A node is a visible transformation, which gives **36**. Each node is one purchase with one effect. The other upgrade surfaces are outside the tree: personal benefits at Procurement, machines, bays and machine ranks at Requisitions, and repeatable postgame ranks. See [design §14](GAME_DESIGN.md) and [economy](ECONOMY_DESIGN.md).

## Reading the board

- **IDs.** A node ID is the branch letter, tier number and column: P Power, H Chaos, C Combo, F Profit, S Souls, A Automation. For example C3A. Tier *n* belongs to department D*n*. IDs are permanent. Replacing a node needs a save-migration plan.
- **Unlock.** The board opens in D1 when the Punch-Clock Arm (D1-R5) is installed, at about minute 8–9. An A node needs its department reached and the previous A in its branch. Tier 1 has no previous A. B and C need their row's A. Cross-links below add a second prerequisite.
- **Costs.** A and B nodes cost Credits. C nodes are specializations and cost Hell Energy. Tier 4–6 A nodes also cost Corporate Influence, within the guaranteed contract award budget. Exact prices come from the economy simulation. Tier-1 hypotheses are given below.
- **Guarantees.** No mutually exclusive forks, no expiring nodes, no mandatory prestige. Every node remains purchasable after the ending. Test all 108 IDs for reachability, a distinct result, a valid host, purchase feedback and persistence.
- **Presentation.** A mechanical routing board with tube junctions. Each branch has an icon, color and line pattern. The slip in the center opens the node related to the last action.

## Power • P: the player and tools

| Tier | A · visible change | B · control | C · specialization (HE) |
| --- | --- | --- | --- |
| 1 | **P1A Charge Ratchet.** A brass ratchet on T1 holds a perfect charge indefinitely | P1B Wider perfect window | P1C Bonk Splash: a tap also stuns souls within 1 m |
| 2 | **P2A Pressure Manifold.** The Mailer fires a three-capsule spread | P2B Shift Mallet sweep +40% arc | P2C Heavy Lifting: no slowdown while carrying Heavy souls |
| 3 | **P3A Twin Anchor.** The Reel holds two tethers at once | P3B Reel reach +50% | P3C Portal frames keep +25% exit speed |
| 4 | **P4A Carbon Copy.** Megaphone orders apply to every soul in a row | P4B Megaphone range | P4C Stamps persist when switching tools |
| 5 | **P5A Split Ledger.** The Gravity Ledger holds two adjustable zones | P5B Higher lift ceiling | P5C Precise field edges |
| 6 | **P6A Fan Binder.** The Reality Binder unfolds into a fan of selectable exits | P6B Parcel capacity | P6C Tighter exit spread |

## Chaos • H: physics and chain reactions

| Tier | A · visible change | B · movement | C · interaction (HE) |
| --- | --- | --- | --- |
| 1 | **H1A Spin Plates.** Angled bounce plates curve banked shots | H1B Banks carry farther | H1C Bowling Shoes: charged swings into crowds move 50% more souls |
| 2 | **H2A Spring Strips.** Belts pop items into the air at junctions | H2B Higher pop | H2C Strips synchronize with the cradle |
| 3 | **H3A Quarter Turn.** Portals rotate momentum by 90° | H3B More exit speed | H3C Sticky souls release only at portal exits |
| 4 | **H4A Reunion Shockwave.** Reunited Split halves emit a pressure wave | H4B Wider wave | H4C Marked batches ignore pushes |
| 5 | **H5A Sympathetic Detonation.** Explosive souls wake a neighboring machine | H5B Longer pulse reach | H5C Shorter reactor recovery |
| 6 | **H6A Echo Arch.** A banked route folds back through one echo once | H6B Larger echo entry | H6C Spin survives the fold |

## Combo • C: slips and stamps

| Tier | A · visible change | B · timing | C · scoring (HE) |
| --- | --- | --- | --- |
| 1 | **C1A Clean Bank Seal.** A manual bank with no floor bounce punches two extra stamps | C1B Ground Grace: a slip survives one floor bounce | C1C Long Shot value scales with distance |
| 2 | **C2A Aerial Catch.** Catching a soul mid-air continues its slip | C2B Wider catch window | C2C Heavy Landing stamp for clean heavy deliveries |
| 3 | **C3A Paired Slips.** Souls leaving crossing portals link their slips | C3B Longer pairing window | C3C Sorted-exit premium |
| 4 | **C4A Countersignature.** A clerk countersigns manual routes that pass the desk | C4B Longer endorsement | C4C Mixed-group credit |
| 5 | **C5A Inversion Stamp.** A gravity reversal mid-route becomes a stamp | C5B Inverted catch window | C5C Opposite-direction entry reward |
| 6 | **C6A Duplicate Authorization.** One stamp may repeat per slip | C6B Higher multiplier cap | C6C Three-family completion reward |

## Profit • F: value and the economy

| Tier | A · visible change | B · yield | C · efficiency (HE) |
| --- | --- | --- | --- |
| 1 | **F1A Commission Desk.** A desk beside Receivables pays +50% on Forms you file by hand | F1B S1 base value 10 → 12 | F1C First requisition of each machine type costs 25% less |
| 2 | **F2A Bounty Board.** The office board posts a rotating archetype bounty | F2B Heavy soul bonus | F2C Golden Parachute: a missed Golden soul still leaves a partial premium |
| 3 | **F3A Express Labels.** Sorted deliveries sell as express automatically | F3B Higher label value | F3C Lower Energy fees on portal options |
| 4 | **F4A Dividend Printer.** Staffed lines print a dividend on adjacent lines | F4B Group dividend | F4C Lower clerk costs |
| 5 | **F5A Charge Conversion.** Excess reactor charge converts to Credits | F5B Conversion yield | F5C Lower inversion running cost |
| 6 | **F6A Joint Clearing Desk.** A shared Heaven–Hell desk pays for matched batches | F6B Matched-batch value | F6C Cheaper repeatable refits |

## Souls • S: arrivals, capacity and archetypes

| Tier | A · visible change | B · availability | C · handling (HE) |
| --- | --- | --- | --- |
| 1 | **S1A Twin Hatch.** Hatches sometimes drop pairs | S1B Shorter arrival interval | S1C Standing Room Only: more capacity per bay |
| 2 | **S2A Call Bell.** Choose the next arrival's weight class | S2B More frequent Golden souls | S2C Complaints Officers wait longer before blocking |
| 3 | **S3A Hitchhikers.** Sticky souls ride other souls into machines | S3B Longer attachment | S3C Longer Nervous hop warning |
| 4 | **S4A Scheduled Groups.** Executives arrive leading a scheduled group | S4B Larger groups | S4C Longer reunion allowance |
| 5 | **S5A Contagious Polarity.** Corrupted souls pass their reversal on | S5B Longer polarity cue | S5C Higher burst threshold, for control |
| 6 | **S6A Escort Program.** Angelic souls arrive paired with a grounded escort | S6B Larger halo arrival share | S6C The escort link survives sorting |

## Automation • A: machines and logistics

| Tier | A · visible change | B · throughput | C · routing (HE) |
| --- | --- | --- | --- |
| 1 | **A1A Hopper Magnet.** A coil on press hoppers pulls in stunned souls within 2 m | A1B Arm Reach: Punch-Clock Arm radius +50% | A1C Arm Banks: the arm can target the Bounce Plate, and its banks earn Bank |
| 2 | **A2A Pressure Switch.** Belts couple to the Launch Cradle | A2B Belt capacity | A2C Heavy souls divert to the launch queue |
| 3 | **A3A Routed Sorting.** Sorter decisions select portal destinations | A3B Funnel throughput | A3C Priority sorting slot |
| 4 | **A4A Overflow Authority.** Clerks operate overflow gates | A4B Deeper desk queue | A4C Reserved manual pickup lane |
| 5 | **A5A Reactor Clock.** The reactor times inversion reversals | A5B More stored charge | A5C Reactor spill feeds idle cells |
| 6 | **A6A Five-Floor Sync.** M16 synchronizes the lower five departments | A6B Larger settlement batches | A6C Alternate between two routing plans |

The six tier-6 A nodes are capstones.

## Cross-links

| Node | Also needs | Observable interaction |
| --- | --- | --- |
| H1B | C1A | Clean banks carry visibly farther |
| C2C | P2B | A heavy landing from a wide mallet sweep lights the slip |
| A3C | S2A | The class picked with the bell gets a reserved exit |
| P4B | A3A | Megaphone orders reach the remote sorter through a gate |
| S5C | H4A | A reunion shockwave is less likely to set off an unwanted burst |
| F6B | C5A | Inverted deliveries qualify for the joint desk premium |

## Tier-1 price hypotheses

These must fit the D1 economy, where the board opens at about 300 CR/min.

| Branch | A (CR) | B (CR) | C (HE) |
| --- | ---: | ---: | ---: |
| Power | 800 | 450 | 40 |
| Chaos | 700 | 500 | 60 |
| Combo | 600 | 400 | 50 |
| Profit | 900 | 600 | 50 |
| Souls | 750 | 500 | 60 |
| Automation | 650 | 450 | 50 |

Tier 1 costs about 7,250 CR and 310 HE in total. A D1 player is expected to buy two to four nodes and finish tier 1 in D2. Before implementation, cost every node against the expected income at its earliest reachable state. During development, compare paired saves with and without each effect. A node with no measurable or visible benefit goes back to design.

## Save compatibility with Phase 2

C1A and P1A keep their Phase 2 meanings. A1A, A1B and S1A are reassigned: the old plate, feeder and twin intake are now requisitions. Phase 2 test saves migrate by refunding installed purchases as Credits, so no ID remapping is needed. See [technical design](TECHNICAL_DESIGN.md).
