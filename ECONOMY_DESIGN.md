# Economy • Pay, power and promotion

**Design hypotheses · §§5, 7, 11–15.** Phase 2 uses the following test values. Later progression and human pacing remain unverified.

## Phase 2 playable values

The chamber implements a base 10 CR receipt with the multiplier and Energy formula below. Perfect timing earns the manual quarter-step. A normal assisted bank adds Bank and Air time for 15 CR. A powered bank also adds Spring for 17 CR. Charged launches can trade airtime for Overdrive. A clean-bank purchase adds Clean and Seal to qualifying manual routes. Energy accumulates for display and has no Phase 2 spending sink.

After the 60 CR return plate, the board offers the 160 CR six-second clock feeder, 120 CR twin intake, 190 CR clean bank seal and 240 CR charge ratchet. The manual bank plus 1,200 gross CR contract is a test quota. The gate opens within the same chamber. Spending cannot undo that result. See the [timed test](QA_REPORT.md) for early evidence. No automatic payout is generated outside active play.

## Accounts

| Account | Earned by | Spent on | Protection |
| --- | --- | --- | --- |
| Hell Credits | Terminal processing, bounties, group settlement | Equipment, line capacity, most upgrades | Keep a zero-cost intake and press available forever. |
| Hell Energy | Varied routes, efficient batches and reactor work | Specializations and optional field effects | Free common routes always regenerate it. Expensive modes fall back to standard routing. |
| Corporate Influence | One-off contract awards | Permanent corporate benefits | Guarantee enough through standard contracts for every finite cost. Never spend the same point on repeatables. |

Track lifetime gross separately from spendable funds. Quotas use gross receipts or cumulative deliveries. Buying an upgrade cannot move a promotion farther away. No offline earnings while the game is closed by default. Offline **play** runs the full economy. Pause, hidden tabs and machine sleep generate no catch-up windfall.

### Settlement model

1. Give each arrival an origin ID and a fixed base value. Splitting distributes that value exactly, with the last child taking any remainder. Recombining and compressing preserve IDs. A batch pays for its contents once.
2. Start a normal payout at **10 Credits**. For initial tests each qualifying stamp adds 0.25 to the base multiplier, a qualifying manual finish adds 0.25 and the early multiplier caps at 3. A plain direct hit earns 10. A four-stamp manual finish earns 22 after rounding down 22.5. Round only once on settlement. A special finish needs timing beyond simple contact.
3. Start Energy at one unit for two distinct stamps plus one per additional stamp. Keep rarity, machine efficiency and permanent modifiers separate and visible in the receipt. Test boosts independently. Never feed an already boosted payout into its own multiplier.
4. Commit consumption, totals, counters and the earned achievement together. Replayed events, previously settled children and duplicate imports cannot create a second payout. A lost soul can be returned with its original ID, never replaced with both a refund and a new settlement.
5. Limit repeated contacts by event family, station identity and route. An echo unlock permits one extra pass, the combo capstone one extra stamp. Pulses use one shared propagation budget per originating event. Returning through a loop cannot replenish the budget.

### Pacing model

Start A1A at **60 Credits**. Six basic receipts at one success per 8–12 seconds imply 48–72 seconds of play before purchase, excluding orientation. Measure the actual first action and assistance rates. The next target is A1B plus S1A or a manual equivalent by minute five. Let the player see the change happen in the room.

| Band | Target new decision | Initial price basis to simulate | Danger to watch |
| --- | --- | --- | --- |
| D1 · 0–10 min | Aim, bank, add intake | 30–90 seconds of reference earnings | Missing repeatedly before first payout |
| D2 · 10–35 | Crowd control or belt route | 1–3 minutes | Automation crowds out skill |
| D3 · 35–75 | Shortcut or sorting | 2–4 minutes | Portal loops dominate |
| D4 · 75–120 | Staff lines or pursue dividends | 2–5 minutes | Too many simultaneous prompts |
| D5 · 120–180 | Store energy or pulse it | 3–6 minutes | Exponential feedback |
| D6 · 180–300 | Coordinate departments or specialize | 3–8 minutes | Waiting for the final quota |

Derive a fixed reference income for each tier from measured or simulated ordinary play. Price the first option from that income and its target interval, then test geometric price spacing by rank relative to expected throughput gains. Set each contract quota from cumulative ordinary production over its band. Publish fixed prices in content data. Never adjust prices to punish a particular player's success. Keep a side purchase, skill objective or optional challenge accessible between major purchases.

A payout upgrade's payback time is its price divided by the increase in net earning rate. Compare this with remaining useful time and alternate paths. Value control upgrades separately by successful deliveries, salvaged misses and new routes. Aim initially for skilled active routing to add 25–60% over a competent unattended line at equal investment. Adjust after play. Design around about 3–4 hours typical, with 2–5 hours as the broader goal. Exceptional players may finish sooner.

## Large values and endless

- Keep finite costs and balances in exact whole units where practical. Evaluate a bounded-precision decimal with a wide exponent for endless values. Store canonical decimal strings with an explicit format version. No conversion of the whole balance to a native floating-point value for display or purchase checks.
- Define rounding, scale transitions and minimum meaningful debits. At huge magnitudes verify that an affordable purchase actually debits its cost or retains the residual in a separate exact accumulator. Reject malformed, non-finite, negative, oversized or inconsistent input. Test values just below, equal to and above each boundary.
- Use grouped values early, short suffixes later and scientific notation when suffixes become ambiguous. Provide an expanded ledger view. Buying several ranks must produce the same spend and ownership as buying each separately.
- Endless cycles alternate throughput contracts, constrained route challenges and high-combo scorecards. Raise a target from the prior **completed** tier. Let the player decline, retry or change the modifier. Scale output mathematically, keeping the visible and simulated population bounded. Preserve records by challenge ruleset.
- Repeatable ranks for yield, queue efficiency and field recovery use geometric costs. Bound physical speed, cooldowns and density. Convert further growth to batch value. Subsidiary prestige is opt-in and never required to finish the finite tree.

## Phase 6 experiment plan

Use the same content tables and settlement rules as play. Accelerate a logical clock independently of rendering. Sample success rates and route times from recorded gameplay when available. Start with 100 reproducible seeds per profile per revision.

| Profile | Decision behavior | Failure signal |
| --- | --- | --- |
| Newcomer | Frequent misses, reads prompts, buys nearest affordable | Early stall or no recovery path |
| Precision | Prioritizes Power and Combo, aims manually | Skill offers no advantage |
| Operator | Prioritizes Automation and Profit, intervenes rarely | Runs out of required Energy or bypasses the whole game |
| Experimenter | Rotates branches, tries unusual combinations | Cross-link traps or runaway dividends |
| Completionist | Buys every node, seeks secrets before or after ending | Any unreachable finite reward |
| Stress | Repeats echoes, splits, batch restores and huge rank purchases | Duplicated value, broken numbers or unbounded work |

Record seed, content revision, time to first receipt, first purchase, transformation, each gate and ending, median and 10th/90th percentiles, longest gap between meaningful choices, failed purchases, active share and bottleneck. Investigate outliers by replaying the input sequence. Change one family of parameters at a time, then rerun the full cohort. Compare with unassisted human sessions separately in [QA](QA_REPORT.md). Simulated progress cannot verify enjoyment.
