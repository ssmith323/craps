# Slot Machine UX and Ideation

## Direction

The slot machine should feel like a physical classic 3-reel cabinet, not a generic casino form. Use the Redline identity consistently: dark surroundings, red rail/accent, green felt or a dark stage, high-contrast reel windows, and branded chips or coins.

## Recommended MVP

Use a single large cabinet with:

- Casino name and “Slots / Table 01” heading
- Top-right table switcher
- Three reel windows
- Center payline indicator
- Bet denomination and coin-count controls
- Visible paytable
- Spin control in the shared action bar or cabinet
- Balance in the shared action bar
- Recent spin history

See [slot-machine-concept.svg](./slot-machine-concept.svg).

## Cherry combination rule

Use cherries appearing **anywhere** on the active center payline:

- 1 cherry: 2x wager
- 2 cherries: 5x wager
- 3 cherries: 10x wager

Count the cherry symbols among the three reel positions regardless of reel position. Mixed non-cherry symbols do not prevent a 1-cherry or 2-cherry payout.

Examples:

- `[Cherry, Bar, Cherry]` — 2 cherries: 5x wager
- `[Cherry, Bell, 7]` — 1 cherry: 2x wager
- `[Cherry, Cherry, Cherry]` — 3 cherries: 10x wager

When a 3-symbol match also contains cherries, payout priority should be called out in the final paytable. For MVP planning, give a complete symbol match precedence unless a later rules decision says otherwise.

## Machine composition

```text
Header
  - brand
  - table name
  - table switcher

Cabinet
  - reel bay
  - center payline
  - result display
  - denomination control
  - coin-count control
  - spin lever/button

Side panel
  - paytable
  - recent spins

Shared action bar
  - balance
  - game controls
```

## Option ideas

### Option A: Classic upright cabinet

- Strong physical framing
- Three large reels
- Lever or button
- Best match to source 3-reel rules
- Recommended MVP

### Option B: Wide arcade display

- Reels presented in a flat panel
- Easier responsive layout
- Less tactile/casino-cabinet character
- Useful for compact screens

### Option C: Modern neon machine

- Animated reel effects and glow
- More flexible payline visualization
- Higher visual implementation cost
- Could obscure outcome clarity

## Interaction model

1. Choose denomination.
2. Choose 1–3 coins.
3. Confirm the total wager.
4. Spin.
5. Reels animate and stop independently or in sequence.
6. Outcome and payout are shown.
7. Result is added to history.
8. Player chooses another spin or changes bet.

Bet changes may be blocked while reels are spinning.

## Reel display

- Show at least the winning 3-symbol row clearly.
- Avoid relying on reel-edge clipping for results.
- Keep top/bottom symbol context visible if the machine design allows.
- Animation should not obscure the final selected stop.
- Provide a text/status fallback for screen readers.

## Paytable placement

The paytable should remain visible or easily accessible. MVP options:

- Side panel on desktop
- Expandable panel/drawer on mobile
- Modal opened from “Paytable”

The recommended MVP is a visible side panel on desktop and a paytable button/drawer on smaller screens.

## Payout communication

Use explicit language:

- “Wager”
- “Net payout”
- “Returned”
- “Win”
- “No win”

MVP has no max-coins jackpot: 3 coins simply increase the wager. State this directly in the paytable and controls rather than implying a separate jackpot.

## States

| State | Bet controls | Spin | Paytable |
|---|---|---|---|
| Ready | enabled | enabled if affordable | enabled |
| Spinning | disabled | disabled | enabled |
| Evaluating | disabled | disabled | enabled |
| Result | enabled | enabled if affordable | enabled |

## Visual studies

The concept should explore:

- reel frame material
- symbol art style
- lever vs. large button
- coin denomination controls
- 1/2/3 coin indicators
- classic vs. modern symbol set
- paytable density
- cabinet vs. full-screen stage

## Accessibility

- Label denomination and coin-count controls.
- Announce spin result and payout.
- Do not rely on color or motion alone.
- Respect reduced-motion preferences with shorter reel transitions or final-state reveal.
- Keep text contrast high over reel and cabinet artwork.

## Resolved MVP UX decisions

1. MVP uses one center payline.
2. Denominations are $1, $5, and $25.
3. 1–3 coins change the wager; 3 coins do not unlock a separate jackpot.
4. Wilds and multiplier symbols are deferred.
5. Exact three-symbol matches take precedence over the cherry-count fallback.
6. The lever may be presented as decorative initially, with a large accessible spin button controlling the same action.
7. Reels may stop sequentially as presentation, but the outcome is fixed before animation.
8. Recent-spin history shows the three symbols, wager, result, and net payout.
