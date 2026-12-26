# Roulette Game Plan

## Objective

Create a focused single-player European roulette table that follows the shared casino shell and is correct enough to support planning, QA, and future expansion.

The MVP should prioritize:

- deterministic bet/payout logic
- clear betting states
- one reliable spin loop
- accessible table controls
- table switching

## Scope for MVP

### Include

- European 0–36 wheel metadata
- Visual betting layout
- Straight, split, street, corner, and six-line bets
- Red/black
- Odd/even
- Low/high
- Dozen
- Column
- Spin state and result reveal
- Balance and chip tray
- Winning-bet settlement
- Spin history
- Clear bets
- Table switcher integration

### Defer

- La partage/en prison
- American/double-zero and triple-zero variants
- Neighbor/racetrack bets
- Call bets
- Multiplayer/croupier procedure
- Configurable table limits
- Repeat bet and favorite bets
- Animated physics wheel

## Architecture

```mermaid
flowchart LR
    Lobby[Game lobby] --> Route[Roulette route]
    Route --> Provider[RouletteProvider]
    Provider --> Context[RouletteContext]
    Context --> Table[Table]
    Table --> Layout[Betting layout]
    Table --> Wheel[Wheel/result]
    Table --> ActionBar[Shared action bar]
    Layout --> Bets[Bet state]
    Bets --> Spin[Spin service]
    Spin --> Settlement[Payout settlement]
    Settlement --> User[User balance]
    Settlement --> History[Spin history]
```

## Proposed state model

```text
type RouletteGameState =
  | 'betting'
  | 'spinning'
  | 'settling'
  | 'result'
```

Suggested provider state:

- `bets`: map or array of `{ id, type, pockets, amount }`
- `balance`/shared user money
- `winningPocket: number | null`
- `gameState`
- `history`
- `selectedChip`

Use explicit bet records rather than deriving bet groups only from DOM layout. Every bet should retain its type and covered pockets so settlement is independent of visual placement.

## Core flow

```mermaid
sequenceDiagram
    actor Player
    participant Layout
    participant Provider
    participant Wheel
    participant Balance

    Player->>Layout: Select chip
    Player->>Layout: Choose betting area
    Layout->>Provider: Add/merge bet
    Provider->>Balance: Deduct stake
    Player->>Provider: Spin
    Provider->>Wheel: Request random pocket
    Wheel-->>Provider: Winning pocket
    Provider->>Provider: Match bets to pocket
    Provider->>Balance: Return stake and net winnings
    Provider->>Provider: Store result/history
```

## Bet geometry

The layout should support hit targets and chip placement for:

1. each number
2. shared edges for split bets
3. street outer edges
4. corner intersections
5. six-line outer intersections
6. outside groups

Click targets at intersections are easier to test and less ambiguous than only hover-driven placement.

## Payout and settlement rules

- Bets should be deducted when placed.
- Winning bets return stake plus net payout.
- Losing bets remain deducted.
- Multiple bets may win on the same pocket.
- Settlement should occur exactly once per spin.
- Repeated/spamming Spin must be prevented with state checks.
- Round 0 is a losing pocket for even-money, dozen, and column bets under MVP.

## Implementation phases

1. **Rules/data:** pocket metadata, colors, dozen, column, parity/range helpers.
2. **Bet model:** bet types, covered pocket sets, stake merging/validation.
3. **Static layout:** 0–36 number grid and outside betting areas.
4. **Chip interaction:** selected denomination and placement.
5. **Spin:** random winning pocket and state transitions.
6. **Settlement:** payout engine and balance updates.
7. **UX polish:** wheel, result history, disabled states, responsive layout.
8. **QA:** unit tests for all bet types and Playwright round flows.

## Integration with current app

- Reuse `UserProvider` and shared balance.
- Reuse `GameActionBar`, `TableSwitcher`, and casino chip assets.
- Add `/roulette` route and lobby table card.
- Add Roulette to `TableSwitcher`.
- Keep table switching behavior aligned with other games.
- Decide whether switching during an unresolved bet is blocked or confirmed.

## QA priorities

- 0–36 pocket coverage
- exact payout for every MVP bet
- multiple simultaneous winning bets
- losing bets
- insufficient balance
- betting while spinning
- clear bets
- result and history update
- repeated spin protection
- responsive layout and accessible labels
