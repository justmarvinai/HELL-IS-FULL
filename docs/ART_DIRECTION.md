# Art direction bible • Hell Incorporated

**Revision 2 · 13 December 2026 · Standard for all asset production · brief §§8, 16–19, 22–23, 30, 32.** The test is a screenshot with all UI hidden. It should still be obvious who needs help, where they should go and which corporate department will take the credit. Revision 2 adds what a walkable factory floor needs: readability at 20 m, crowds, products, signage and requisition blueprints.

**What already works.** The Phase 2 captures in `.artifacts/` (title, first-person and WebGL views, ignored by Git) show the reference look to preserve:
- the mint flame-bodied soul with big glossy eyes, blush, mitten hands, a paper slip and a crooked halo
- the warm industrial palette
- the condensed sign lettering and the clipped-corner UI

Phase 3 replaces construction primitives, not this identity.

## Identity and silhouette

Hell Inc. bought its factory secondhand and spent the refurbishment budget on stationery. The company mark is a tall split arch with a square bite taken from its upper right corner. Repeat that clipped corner on brass plaques, timecards, receipt tubes, requisition signs and menus. The one flawless thing in the building is the embossed letterhead. A new acquisition first gets a tiny sticker, then permanent hardware.

- **Souls** have soft asymmetry, pinched crests, weighty bottoms and two floating mitten hands. They stand about 0.7 m tall, with eyes covering roughly a third of the front. Use a continuous pear-to-flame contour with an offset curl, a paper slip and a flexible mouth, and keep a distinct dark eye shape at distance. Variants change crest, stance, pupils, brows, accessories and slip wear within a stable class silhouette. Every archetype must be identifiable **by silhouette and motion at 20 m**.
- **Machines** have thick chamfered jaws, heavy bases, off-center gauges, tension arms, chunky hinges and legible negative space. Every intake has a pale inner lip, directional chevrons and a visible route through the device, and the exit motion predicts the trajectory. Keep small fasteners away from focal edges.
- **Tools** sit in the lower right at rest, leaving the center and the next landing point clear. T1 has a drooping rubber grip, a dented brass payroll face and a crooked inventory tag. Keep the contrast between that face and the final seal. Every later tool gets its own resting contour, mechanism, switching gesture and sound. Benefit ranks visibly change the model: a heavier head, a taped grip, a bigger canister.
- **Architecture** works at human scale: eyes at about 1.65 m, 2.4 m service doors and 3 m modular bays. Keep the floor uncluttered and run dense cables overhead, with a quiet backdrop behind moving souls. Exaggerate the freight doors and lift. Every bay includes one overlooked work station.

## Palette and materials

| Swatch | Role | Material treatment |
| --- | --- | --- |
| Charcoal #201D20 · warm metal #43383A | Mass and recession | Rough cast iron, broad directional wear, soft grime in recesses |
| Burgundy #702334 · burnt orange #B94D25 | Authority and machine bodies | Chipped enamel over dark metal, with bright edges only at contact points |
| Yellow #EAB43C · brass #BB8748 | Route marks and trim | Matte hazard paint, brushed edges on moving brass |
| Ivory #F5E9CD · ink #281E24 | Paper, lettering, faces, Forms, blueprints | Fibrous grain outside text, dense legible glyphs, deep matte eyes |
| Ember #EE5136 | Heat, commitment, Embers | Hot inner core, restricted emissive mask, brief local spill |
| Mint #9DDFC9 · sky #A4CAE4 | Souls and supernatural navigation | Soft rim through tinted translucent-looking edges, solid readable center |

Treat these colors as display targets and check them under the final tone mapping. Start at about 70% quiet structural tones, 20% department identity and 10% high-contrast signals. Every important signal also needs a shape, motion or icon. Never tint the whole screen for a single state.

Use intentional UV seams, bevel catches, weighted normals, base color and roughness variation, metal masks, occlusion and selective normal detail:
- **Bare metal** reflects the environment.
- **Paint and rubber** respond as dielectrics. Rubber has broad, soft highlights.
- **Stone** carries low-contrast veins.
- **Glass** has a strong rim and readable contents.
- **Soul skin** has a soft, waxy response.

Review everything in neutral light and in the destination room.

## Reading a big floor

- **Hierarchy at distance.** At 20 m the order of readability is souls, then hoppers, intakes and the Receivables window, then hatches and HELL IS FULL signs, then routes and lanes, and decoration last. Interactive things get the pale-lip, chevron and brass-plaque language. Decoration never uses it.
- **Wayfinding.** Painted floor lanes in yellow and ivory lead from hatches to processors to Receivables. Big stenciled bay letters (A–D) are visible from every entry. The freight lift is a landmark visible from most of the floor. Ceiling signs follow the flow.
- **Requisition blueprints.** Unbuilt sockets and lanes show as ivory chalk outlines on the floor, or dashed ghost geometry, with a clipped-corner price sign. Building them is a short, satisfying assembly: a crate drop, bolts, a thunk. Sealed bays wear BUDGET PENDING tape and dim lights that switch on when purchased.
- **The HELL IS FULL sign** is a hanging neon-tube box over each hatch. It is off, flickering when nearly full, then buzzing solid red-orange. It is the brand's loudest object, so nothing else on the floor competes with it.

## Characters and products

- **Locomotion.** Souls hop-waddle: anticipation squash, a stretched hop, an overshoot landing, hands trailing a fraction behind. Each archetype has its own rhythm: the Heavy plods, the Nervous darts, the Inflatable bobs. Crowds use the same timing language through shader animation, so the hero and crowd versions match.
- **Forms.** A pressed soul becomes a flat ivory document in its own silhouette, with its face printed in ink and still blinking. The routing slip becomes the header with punched stamps. Stacks wobble and flap when carried. Dossiers are bound in burgundy card with a brass clip.
- **The Receivables clerk** is a tired demon behind a brass service window. Only the upper body is seen: horn nubs, sleeve garters, a visor, a RECEIVED stamp. They are the face of D1's recurring office grievance. Animation reads as boredom, sudden effort and despair under throughput.
- **Embers** are small ember-colored paper flecks with a hot core that drift and swirl toward the player. Read them as warm sparks, not coins.

## Department compositions

| Floor | Landmark and framing | Light, atmosphere and narrative detail |
| --- | --- | --- |
| D1 | Crooked clock over the Payroll Press, framed by low pipes. The Receivables window across the floor | One tired warm pendant per bay, a cool chute rim, a peeling TEMPORARY plaque with decades of screw holes, BUDGET PENDING tape |
| D2 | Diagonal belts crossing in front of the furnace windows, with catwalks above | Broad amber backlight, narrow steam pockets, numbered rails, a lunch tin rattling on every cycle |
| D3 | A spiral mail drum and paired archways in a four-storey hall | Ink-blue depths, pale gate edges, lit address strips, undelivered sacks on unreachable ledges |
| D4 | Symmetrical clerk desks under a huge empty portrait frame | Burgundy carpet, brass uplights, cool pools of desk light, the frame reserved for management |
| D5 | Vault rings crossing a vertical sightline, with gravity-zone floor markings | Restrained violet shadow, white orientation ticks, suspended dust, an upside-down fire exit plan |
| D6 | A long marble aisle gradually taken over by machinery | High diffuse clouds, gold bounce light, crisp foreground silhouettes, a velvet rope moved one inch per acquisition |

Compose from the entry, normal work positions, the return path and close interaction. Shape the image with:
- a broad key light, soft environment fill and a directional rim
- grounding shadows and carefully limited emission
- open sightlines on Low

Add volume, reflections and distortion only when a comparison shows better readability. No pervasive bloom, neon wash, generic gradients or unmotivated flicker. The HELL IS FULL sign is the one deliberate neon.

## Motion, effects and sound

- **Souls** need idle breathing, blinking, gaze, fear, anger, confusion, panic, being grabbed, anticipation, being hit, dizzy stun, flight stretch, bouncing, landing, recovery, processing and a class action. Protect apparent volume during squash. Let the eyes lead a turn. On recovery, one overshoot, then a short look at the player. Deformation is visual only. Collision geometry stays stable.
- **Machines** cycle through ready, intake, work, release, blocked, jammed and recovery. A loaded motor labors before the jaws open. Gears, feeder and output interlock. A saturated lane looks heavy, never frozen. A jam smokes, rattles and shows a big hit-me valve.
- **Effects.** Small paper flecks for scoring, directional dust for contact, pressure rings for fields, numbered silhouettes for bundles and a single expanding seal for promotions. Long effects are reserved for rare events, and a tracked soul always outranks ambient particles. Reduced-effects mode replaces bursts with outlines and stamps.
- **Music.** A short original three-note descending timeclock motif. D1 plays it on dry wood and bell. D2 adds belt percussion, D3 staggered echoes, D4 polite office keys, D5 a displaced meter, and D6 a wide choir resolving into the same cheap bell. Layers crossfade with production, quiet bars stay quiet, and there are no short obvious loops.
- **Sound effects.** Impacts combine an attack, a material body and a comic tail. Each soul archetype has a pitch family. Machine cycles are spatial, with warm air and lava beds, portal movement, the PA, UI ticks, purchase chimes, milestone stings, ending and credits. The HELL IS FULL buzz and the clerk's stamp are signature sounds. Duck machinery for instructions, steal distant repetitive voices before important cues, limit simultaneous events and avoid repeating samples. Mix and stress-test on headphones and on speakers.

## Type and interface

The title is condensed, weighty sign lettering with a clipped corner and imperfect ink registration. Instructions use a readable, locally bundled sans with tabular digits for amounts. Verify redistribution rights before choosing a typeface. The current fonts are Anton and IBM Plex Mono under the SIL OFL. Draw one consistent custom icon family with solid mass, one internal cut and distinct outer contours. Keep wear off body text.

Menus behave like a payroll mechanism: a short lever action seats a sheet against two stops. Board connections read like tube junctions. Focus is a double bracket, ownership a punched hole and a lock a closed latch. Red seals are reserved for irreversible confirmations.

Body text starts near 18 px at 1080p and scales. Check small-text contrast against the busiest permitted background. Provide instant transitions, reduced movement, no-flash feedback, a stable reticle and opaque subtitle backing. Prefer diegetic displays (wall counters, plaques, signs) to HUD panels.

## Approval standard

- Inspect the hero set at arm's length, at normal aiming distance, across the floor at 20 m, in motion and at rest.
- Test grayscale, muted audio, HUD off, reduced effects, both renderer paths and Low and High detail.
- Ask whether the player can predict the next movement and find the joke.
- Replace obvious construction primitives, unreadable silhouettes, random surface noise, disconnected moving parts and default browser styling.
- Keep comparison frames and the reason for each revision with the asset record.
