# Slot Machine Implementation Specification

## Status

MVP planning complete. Option A (classic upright 3-reel cabinet) is the recommended and selected presentation.

## MVP rules

- 3 reels
- 1 center payline
- Denominations: $1, $5, $25
- Coin count: 1–3
- Total wager: denomination × coin count
- No separate 3-coins jackpot
- No wild or multiplier symbols
- Weighted reel stop selections
- Net payout amounts:
  - Three 7s: 50x
  - Three bars: 20x
  - Three bells: 10x
  - Three cherries: 10x
  - Two cherries: 5x
  - One cherry: 2x
- 0 or no listed win: loss
- Winning stake is returned in addition to net payout

## Cherry rule

Count cherry symbols anywhere on the center payline:

```text
1 cherry => 2x
2 cherries => 5x
3 cherries => 10x
```

Mixed non-cherry symbols do not prevent 1-cherry or 2-cherry payouts.

Evaluation precedence:

1. Listed exact three-symbol match
2. Cherry count
3. Loss

Three cherries is both a listed exact match and a 3-cherry result; both resolve to 10x.

## Suggested route structure

```text
src/app/slots/
  page.tsx
  component/
    SlotMachine.tsx
    Reel.tsx
    Paytable.tsx
    BetControls.tsx
  context/
    SlotContext.ts
    SlotProvider.tsx
  slots.ts
```

Naming should align with the existing application’s chosen route convention. Confirm whether the public route should be `/slot` or `/slots` before implementation.

## Data model

```text
type SymbolId = 'seven' | 'bar' | 'bell' | 'cherry' | 'blank'

type ReelStop = {
  stopIndex: number
  symbol: SymbolId
  weight: number
}

type SlotResult = {
  symbols: [SymbolId, SymbolId, SymbolId]
  wager: number
  netPayout: number
  returnedAmount: number
  rule: 'three-seven' | 'three-bar' | 'three-bell'
       | 'three-cherry' | 'two-cherry' | 'one-cherry'
       | 'loss'
}
```

Weighted reel stops should be modeled by reel-specific arrays rather than one global reel. Each reel may have different symbol frequencies.

Example:

```text
reels = [
  reelOneStops,
  reelTwoStops,
  reelThreeStops,
]
```

## Provider state

```text
denomination: 1 | 5 | 25
coinCount: 1 | 2 | 3
gameState: 'ready' | 'spinning' | 'evaluating' | 'result'
reels: [SymbolId, SymbolId, SymbolId]
history: SlotResult[]
lastResult: SlotResult | null
```

Only one accepted spin may settle at a time.

## Spin and settlement flow

1. Reject spin if unavailable because of state or insufficient balance.
2. Calculate `wager = denomination * coinCount`.
3. Deduct wager exactly once.
4. Select one stop from each weighted reel.
5. Fix the result before reel animation.
6. Animate presentation (sequential stops allowed).
7. Evaluate exact match, then cherries.
8. Calculate `returnedAmount = wager + wager * netPayout` for wins.
9. Add returned funds once.
10. Store history and transition to result.
11. Re-enable bet controls and spin when affordable.

## Payout engine

The evaluator should not read DOM or reel animation state. Input should be:

```text
evaluateSymbols(symbols: [SymbolId, SymbolId, SymbolId]): SlotResult
```

Tests should inject fixed reel-stop selections. Randomness should be isolated behind a function such as:

```text
selectStop(reel: ReelStop[], random: () => number): ReelStop
```

## UI requirements

### Cabinet

- Dark branded header
- Top-right table switcher
- Three reel windows
- Center payline
- Result/win text
- 1/2/3 coin indicators
- Denomination controls
- Large accessible spin control
- Optional decorative lever that calls the same spin action

### Side panel

- Visible paytable on desktop
- Accessible paytable drawer/modal on narrow screens
- Recent spin history

### Shared action bar

- Balance
- Spin and other game actions

## State behavior

| State | Bet controls | Spin | Reels |
|---|---|---|---|
| Ready | enabled | enabled if affordable | stable |
| Spinning | disabled | disabled | animating |
| Evaluating | disabled | disabled | fixed |
| Result | enabled | enabled if affordable | fixed |

## Integration

- Use `UserProvider` balance and shared casino chips/chip conventions.
- Add lobby card and `/slot` or `/slots` route.
- Add selected table to `TableSwitcher`.
- Consider switching during a spin: block or confirm before navigation.
- Lobby should use the shared `LobbyTableCard` registry.

## Test plan

### Unit/data tests

- Stop index maps to the correct symbol.
- Reel weights contain only valid symbols.
- Exact 7/bar/bell matches.
- 3, 2, 1 cherries regardless of position.
- Mixed cherry combinations.
- Losses.
- Evaluation precedence.
- Wager calculation.
- Insufficient balance.
- Settlement formula.
- Exactly one settlement.

### Playwright

- Lobby → slot route.
- Change denomination and coin count.
- Start insufficient-funds spin.
- Place and spin.
- Spinning controls are disabled.
- Deterministic winning and losing outcomes.
- History updates once.
- Table switcher navigation.
- Narrow-screen paytable access.
- Reduced-motion result.

## Remaining pre-implementation checks

1. Confirm public route name: `/slot` or `/slots`.
2. Confirm symbol art set and whether blank stops are visible.
3. Confirm reel-specific weights.
4. Confirm whether the cabinet lever is purely decorative or functional.
5. Confirm whether switching during a spin is blocked or requires confirmation.
