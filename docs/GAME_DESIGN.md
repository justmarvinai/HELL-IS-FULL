# HELL IS FULL • Game design

**Revision 2 "The Floor" · 13 December 2026 · Owner-directed redesign, details proposed.** This replaces the fixed-chamber trick-shot design prototyped in Phase 2A–2C. It covers brief §§2–16 and 23–25. All numbers are starting hypotheses for simulation and playtesting, not verified results. Reasons for each change are in the [decision log](DECISIONS.md).

## 1. Pitch

Souls fall into Hell faster than anyone can process them. You are the newest intern in Hell Incorporated's Employee Processing department. You run around a first-person factory floor, bonk rubbery little souls and carry or launch them into bureaucratic machinery. The machines press them into paperwork, and you file it for Credits. You spend the Credits on a heavier hammer, more machines, conveyors and floor space until the department runs itself. Then you take the freight lift down to the next department. Eventually Hell Inc. acquires Heaven.

*Eternal suffering. Limited capacity.*

## 2. Why the redesign

The Phase 2 chamber proved the foundations: input, physics, one-time settlement, saving and offline play. As a game, it is a shooting gallery. The soul waits on a pedestal 1.5 m in front of the player, and the press is 3.5 m behind it. Moving achieves nothing. There is nothing to find, carry or expand, and automation removes the only verb.

The brief asks for escalation that is "visible, audible, mechanical, and environmental" (§4.3). It also asks for a player who "should increasingly feel like they are operating a ridiculous physical factory rather than interacting with a spreadsheet" (§10). The owner asked for a true 3D incremental game that feels like *Can 'Em All* without copying it. See [owner decisions §4](OWNER_DECISIONS.md).

## 3. Reference and originality guardrails

**The feel we want** comes from physical first-person factory incrementals: a body in a walkable space, physical objects everywhere and manual labor first. Every automation replaces a chore you have done yourself, and the factory visibly grows around you.

**What stays ours.** Brief §2 forbids copying another game's characters, environments, overall mechanics, interface, progression structure, assets, branding or look.

| Area | Reference genre, per public descriptions of *Can 'Em All* | HELL IS FULL |
| --- | --- | --- |
| Premise | A truck delivers creatures. They are defeated, crushed and canned | Damned souls fall through the ceiling of an overfull Hell. Nobody dies. Souls are processed into paperwork |
| Core verb | Weapons defeat creatures | A hammer bonks and launches living souls. Trick shots stamp a routing slip |
| Pressure | — | Capacity: the floor fills up and the HELL IS FULL sign turns arrivals away |
| Product and sale | Cans go into a selling tube | Flattened, still-blinking **Forms** go to the **Accounts Receivable** window, where a demon clerk stamps them RECEIVED |
| Structure | One factory, with prestige by selling it | Six handcrafted departments, contracts, career ranks and an ending that acquires Heaven. Prestige comes only after the ending |
| Identity | Its own | Hell Inc. corporate satire, the routing-board skill tree and the receipt tube that runs to Heaven |

**Rules.** No truck intake, cans or canning, and no selling tube. No prestige before the ending. Do not borrow names, creatures, layouts, UI, art or sounds. When unsure, choose the more bureaucratic Hell Inc. answer.

## 4. Pillars

The brief's §4 principles still apply. Every action must feel good before any reward, progression must not manipulate, and automation must enhance play rather than replace it. Five pillars make them concrete.

1. **The floor is the game.** Everything happens in a walkable 3D factory. You buy factory parts where they will stand and watch them get built. No upgrade exists only as a menu number.
2. **You are the first conveyor belt.** At first you hunt, carry and deliver by hand. Each automation replaces a chore you have personally done, so you feel what it is worth.
3. **Hell is full.** Arrivals keep coming and the floor visibly fills. The core incremental tension is intake versus throughput. Overflow is never a fail state, only lost potential.
4. **Skill pays.** Trick shots, stamps, crowd strikes, rare souls and jams keep active play 25–60% ahead of an idle line at equal investment. That target needs verification.
5. **Escalation you can see.** You start with one hatch, one press and one bored clerk. By D6, hundreds of souls stream through tubes, belts and portals across six departments.

## 5. Loops

| Scale | Loop |
| --- | --- |
| 10 s | Spot a soul, bonk it, then grab or launch it into a machine. The machine makes a Form, you file it and get paid. |
| 1 min | Balance arrivals against capacity. Choose between a quick hand delivery and a riskier trick shot. Carry a stack of Forms. |
| 10 min | Buy automation and floor space. Your role shifts from labor to rare souls, combos, jams and bottlenecks. |
| Session (~1 h) | Reach a new department with new soul behavior, a new tool and new machines, and connect it to earlier lines. |
| Game (2–5 h) | Six departments, the acquisition of Heaven, the ending, then optional endless play. |

## 6. Why the player moves

Movement must be necessary from the first minute and stay rewarding after automation.

| ID | Reason to move | Example |
| --- | --- | --- |
| MV1 | **Roaming targets.** Souls land, wander, flee, hide and climb. They never wait on pedestals | A Nervous soul bolts behind the furnace |
| MV2 | **A spatial chain.** Intake, processing and filing are metres apart. Products are physical items you haul until something automates it | Carry a wobbling stack of Forms across the floor to the Receivables window |
| MV3 | **Expansion.** Sealed bays behind budget tape open into new floor space, hatches, sockets and shortcuts | Bay C reveals the vent the Golden souls escape through |
| MV4 | **In-world purchasing.** Machines and floor space are bought at their location. Personal benefits come from the vending machine in each department | Walk to the chalk outline of a funnel and hold E |
| MV5 | **Pickups.** Combos and furnaces release Embers (Hell Energy) that drift toward you within magnet range | Sprint through an ember cloud after a big combo |
| MV6 | **Events.** Golden souls, jams, escapees, rush hours and complaints happen somewhere specific | A jammed press three bays away needs a hammer |
| MV7 | **Verticality.** Catwalks, chutes, launch arcs and later grapples, gravity zones and clouds | Launch a soul up into the mezzanine furnace |
| MV8 | **Travel.** A freight lift links departments, and earlier floors keep producing | Ride down to D3 while D1 and D2 keep paying |

Navigation must stay easy. Use large diegetic signage, painted floor lanes, a toggleable waypoint for the current objective and any pinned requisition, and a clipboard map.

## 7. Player, controls and traversal

The body is a 1.8 m capsule with eyes at 1.65 m. Proposed starting values are walk 4.2 m/s, sprint 6.8 m/s, a 0.6 m hop, and a slide under low pipes and belts when crouching at sprint speed. Tune all of them in graybox.

| Input | Action |
| --- | --- |
| WASD, Shift, Space, Ctrl | Move, sprint, jump, slide while sprinting |
| Mouse | Look. Arrow keys remain a fallback without pointer capture |
| Left tap | **Bonk.** A short knock in the aim direction that also stuns the soul for about 3 s |
| Left hold and release | **Charged swing.** Launches along the aim. The perfect window, trajectory preview and hopper assist come from Phase 2 |
| Left while carrying | Throw the held soul or the top Form |
| Right | Tool alternate. For T1, a bank assist toward the nearest bounce plate |
| E | Grab, drop into a hopper or onto a counter, operate a machine. Hold E for 0.5 s to buy a requisition |
| 1–8, wheel | Select a tool |
| C | Clipboard: contract, floor map, pinned requisitions |
| Tab | Development Board, once unlocked |
| M, Esc | Mute, pause |

**Traversal progression.** D1 has walk, sprint, jump and slide. The D2 Spring Loafers benefit gives a high jump to catwalk shortcuts. D3 adds Dispatch Reel grapple anchors, D5 gravity flip zones and D6 cloud trampolines. Optional movement shortcuts reward exploration. Required routes never need advanced movement.

## 8. Souls

Souls are the stars. They are adorable, expressive, rubbery and alive through every process. They are never destroyed. They are flattened, filed, bundled and eventually acquired.

**Lifecycle.** A soul falls, lands, then wanders and reacts or flees. A bonk stuns it. From there it can be held, go airborne, be captured, be processed and become a Form.
- When a stun runs out, the soul recovers and wanders again.
- If a soul is stuck for more than 8 s or leaves the playable area, it becomes **lost**. It reappears from the nearest hatch's Lost & Found chute with its ID and no payout.

**Locomotion and acting.** Souls hop-waddle: short hops with squash and stretch that read at distance and are cheap to animate for crowds. Within about 6 m they look at the player. They blink and glance around, panic when a neighbor is bonked, complain while held and see stars while stunned. Their vocalizations are synthesized gibberish with a pitch family per archetype.

| ID · debut | Archetype | On the floor | Counterplay and opportunity | Base value |
| --- | --- | --- | --- | ---: |
| S1 · D1 | Ordinary | Curious, slow, mild flight from a charging player | The reference for aim and timing | 10 CR |
| S2 · D1 Bay B | Inflatable | Bouncy, floats slightly, drifts on air vents | Gains height on banks, which makes Air time and Bank easy. Catch it before a wild second bounce | 15 |
| S12 · D1 Bay C, rare | Golden | Sprints for the escape vent and leaves after 45 s | Chase it. A clean delivery keeps its premium | 250 |
| S3 · D2 | Heavy | Plods and shoves smaller souls aside | A tap only stuns it. Charged swings, belts or the cradle move it. Carrying it slows you | 40 |
| S4 · D2 | Complaints Officer | Marches to the nearest machine, blocks the hopper and demands a manager | Jams automation until you remove her. Her outburst makes nearby souls flee faster | 30 |
| S5 · D3 | Sticky | Climbs walls and ceilings and clings to surfaces and other souls | Knock it loose. It rides the next moving surface | 30 |
| S6 · D3 | Nervous | Darts erratically, telegraphs each hop | Funnel it, or time its hop for a bank | 30 |
| S7 · D4 | Executive | Walks with a two-to-five soul entourage | Lead him into a machine and the group follows for a dividend | 80 + group |
| S8 · D4 | Split | Ordinary until hit hard, then splits into halves that run in opposite directions | Deliver the halves to different exits for a reunion bonus. Value splits exactly | 60 |
| S9 · D5 | Explosive | Puffs up when hit. A threshold impact releases a cartoon pressure wave | Chain reactions that wake neighboring machines once | 50 |
| S10 · D5 | Corrupted | Glitches, and periodically flips gravity in a small radius after a warning | Ceiling routes and inverted stamps | 60 |
| S11 · D6 | Angelic | Floats up toward high openings | Pull it down with downward fields or the Reel | 120 |

Every archetype must differ mechanically, not just cosmetically (brief §8). Variants within an archetype change their crest, pupils, brows, accessories and timing while keeping a stable class silhouette.

## 9. Products, processing and settlement

1. A soul enters a processor hopper. The **Payroll Press** cycles: the motor labors, the jaws slam, and a **Form** pops out. A Form is the soul pressed flat into a document, face printed on and still blinking, with the routing slip as its header.
2. The slip **closes at the press**. Its stamps set the Form's value in whole Credits and release any Hell Energy as Embers. See [economy](ECONOMY_DESIGN.md).
3. Forms are physical items. They rest on the output tray or the floor. You can carry them in a stack (Grip benefit), throw them, suck them up with the Mailer, or send them along chutes, belts and tubes.
4. **Accounts Receivable** is a staffed service window with a bell, a ticket dispenser and a bored demon clerk. A Form slapped on the counter or delivered down a chute is stamped RECEIVED and paid **once**. The clerk visibly struggles as throughput rises, and window levels add clerks.
5. From D2 the **Binder** turns five Forms into a **Dossier** worth more than its parts. A Dossier counts as five Forms for quotas and is one physical object, which relieves logistics.
6. **Embers** drift toward you within magnet range. Otherwise they settle into the department's Ember Jar after about 15 s. They are never lost.

**Invariants carried over from Phase 2.** Each soul makes exactly one Form, and each Form or Dossier makes exactly one payout. IDs survive splits and bundles. Repeated contacts add nothing. Reloading never duplicates or deletes settled value.

## 10. Arrivals and capacity: "Hell is full"

- Ceiling hatches drop souls at intervals. Loose, unprocessed souls count against the department's capacity, which is the sum of its open bays.
- At capacity the **HELL IS FULL** sign over each hatch buzzes on and the hatches close. A ticket dispenser counts souls "turned away", a satirical statistic. There is no penalty except lost potential.
- **Tuning goal.** Early arrivals slightly outpace manual throughput, so the sign first lights around minute 2–3 and motivates the first automation. Later, Admissions upgrades raise intake and machines raise throughput, and the player manages the bottleneck.
- **Rush hour.** The PA announces a 30 s spell of double arrivals. It tests capacity and sets up the next point.
- **A full floor is a bowling alley.** A charged swing into a packed crowd scores Strike stamps. Letting the floor fill to set up a giant shot is a deliberate risk-and-reward choice.

## 11. Routing slips and combos

Every arriving soul wears a paper slip. Physical events punch shapes into it in flight, visibly and with a tick. The slip prices the Form at the press. Three stamp families have distinct shapes and pitches.

| Family | Stamps |
| --- | --- |
| Technique | Long Shot (enters a hopper from ≥ 8 m), Air Time (≥ 0.8 s airborne), Perfect (release window), Overdrive (power > 0.8), Redirect (hit again mid-air), Catch (caught mid-air and thrown), Throw |
| Route | Bank (wall), Spring (powered plate), Belt Ride, Cradle, Mail (fired by the Mailer), Portal, Sorted, Inverted |
| Incident | Collision (two souls in flight), Strike (one swing moves three or more souls), Burst, Overload |

- **Pricing.** Each qualifying stamp adds ×0.25 to the multiplier, up to an early cap of ×3. Combo nodes raise the cap. This is the Phase 2 formula, still to be simulated.
- **Anti-exploit.** Each stamp counts once per slip. A slip closes after the soul rests on the floor for 1.0 s, which node C1B extends. Repeated contact with the same object adds nothing, and a collision pair counts once. Deliberate loop upgrades grant explicit extra passes. Automatic launches earn route stamps but never Technique stamps.
- **Callouts** scale with the slip: 3 stamps UNNECESSARY FORCE!, 4 ETHICALLY QUESTIONABLE!, 5 OSHA VIOLATION!, 6 THIS IS PROBABLY ILLEGAL!, 7+ MAXIMUM DAMNATION!. A Strike of five or more is INDUSTRIAL CATASTROPHE!, a Golden delivery THE SHAREHOLDERS APPROVE! and a Long Shot over 20 m EXTREMELY PROFITABLE!. Suppress repeats and keep them readable.
- **Productivity streak (proposed).** Manual deliveries within 4 s of each other build a streak that adds a little Energy. Cut it if playtests show it creates stress.

## 12. Tools

Each tool has its own model, animations, sounds and visible specializations, and a reason to come back to it later.

| ID · debut | Tool | Primary / alternate | Role on the floor |
| --- | --- | --- | --- |
| T1 · D1 start | Employee-Issued Hammer | Bonk and charged launch / bank assist | Precision. You must walk up to souls. Benefits visibly enlarge the head |
| T2 · D1 contract | Pneumatic Mailer | Inhale loose souls and Forms into a brass canister / fire them as interoffice capsules | Sweep the floor, carry in bulk, deliver at range |
| T3 · D2 | Shift Mallet | Wide sweep that launches a row / plant a temporary deflector post | Crowd control and bank lines |
| T4 · D3 | Dispatch Reel | Tether and steer a soul / reel yourself to grapple anchors | Vertical traversal in the mail hall and extraction of priority souls |
| T5 · D3 | Portal Projector | Place an entry and an exit on marked frames, for souls and items only | Shortcuts that preserve speed |
| T6 · D4 | Restructuring Megaphone | "Form an orderly queue": souls in a cone line up and march to a target / summon a clerk | Herding instead of carrying |
| T7 · D5 | Gravity Ledger | Float a local cluster / flip a marked field | Ceiling routes. You can walk on flipped zones |
| T8 · D6 | Reality Binder | Fold a group into one parcel / unfold it across open receivers | Batch handling at Heaven's scale |

## 13. Machines and logistics

| ID · debut | Machine | What visibly happens |
| --- | --- | --- |
| M1 · D1 | Payroll Press | Top hopper, laboring motor, slamming jaws. Soul in, Form out. Levels add speed, queue and a second jaw |
| M2 · D1 | Accounts Receivable | Service window with a demon clerk, bell and RECEIVED stamp. Pays for Forms and Dossiers |
| M3 · D1 | Bounce Plate | Sprung wall plate with an angle lever. Bank and powered Spring stamps. This was Phase 2's return plate |
| M4 · D1 | Intake Funnel | A floor funnel that swallows stunned or launched souls and sends them by chute to a linked machine |
| M5 · D1 | Punch-Clock Arm | A timed hammer arm that bonks souls in its radius toward a target. This was Phase 2's clock feeder |
| M6 · D2 | Conveyor and Chute | Belts and chutes along authored lanes, bought segment by segment |
| M7 · D2 | Launch Cradle | Flings heavy loads along a fixed arc over crossings and up levels |
| M8 · D2 | Record Furnace | Burns Forms into Hell Energy. A lever sets the share diverted from Receivables |
| M9 · D2 | Binder | Stitches five Forms into one Dossier |
| M10 · D3 | Portal Pair | Linked frames for souls and items that preserve speed |
| M11 · D3 | Sorter | Gates that route by archetype, product or slip value |
| M12 · D4 | Clerk Desk | An animated demon clerk who hauls, bonks, sorts or unjams inside a work cell |
| M13 · D4 | Dividend Drum | Pays a bonus for mixed batches of three or more archetypes |
| M14 · D5 | Reactor | Stores Energy and releases a bounded pulse that speeds nearby machines |
| M15 · D5 | Inversion Ring | Turns one lane upside down |
| M16 · D6 | Acquisition Seal | Aligns three windows, embosses merger documents and becomes the endless batch terminal |

**Rules.**
- **Sockets.** Machines go only into authored sockets, shown as chalk blueprint outlines with a requisition sign. Some sockets accept several machine types. You choose at purchase and can refit later at a discount. This follows brief §10's curated placement. Revisit after the 2F playtest.
- **Lanes.** Chutes, belts and tubes follow authored lanes between sockets and are bought per segment. Walkways stay clear. Low lanes create slide or jump moments.
- **Readability.** Every machine shows its intake direction, occupancy, current action and blocked or jammed state through shape, motion and sound.
- **Jams.** Overfeeding a hopper, or feeding it the wrong item or a Complaints Officer, jams the machine with smoke and an alarm. A hammer hit (percussive maintenance) or a clerk fixes it. A jam never destroys items. Jams keep the player relevant in automated lines. Keep them rare and caused by player choices.
- **Backpressure.** A full output stops the machine and items queue visibly. If every outlet is blocked, feeding stops and a free reset is offered.
- **Levels.** Machine plaques sell speed, capacity and quality ranks. Ranks 5 and 10 change the model visibly.

## 14. Upgrade surfaces

| Surface | Where | Sells | Debut |
| --- | --- | --- | --- |
| **Procurement** | A vending machine in each department | Employee benefits: personal ranks such as Hammer Weight, Grip, Sneakers, Lanyard and later tool ranks | First minute |
| **Requisitions** | Blueprint signs at sockets, lanes and sealed bays, plus each machine's plaque | Machines, lanes, bays, hatches and machine levels | ~2–3 min |
| **Development Board** | A routing board on the office mezzanine, later reachable with Tab anywhere | The [skill tree](SKILL_TREE.md): 108 finite nodes | Around minute 8, when management notices you |

**Contracts** are separate. Each department posts a contract on its office board. Completing it earns a promotion, Corporate Influence, the next tool and access to the freight lift. Introduce one surface at a time, and keep currencies, menus and machines quiet in the first minutes (brief §25).

## 15. Departments

Each department has a distinct space, a movement problem, an entry sightline, a landmark, a sealed-bay expansion path, a recovery route, an office with a board and a visible contract. A central freight lift connects all visited floors, and earlier floors keep producing (see [technical design](TECHNICAL_DESIGN.md)).

| Department · career band | Space and movement | New content | Contract (proof) · secret |
| --- | --- | --- | --- |
| **D1 Employee Processing** · Unpaid Intern · 0–15 min | Basement boiler floor with four bays and an office mezzanine. Learn to hunt, carry and launch | S1, S2, S12 · T1 · M1–M5 | File 150 Forms, earn 3,000 gross CR, land one Long Shot from ≥ 10 m · bank a soul through the broken clock face |
| **D2 Industrial Damnation** · Junior Damnation Associate · 15–40 | Two-level foundry with crossing belts, catwalks and heavy loads | S3, S4 · T2 in use, T3 · M6–M9 | Run heavy and light souls through one connected line and meet a Dossier quota · catch a return above the catwalk |
| **D3 Supernatural Logistics** · Processing Specialist · 40–80 | Four-storey mail hall around a suspended sorting drum, with grapple traversal | S5, S6 · T4, T5 · M10–M11 | A portal delivery upward plus one sorted batch · the unlisted mail slot behind the drum |
| **D4 Corporate Hell** · Department Manager · 80–130 | Open-plan office floors with work cells. Herd groups and staff the lines | S7, S8 · T6 · M12–M13 | Staff a line and personally rescue a diverted batch · stamp the director's empty chair |
| **D5 Reality Processing Division** · Chief Executive of Eternal Suffering · 130–190 | Rotating vault with gravity zones and walkable ceilings | S9, S10 · T7 · M14–M15 | An inverted delivery and a relayed overload · reach the ceiling timeclock with a soul |
| **D6 Heavenly Acquisition** · Hostile Heavenly Takeover · 190–300 | A marble registry over clouds. The burgundy desk advances up an impossibly grand aisle | S11 · T8 · M16 | File three merger documents and sign the takeover · send an unsigned form through the choir loft |

Gates use cumulative output plus one repeatable skill demonstration. The contract supplies whatever device or test soul it needs, and offers a generous assisted option. No secret, optional purchase, rare spawn or timed performance is ever mandatory.

## 16. D1 Employee Processing in detail

**Starting blueprint, to be iterated in graybox.** The floor is about 28 × 24 m with a 7 m ceiling.
- **Bay A** (start) is about 14 × 12 m. It holds hatch H1, the Payroll Press against one wall and the Accounts Receivable window about 10–12 m away. Carrying a Form between them takes about 3 s.
- The Procurement vending machine stands near the window. Stairs lead to the office mezzanine with the Development Board and the contract.
- **Bays B–D** sit behind budget tape and BUDGET PENDING signs:
  - **B, Belt Alley:** second hatch and Inflatables.
  - **C, Records Pit:** third hatch, a second press socket and the Golden escape vent.
  - **D, Overflow Hall:** fourth hatch and the largest capacity.
- The freight lift waits behind a contract gate.

```
              N                     [freight lift — contract gate]
  ┌──────────────┬───────────────┬──────────────┐
  │ BAY C        │ BAY D         │              │
  │ Records Pit  │ Overflow Hall │              │
  ├──────────────┼───────────────┴──────────────┤
  │ BAY B        │ BAY A (start)                 │
  │ Belt Alley   │  H1 hatch    M1 press         │
  │              │  M2 window   vending  stairs ▲ office
  └──────────────┴───────────────────────────────┘
                   you fall in here ↑
```

**First fifteen minutes.** Times are targets for brief §5. Prices are in [economy](ECONOMY_DESIGN.md).

| Target time | Beat | What it teaches |
| --- | --- | --- |
| 0:00 | **New Game.** You fall through the arrivals hatch like every other soul and land on a pile of complaint forms. The PA says: "Welcome aboard. Your probation began yesterday." The hammer hangs on a hook: COST OF LOSS WILL BE DEDUCTED | Look, walk, E |
| 0:10 | The first soul drops, looks at you and waddles off. Bonk it, it sees stars. Grab it and throw it into the glowing press hopper. SLAM. A Form pops out, still blinking | Bonk, grab, throw |
| 0:35 | Carry the Form along the painted lane to the window. The clerk sighs, stamps RECEIVED, and you get +10 CR from the wall counter's mechanical clatter | The chain and payout |
| 0:45–1:30 | A soul arrives every ~6 s. After the third delivery a hint offers a charged launch straight into the hopper from range: Long Shot, +25% | Skill pays |
| ~1:00 | The first benefit is affordable at the vending machine: Grip I (carry five Forms) or Hammer Weight I | First purchase, 30–90 s |
| ~2:30 | The floor fills. HELL IS FULL buzzes on for the first time and the PA makes a joke | Capacity pressure |
| ~3:00 | **First requisition.** A pneumatic chute from the press to the window assembles overhead. Forms now file themselves | First automation, 5 min transformation |
| ~4:30 | Budget tape is cut on Bay B. Lights come on, a second hatch opens, Inflatables arrive and the music gains a layer. A Bounce Plate opens bank shots | Expansion, new soul, new route |
| ~6:30 | An Intake Funnel by H1 is chuted to the press. You only need to knock souls into it | Logistics |
| ~8:30 | A Punch-Clock Arm bonks souls into the funnel on its own, and the basic chain runs itself. Management notices you and the Development Board opens | Automation, skill tree |
| 9–15 | Open Bays C–D, add a second press, level machines, chase Golden souls and work toward the contract. Filing it earns a promotion, the Pneumatic Mailer and the freight lift | Optimization, rare events, promotion |

## 17. Floor events

| Event | Trigger | Response | Debut |
| --- | --- | --- | --- |
| Golden soul | Rare arrival, about every 3–5 min to start | Chase it before it reaches the escape vent | D1 Bay C |
| Jam | A hopper is overfed or fed the wrong item | Percussive maintenance, or a clerk | D1 late |
| Rush hour | PA announcement | Double arrivals for 30 s | D1 |
| Escapee | A soul climbs into a vent | It pops out in another bay or the office | D2 |
| Complaint | S4 reaches a machine | Remove her, or launch her into a crowd | D2 |
| Inspection | A heavenly inspector with a clipboard tours the floor | Violations during the visit feed the satirical Safety Violations statistic and Influence (proposed) | D4 |
| Overload | Reactor pulses or Explosive chains | Ride the speed burst. Bounded by the propagation budget | D5 |

## 18. Finale and postgame

1. **Assets.** Feed M16 a consolidated batch from the lower departments. The brass nameplate on the first gate turns red.
2. **Liabilities.** Guide a floating applicant through the inverted register. A cloud conveyor lowers the boardroom onto the factory floor.
3. **Signatures.** Relay a stamped parcel through three marked stations. Recover locally after each miss. Signed pages persist across saves.
4. Swing the original T1 hammer at the enormous APPROVED seal. Completion saves once before the cutaway. The receipt tube runs backward through all six departments and delivers the player's first payslip. Heaven's choir sings the timeclock motif. The envelope contains a deduction for the envelope.

**Results.** Show total souls, lifetime revenue, best combo, peak rate, finite upgrades, safety violations, shareholder satisfaction, souls turned away and insulting compensation. Label the satirical figures. Offer skip, replay, credits and Continue. A crash during the sequence resumes from the completed record without paying twice.

**Endless.** Keep the factory. Raise optional production targets, buy repeatable ranks, change machine modifiers, meet stronger soul traits and chase local rate, score and combo records. **Subsidiary prestige is optional and comes only after the ending.** It starts a separate subsidiary with inherited permanent benefits and a fresh floor. Preview the changes, confirm and back up first. The original factory stays selectable. Unowned finite nodes remain purchasable after the credits.

## 19. Interface, writing and onboarding

- **Diegetic first.** Mechanical wall counters show Credits and quota. Machine plaques, the HELL IS FULL signs, the clerk's window and the contract board carry information. The HUD keeps only the wallet, contract line, reticle, charge meter, the slip of the soul in hand or in flight, carried items and short prompts.
- **Requisitions.** Look at a blueprint sign to see a price and an effect preview, then hold E to confirm. A paused clipboard map lists available requisitions and can pin one as a waypoint. Never spend on a stray click.
- **Title screen.** Looks through a timeclock window into the live floor. New Game, Continue, save slots, settings and credits. Explain unavailable actions. Confirm destructive replacements and keep a backup.
- **Development Board.** Six branches on a mechanical routing board. It shows costs, prerequisite paths, before and after effects and the next affordable choice. It supports pan and zoom, keyboard traversal, search, fit, focus return and an accessible list view.
- **Achievements.** Target 24, four per department: a first, a trick, a production challenge and the secret. Examples: "Return to Sender", "Middle Mismanagement", "Acquired Taste". The ending unlocks the D6 story achievement.
- **Comedy comes from timing.** Let a machine finish a spectacular failure before the PA calls it a successful drill. Give each department a recurring office grievance, with the Receivables clerk as D1's. Suppress duplicate chatter, caption important lines and keep objective wording literal. Example signs: WE ARE HELL. NOT A CHARITY.; 0 DAYS WITHOUT ETERNAL SUFFERING; SCREAMING IS NOT A VALID PAYMENT METHOD.
- **Onboarding.** Teach through play with single input glyphs. There are no modal lessons. Persist tutorial completion by demonstrated action, and allow short instructions to be replayed from pause.

## 20. What carries over from the Phase 2 prototype

| Phase 2 element | In revision 2 |
| --- | --- |
| Hammer tap and charge, perfect window, overdrive, hopper assist, trajectory dots | Kept as the T1 core |
| Right-button bank assist | Kept. It now aims at the nearest bounce plate |
| Return plate A1A, high and low arc | M3 Bounce Plate requisition with an angle lever |
| Clock feeder A1B | M5 Punch-Clock Arm |
| Twin intake S1A | Bay B's second hatch, plus the Admissions rank |
| Clean bank seal C1A, charge ratchet P1A | Kept as nodes C1A and P1A |
| Routing slip, `priceSlip`, settlement invariants, IDs | Kept. Settlement now completes at Receivables |
| Fixed 60 Hz step, input cancellation, pause on blur | Kept |
| Validated save, serialized writes, offline worker, pack budget | Kept. The save moves to schema v2 with a migration |
| Soul fixture: flame body, face, hands, slip | Kept as the S1 reference. Add hop-waddle locomotion and an instanced crowd variant |
| Quota gate, freight door | Becomes the contract gate and freight lift |

## 21. Open design questions, resolved by playtest

1. Is hand-carrying Forms fun for its roughly three minutes, or should the first chute arrive sooner? Measure in 2E.
2. Do curated sockets feel creative enough, or does D2 need a limited free-placement mode for belts? Decide after 2F.
3. Does the productivity streak add flow or stress?
4. Offline earnings are currently none, a Phase 1 decision. Is an "overnight shift report" wanted for endless?
5. How many loose souls can D1 hold before readability and performance suffer? Start at 10 per bay and measure.
