# Economy • Pay, power and promotion

**Revision 2 · 13 December 2026 · Design hypotheses · brief §§5, 7, 11–15.** The D1 numbers below are a coherent starting sheet for the 2E–2F implementation and the headless shift simulation. Nothing here has been verified by simulation or human play. Earlier Phase 2 test values are recorded under *History*.

## Accounts

| Account | Earned by | Spent on | Protection |
| --- | --- | --- | --- |
| Hell Credits (CR) | Filing Forms and Dossiers at Accounts Receivable, bounties and group dividends | Benefits, requisitions, machine ranks, Board A and B nodes | Hand delivery to a press and the window always works for free |
| Hell Energy (HE) | Embers from multi-stamp slips, the Record Furnace and reactor work | Board C nodes (specializations), tool abilities, reactor pulses | Ordinary routes always regenerate it. Costly modes fall back to standard routing |
| Corporate Influence (CI) | One-off contract awards and milestones, from D4 | Permanent corporate benefits on the Board | Standard contracts guarantee enough for every finite cost. It is never spent on repeatable ranks |

- Track lifetime gross separately from spendable funds. Quotas use gross receipts or filed counts, so spending can never move a promotion farther away.
- **No offline earnings** in 0.0.1 (Phase 1 decision, open question in [design](GAME_DESIGN.md)). Offline *play* runs the full economy. Pause, hidden tabs and closed sessions generate nothing.
- Inactive departments produce at their computed automated throughput **only while the game runs**. See [technical design](TECHNICAL_DESIGN.md).

## Value model

All finite values are integers. Multipliers are integer basis points (10,000 = ×1.0), and each product is rounded down once, when it is created.

```
form value      = floor(archetype base × slip bp × department bp × global bp / 10,000³)
slip multiplier = min(cap, 10,000 + 2,500 × qualifying stamps)       cap starts at 30,000 (×3)
form energy     = max(0, qualifying stamps − 1)                      released as Embers at the press
dossier value   = floor(Σ form values × 12,000 / 10,000)             one Dossier = five Forms for quotas
filing payout   = item value (+ Commission 50% if the player files by hand, node F1A)
```

- **Perfect** counts as a qualifying stamp, as in Phase 2. A plain direct hit with S1 pays 10 CR. A four-stamp Perfect slip pays floor(10 × 2.25) = 22 CR.
- Keep rarity, machine bonuses and permanent modifiers separate and visible on the receipt. Never feed an already boosted payout back into its own multiplier.
- A Split soul divides its value exactly, and the last child takes any remainder. Bundling and compressing preserve IDs, and a batch pays for its contents once.
- Consumption, totals, counters and any achievement earned are committed together. Replayed events, previously settled items and duplicate imports cannot pay twice. A lost soul returns with its original ID, never as a refund plus a new payout.
- Limit repeated contacts by stamp family, station identity and route. An echo unlock allows one extra pass, the combo capstone one extra stamp. Pulses share one propagation budget per originating event.

## Throughput model

Department income is roughly `min(arrivals, processing, transport, capacity headroom) × average item value`. Each term maps to things the player can see and buy.

| Term | Starts in D1 at | Raised by |
| --- | --- | --- |
| Arrivals | H1 drops one soul every 5 s (12 per min) | More hatches through bays, Admissions ranks, Souls nodes |
| Capacity | 10 loose souls in Bay A | Bays, S1C |
| Processing | One press, 1.2 s cycle, 2-soul hopper queue | Press speed, second press, later machines |
| Transport | The player: about 10 s per soul with hand-carried Forms, about 4–5 s with chutes | Grip, chutes, funnel, arm, belts, Mailer, clerks |

**Intent.** Early arrivals slightly outpace a new player, so HELL IS FULL first lights around minute 2–3. Each purchase relieves one bottleneck and exposes the next. This is the factory-building puzzle in an incremental's clothes.

## D1 starting price sheet

These are hypotheses for the simulation and need tuning. Prices are fixed content data and are never adjusted to punish a player's success.

**Procurement (benefits):** personal ranks. Every rank visibly changes something, for example the hammer head growing or flaming sneakers.

| ID | Benefit | Effect per rank | D1 ranks | First price | Growth |
| --- | --- | --- | ---: | ---: | ---: |
| B1 | Grip | +1 Form carried. Base 3, rank 5 = 8 | 5 | 50 | ×1.6 |
| B2 | Hammer Weight | +10% launch power, +0.3 s stun | 5 | 75 | ×1.7 |
| B3 | Sneakers | +5% walk and sprint speed | 3 | 120 | ×1.8 |
| B4 | Lanyard | +1 m Ember and Form pickup radius | 3 | 150 | ×1.8 |

**Requisitions:** on site.

| ID | Requisition | Price | Purpose |
| --- | --- | ---: | --- |
| D1-R1 | Pneumatic chute, press → Receivables | 150 | First automation: Forms file themselves |
| D1-R2 | Bay B "Belt Alley": hatch H2 (S2, every 7 s), +10 capacity | 250 | First expansion |
| D1-R3 | Bounce Plate on the Bay A wall | 200 | Bank and Spring stamps |
| D1-R4 | Intake Funnel at H1, chuted to the press | 350 | Knock souls in. No carrying |
| D1-R5 | Punch-Clock Arm at the funnel (opens the Development Board) | 500 | The basic chain runs itself |
| D1-R6 | Bay C "Records Pit": H3, +15 capacity, Golden vent, press socket | 1,200 | Scale and rare events |
| D1-R7 | Second Payroll Press in Bay C, with chute | 900 | Parallel processing |
| D1-R8 | Bay D "Overflow Hall": H4, +20 capacity | 2,000 | Scale |
| D1-R9 | Funnel and arm for H2 | 600 / 800 | Automate the second lane |

**Machine ranks:** at the plaques.

| Line | Effect per rank | Ranks | First price | Growth |
| --- | --- | ---: | ---: | ---: |
| Admissions (per hatch) | −12% arrival interval | 5 | 100 | ×1.5 |
| Press speed | −10% cycle | 5 | 150 | ×1.6 |
| Arm tempo | −10% of the 3 s interval | 5 | 250 | ×1.6 |
| Receivables window | Adds a clerk lane | 2 | 400 | ×2 |

**Contract D1:** file 150 Forms, earn 3,000 gross CR and land one Long Shot from ≥ 10 m. The award is promotion to Junior Damnation Associate, the T2 Pneumatic Mailer and the freight lift.

**Expected D1 shape**, to verify. Manual income is about 90–100 CR/min before the chute and about 130 after it. Bay B brings about 160, the funnel about 220 and full automation 300–500. That puts the first benefit at about 1:00, the chute at about 3:00, Bay B about 5:00, the funnel about 6:40, the arm about 9:00 and the contract at 13–15 min. 150 Forms come at about 11 min.

## Pacing across departments

| Band | New decision | Price basis to simulate | Danger |
| --- | --- | --- | --- |
| D1 · 0–15 min | Hunt, carry, then automate the first chain | 30–120 s of current income | Hauling gets tedious before the chute |
| D2 · 15–40 | Belt routes for heavy and light souls, Furnace versus filing | 1–3 min | Automation crowds out skill |
| D3 · 40–80 | Vertical routing, portals, sorting | 2–4 min | Portal loops dominate |
| D4 · 80–130 | Staff the lines or chase dividends | 2–5 min | Too many simultaneous prompts |
| D5 · 130–190 | Store energy or pulse it | 3–6 min | Exponential feedback |
| D6 · 190–300 | Coordinate departments or specialize | 3–8 min | Waiting for the final quota |

**Method.** Derive a fixed reference income for each tier from simulated ordinary play. Price each requisition from that income and its target interval. Use geometric ranks (×1.5–×1.8) and check them against the throughput gain each rank buys.

**Payback.** Payback is price ÷ the increase in net income rate. Compare it with the remaining useful time and the alternatives. Value control upgrades by deliveries gained, misses salvaged and routes opened.

**Targets.** Skilled active play should be 25–60% ahead of a competent idle line at equal investment. Design around 3–4 hours typical, within the 2–5 hour goal. Always keep a side purchase, an objective or an optional challenge reachable between major purchases.

## Large values and endless

- Keep finite costs and balances as exact integers. Endless uses a bounded-precision decimal with a wide exponent, stored as a canonical string with a format version. Never convert a whole balance to a native float for display or purchase checks.
- Define rounding, scale transitions and minimum meaningful debits. At huge magnitudes, verify that an affordable purchase really debits its cost, or keep the residual in a separate exact accumulator. Reject malformed, non-finite, negative, oversized or inconsistent input. Test just below, at and just above every boundary.
- Format with grouping early, short suffixes later, and scientific notation once suffixes become ambiguous. Provide an expanded ledger view. Buying several ranks at once must spend and own exactly the same as buying them one by one.
- Endless alternates throughput contracts, constrained route challenges and high-combo scorecards. Each target rises from the previous *completed* tier, and the player may decline, retry or change modifiers. Output scales mathematically while the visible and simulated population stays bounded. Records are kept per challenge ruleset.
- Repeatable ranks use geometric costs. Physical speed, cooldowns and density are bounded, and further growth converts to batch value. Subsidiary prestige is opt-in, comes only after the ending and is never needed to finish the finite tree.

## Simulation plan

The headless **shift simulator** runs the real `sim/` code: the same content tables, settlement rules and fixed step, on an accelerated clock with no rendering. Bot profiles drive the player. Start with 100 reproducible seeds per profile per revision. Phase 2 already does this for ten minutes in `tests/shift.test.mjs`.

| Profile | Behavior | Failure signal |
| --- | --- | --- |
| Newcomer | Misses often, hand-carries, buys the nearest affordable item | Early stall, HELL IS FULL with no affordable relief |
| Precision | Trick shots, Power and Combo first | Skill earns no meaningful advantage |
| Operator | Automation and Profit first, rarely intervenes | Missing Energy, or the whole game bypassed while idle |
| Experimenter | Rotates branches, tries unusual combinations | Cross-link traps or runaway dividends |
| Completionist | Buys every node and seeks secrets before and after the ending | Any unreachable finite reward |
| Stress | Echoes, splits, batch restores, huge rank purchases | Duplicated value, broken numbers, unbounded work |

Record the seed, content revision, the times of first receipt, first benefit, first automation, each contract and the ending, the median and 10th/90th percentiles, the longest gap between meaningful choices, failed purchases, the active share and the dominant bottleneck. Replay outliers from their input sequence. Change one family of parameters at a time and rerun the cohort. Report human sessions separately in [QA](QA_REPORT.md). Simulation cannot verify enjoyment.

## History: Phase 2 chamber values

The fixed chamber paid 10 CR per receipt with the same stamp formula. An assisted bank paid 15 CR and a powered bank 17. It sold five test purchases: A1A return plate 60, A1B clock feeder 160, S1A twin intake 120, C1A clean bank seal 190 and P1A charge ratchet 240. The test contract was one manual bank plus 1,200 gross CR. A scripted ten-minute run bought the plate at 36.67 s and the feeder at 96.67 s, and finished with 1,595 gross CR. These values are superseded by the sheet above. Their mechanics map to revision 2 as described in [design §20](GAME_DESIGN.md).
