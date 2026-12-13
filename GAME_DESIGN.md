# HELL IS FULL • Game design

**Proposed design · §§2–16, 23–25.** First-person, single-player, desktop mouse and keyboard. Every action should be fun before its payout. The central question is whether to take the open shot now or risk one more stamp on the way to processing.

**Phase 2 implementation.** One local shift starts at a live title and ends at a quota gate with repeat play in the chamber. The first-person test uses a single tool, two soul variants, three machine functions, five early upgrades and a text welcome. Its targeting aid, assisted bank, return arc, feeder and controls are described in [README](README.md). Current values and differences from the proposed timing are recorded in [economy](ECONOMY_DESIGN.md) and [QA](QA_REPORT.md). The full onboarding sequence, spoken PA, secrets, other rooms and release features below remain planned.

## The routing slip

Each arriving soul wears a paper slip with a torn corner. Different physical events punch different shapes into it. A processor stamps the completed slip, pays once and spits a receipt into a transparent tube. At first that tube feeds a desk calculator. By the end it snakes overhead through six departments and stops at Heaven's reception desk. The same readable cause and effect connects the entire game.

The player can take a short, safe route, hand-build a trick shot, or tune a line and intervene when an opportunity appears. A bad shot costs time and loses optional stamps. A missed soul always comes back. No death, lives, mandatory waiting, paid shortcuts or realistic injury.

### First ten minutes

| Elapsed target | What the player sees and does | Recovery or discovery |
| --- | --- | --- |
| 0–15 s | New Game releases a battered timecard into a punch clock. The player already holds T1. A chute coughs S1 onto a slight slope opposite a lit press. The PA says “Welcome aboard. Your probation began yesterday.” | A single input glyph follows the target. Audio and captions start from the user's gesture. No modal lesson. |
| 15–60 s | Tap to send S1 into M1. The jaws flatten the slip, the soul bursts into embers and the mechanical counter clicks up. A chalk stripe reveals a bank off the left wall. | On repeated misses the floor gutter returns the same soul and a short arc hint appears. Offer a grab prompt only when near. |
| 30–90 s | After several straight shots or fewer bank shots the first purchase is affordable. A desk lamp lights. Buy the hinged return plate and see a wall panel swing into the lane. | The first quote shows the actual cost and effect. The early route is always viable without a purchase. |
| 90 s–5 min | Angle the plate to bounce over the desk into the press. Buy the timed feeder. Discover a second soul can hit the first in flight. A second intake opens and the music gains a stamping rhythm. | A short receipt expands on demand to explain stamps. Teach charge, release and throw in context. |
| 5–10 min | Set up the first repeatable route, steal a soul from the feeder and improve its payout. The department contract accepts a banked delivery and a throughput quota. A freight gate opens onto D2. | Missed tricks can be retried immediately. A wide assisted lane supports the same objective. |

These windows are targets. Efficient play may skip hints and finish sooner. Persist tutorial completion by demonstrated action. Allow replay of short instructions from pause.

## Controls and feel

WASD moves, mouse looks, Shift sprints, Space hops low obstacles. Left click taps or holds to charge and releases on a clear pose. Right click uses the tool's alternate action. E operates a station or grabs a nearby soul. While holding one, left throws and E sets it down. Wheel cycles unlocked tools, number keys select directly, Tab opens the tree and Escape pauses. Show the current binding. Prevent a menu click from becoming a world action.

Contact should read in order: tool winds up, the face braces, the body squashes along the contact normal, a dry transient lands, then a rubbery tail follows the launch. Start testing a 30–50 ms local pose hold on exceptional impacts. Keep aiming responsive and simulation time consistent. Apply slight lift assistance only toward visible openings. Offer an optional short trajectory preview. Hits follow the indicated direction even near a wall.

### Stamps and adjudication

- **Route** includes clean bank, first belt exit, launch cradle, paired portal, accelerator and gravity turn. **Technique** includes airtime, timed center strike, overhead catch, high-speed entry and perfect alignment. **Incident** includes soul collision, controlled burst and overload. Stamp shapes and audio pitches distinguish the three families.
- A slip follows a soul through every handoff. Score deliberate, distinct transitions. A resting contact, repeated portal pair, vibration, or overlap with the same machine earns nothing extra. Count a collision pair once per route. Splits inherit a shared value allowance. A deliberate loop upgrade grants one extra qualifying pass.
- A slow grounded rest outside transport closes the current chain after a short grace period. A valid moving belt preserves it. A return gutter clears stamps, retains identity and never pays. A terminal consumes the slip once. See [economy](ECONOMY_DESIGN.md) for the calculation.
- Example play: send S2 into the plate, through a gate, off a second soul and into the center of the furnace. Four distinct punch shapes light in sequence. The receipt reads “ROUTED THROUGH FOUR DEPARTMENTS. ONE WAS REQUIRED.” The next receipt can collapse to just the amount.
- Automation earns ordinary routes. A well-timed intervention opens a short bonus opportunity in a neighboring line. Keep basic processing available while it expires. Reward deliberate play without requiring continuous clicking.

## Department contracts

Each room has a clear intake, destination, side route, recovery gutter, upgrade console, sightline from the entry and an exit with a visible contract. Use authored sockets with preview arrows, reversible orientation and free repositioning while paused. Keep walking lanes clear. A central freight lift connects visited departments. Earlier lines keep running while the player is active elsewhere.

| Department and career band | Composition and main problem | Proof of promotion and optional secret |
| --- | --- | --- |
| D1 Employee Processing · Unpaid Intern · 0–10 min | Narrow boiler room, dented clock, center press. Learn direct and banked shots. | File one banked slip and meet the first lifetime quota. Bank through the broken clock for a secret punch. |
| D2 Industrial Damnation · Junior Damnation Associate · 10–35 | Two-height foundry with a crossing belt bridge and return rail. Route heavy loads around light traffic. | Deliver both weight classes through a connected line and meet the quota. Catch a return above the catwalk. |
| D3 Supernatural Logistics · Processing Specialist · 35–75 | Vertical mail hall around a suspended sorting drum. Align portals to deliver upward and intercept a misroute. | Complete a marked portal delivery and a sorted batch. Find the unlisted mail slot behind the drum. |
| D4 Corporate Hell · Department Manager · 75–120 | Brass office mezzanine overlooks three work cells. Assign demon clerks, redirect overflow and join two lines. | Staff a line and personally rescue a diverted batch. Stamp the director's empty chair. |
| D5 Reality Processing Division · Chief Executive of Eternal Suffering · 120–180 | Rotating vault with a stable walkway and a ceiling intake. Store energy, invert a lane and release the group. | Complete an inverted delivery and relay an overload. Reach the ceiling timeclock with a soul. |
| D6 Heavenly Acquisition · Hostile Heavenly Takeover · 180–300 | Marble registry over clouds. A small burgundy desk advances across an impossibly grand hall with each acquisition. | File the three merger documents and sign the takeover. Send an unsigned form through the choir loft for a secret. |

Gates use cumulative output and repeatable skill demonstrations. Supply the required device, common test soul and generous alignment option with the contract. A failed attempt returns its materials. No secret, optional purchase, rare spawn or timed performance is mandatory.

## Soul roster

| ID · debut | Character cue | Mechanical distinction and counterplay |
| --- | --- | --- |
| S1 · D1 | Ordinary, folded corner and hesitant wave | Predictable arc. Best reference for aiming and timing. |
| S2 · D1 | Inflatable, knotted tail and puffed cheeks | Gains height on the first bank. Catch before a second uncontrolled bounce. |
| S3 · D2 | Heavy, broad feet and sleepy lids | Resists casual launches. Belts and charged contacts move it reliably for extra value. |
| S4 · D2 | Complaints Officer, pointed fringe and tiny clipboard | Stops at a staffed or signed junction to object. Redirect it to stamp a nearby group. |
| S5 · D3 | Sticky, draping cuffs | Temporarily adheres to the next moving surface. Peel off above a receiver. |
| S6 · D3 | Nervous, darting pupils and bent antennae | Telegraphs a sideways hop before release. Funnel it or use the hop for a bank. |
| S7 · D4 | Executive, tie and fixed smile | Carries a group dividend through staffed lanes. Cash out with a mixed batch. |
| S8 · D4 | Split, paired crests | Separates at a divider. Deliver halves to different exits for a reunion bonus. |
| S9 · D5 | Explosive, expanding star-shaped cheeks | A threshold impact emits a cartoon pressure wave that can wake adjacent stations once. |
| S10 · D5 | Corrupted, offset outline and reversed curl | Signals which field it will invert before entry. Change routing for a ceiling shortcut. |
| S11 · D6 | Angelic, lopsided halo and trailing sleeves | Floats toward high apertures. Downward fields carry it into the registry. |
| S12 · D2 onward | Golden, foil seal and bright chime | Rare optional priority parcel. A clean delivery conserves its premium. A miss still pays base value. |

## Tool rack

Every tool has a visible model change when specialized. Preserve a reason to return to early tools.

| ID · debut | Tool | Primary / alternate and lasting use |
| --- | --- | --- |
| T1 · D1 | Employee-Issued Hammer | Tap or charge a precise launch / line up a bank. Best for narrow stamps. |
| T2 · D2 | Shift Mallet | Sweep a row / plant a temporary deflector. Move heavy queues together. |
| T3 · D2 | Pneumatic Mailer | Collect a loose group / feed it back in sequence. Space arrivals at busy junctions. |
| T4 · D3 | Portal Projector | Place an entry / place or rotate the exit on marked frames. Preserve incoming speed. |
| T5 · D3 | Dispatch Reel | Tether and guide a selected soul / release momentum around a corner. Extract priority parcels. |
| T6 · D4 | Restructuring Stamp | Mark a batch / call a clerk to reroute it. Coordinate two independent cells. |
| T7 · D5 | Gravity Ledger | Float a local cluster / reverse a marked field. Align groups with ceiling stations. |
| T8 · D6 | Reality Binder | Fold a group into one numbered parcel / unfold it across open receivers. Preserve the underlying slips. |

## Machinery

| Debut | Working assemblies and handoffs |
| --- | --- |
| D1 | **M1 Payroll Press** clamps and settles. **M2 Return Plate** pivots to bank. **M3 Clock Feeder** meters incoming souls to the plate. |
| D2 | **M4 Conveyor** transports and spaces. **M5 Launch Cradle** arcs heavy loads over crossings. **M6 Furnace** settles a hot batch with a visibly cycling door. |
| D3 | **M7 Portal Pair** links orientations. **M8 Funnel** gathers drifting arrivals. **M9 Sorter** moves gates by weight, tag or route. |
| D4 | **M10 Clerk Desk** assigns an animated demon to return overflow. **M11 Dividend Drum** stamps mixed groups. **M12 Compressor** bundles and unbundles existing slips. |
| D5 | **M13 Reactor** stores excess energy and releases a bounded pulse. **M14 Inversion Ring** turns one lane upside down. **M15 Distortion Engine** echoes a route once under a paid modifier. |
| D6 | **M16 Acquisition Seal** aligns three windows, embosses a merger document and becomes an endless batch terminal after sign-off. |

A machine displays intake direction, occupancy, current action and blocked state through shape, motion and sound. Backpressure diverts to a visible queue. If every outlet is blocked, stop feeding and offer free reset. Owned parts and paid progress survive layout changes.

## Finale and postgame

1. **Assets.** Feed M16 one consolidated batch from the lower departments. Watch the brass nameplate on the first gate turn red.
2. **Liabilities.** Guide a floating applicant through the inverted register. A cloud conveyor lowers the boardroom onto the factory floor.
3. **Signatures.** Relay a stamped parcel through three marked stations. Recover locally after each miss. Keep signed pages across saves.
4. Use the original hammer on the enormous “APPROVED” seal. Save completion once before the cutaway. The receipt tube runs backward through all six departments, delivering the player's first payslip. Heaven's choir sings the timeclock motif. The envelope contains a deduction for the envelope.

Show total souls, lifetime revenue, best combo, peak rate, finite upgrades, safety violations, shareholder satisfaction and insulting compensation. Label satirical figures. Offer skip, replay, credits and Continue. A crash during the sequence must resume from the completed record without paying twice.

Endless keeps the factory. Raise optional production targets, buy repeatable improvements, change machine modifiers, encounter stronger soul traits and pursue local rate, score and combo records. Optional prestige starts a separate subsidiary with inherited permanent benefits and a fresh line. Explicitly preview the changes, confirm and back up first. The original factory remains selectable. Finish any unowned finite nodes after the credits.

## Interface and writing

- Title screen looks through a timeclock window into the live chamber. Include New Game, Continue, save slots, settings and credits. Explain unavailable actions. Confirm destructive replacements and preserve a backup.
- Keep the reticle, tool charge, last payout, current objective and slim slip at the edges of the action. Expand the ledger for lifetime statistics, achievements, milestones and contract progress. Offer the rack, facility diagram, purchase inspector and tree from pause and world consoles.
- Place the six tree branches on a mechanical routing board. Show costs, prerequisite paths, before/after effects and the next affordable choice. Support smooth pan and zoom, keyboard traversal, search, fit, focus return and an accessible list view. Paused navigation never spends on a stray click.
- Target 24 achievements, four per department covering a first, a trick, a production challenge and the secret. Record only fulfilled events. Examples include “Return to Sender”, “Middle Mismanagement” and “Acquired Taste”. The ending unlocks the D6 story achievement.
- Comedy comes from timing. Let a machine finish a spectacular failure before the PA calls it a successful drill. Give each room a recurring office grievance. Suppress duplicate chatter, caption important lines and keep objective wording literal.
