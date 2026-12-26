# Roulette UX and Ideation

## Direction

Roulette should feel like a premium table rather than a spreadsheet. The concept should preserve the Redline visual language: dark casino surroundings, red rail, green felt, restrained typography, high-contrast betting areas, and branded chips.

## Primary layout ideas

### Option A: Layout + wheel side-by-side

- Betting layout dominates the table.
- Wheel sits at the upper-right or to the side.
- Best for desktop and fast bet placement.
- Closest fit to the American casino table shown in many references.

### Option B: Wheel above layout

- Wheel is centered above the betting layout.
- Strong visual hierarchy and cinematic spin.
- Layout may become narrow on smaller screens.
- Good for a first implementation.

### Option C: Circular wheel plus condensed mobile layout

- Keep the wheel prominent.
- Reorder layout controls below it.
- Add a scrollable or tabbed layout on narrow screens.
- Recommended for future responsive polish.

## Recommended MVP

Use **Option B** for desktop and adapt it toward **Option C** on narrow screens:

1. Casino/roulette heading.
2. Top-right table switcher.
3. Animated or static wheel and last result.
4. Full betting layout.
5. Selected chip and balance/action bar.

See [roulette-table-concept.svg](./roulette-table-concept.svg).

## Interaction model

- Select a chip denomination, then select a betting target.
- Repeated placement on the same bet target merges or stacks? Decide before implementation.
- Show a chip preview on hover/focus where possible.
- Show each bet target's name and payout on focus/hover.
- Disable layout placement and Spin while a spin is resolving.
- Clear Bets should refund all placed stakes.
- Spin should require at least one bet.

## Chip placement

Chip stack visuals should indicate:

- current selected chip
- one or multiple bets on a target
- total target stake
- whether the target is covered by multiple bet records

Avoid only relying on color or count: expose bet name and amount through accessible text.

## States

| State | Layout | Spin | Result |
|---|---|---|---|
| Betting | enabled | enabled if bets exist | optional |
| Spinning | disabled | disabled | wheel/result pending |
| Settling | disabled | disabled | dolly/result summary |
| Result | enabled for next round | enabled if bets exist | visible until next round |

## Copy and labels

- "Place bets"
- "No more bets"
- "Spin"
- "Clear bets"
- "Winning number"
- "Bet"
- "Net payout"
- "Returned"

Use precise payout copy. Prefer “35:1 net payout” over just “35:1,” especially for users learning the game.

## Ideation questions

1. Is the wheel ornamental or functionally interactive?
2. Should repeat Bet remain for the next spin?
3. Should the result history show pocket color and number?
4. Should users see probability/payout help in the layout?
5. Is the MVP European or single-zero with American styling?
6. How should chip stacks appear on dense edge targets?
7. Should a previous result remain visible after settlement or only for a short time?

## Future UX extensions

- Racetrack/neighbor betting
- Favorites and repeat bet
- Statistics/history panel
- Table limits and variant selector
- Sound and reduced-motion option
- Keyboard bet placement
- Mobile-focused condensed layout
