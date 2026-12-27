# Slot Machine Game Plan

Source rules: [slot_rules.md](./slot_rules.md)

## Objective

Create a classic 3-reel slot-machine game for the casino that follows the existing Redline visual language and shared balance/action-bar patterns.

The first implementation should feel complete as a traditional 3-reel machine, while keeping payline, symbol, and RNG data explicit enough for QA and later expansion.

## Proposed MVP

### Include

- Three reels with independently weighted stops
- One center active payline
- Coin denomination selection
- Coin-count selection from 1 to 3
- Visible paytable
- Spin control
- Balance deductions and payouts
- Reel result reveal
- Spin history
- Clear, disabled, and insufficient-balance states
- Lobby and table switcher integration

### Consider for a later phase

- Up to 9 selectable paylines
- Multiple horizontal and diagonal lines
- Wild symbols
- Multiplier symbols
- Maximum-coins jackpot multiplier
- Hold/nudge features
- Autoplay
- Machine variants and configurable RTP
- Lever animation/sound

## Rules decisions

| Decision | MVP proposal | Reason |
|---|---|---|
| Reel count | 3 | Matches source rules and scope |
| Initial paylines | 1 center line | Simplest and lowest-risk interpretation |
| Coin count | 1–3 | Source rules; enables coin-count behavior |
| Maximum coins | 3 coins triples the configured wager; no separate jackpot rule | Avoids an undocumented special payout |
| Wild | Deferred | Introduces additional match and payout rules |
| Multiplier symbols | Deferred | Deferred with wilds for MVP clarity |
| RNG | 3 stop selections per spin | Matches source description |
| Weighted reels | Yes | Jackpot symbols appear less frequently |
| Audio/lever | Visual-only later | Core outcome should not depend on animation |
| Denominations | $1, $5, $25 | Reuses familiar casino chip denominations |
| Reel stops | Independently mapped to three reels | Matches source RNG description |
| Reel motion | Sequential stop is presentation only; outcome determined before animation | Prevents animation from changing the result |

## Core loop

```mermaid
sequenceDiagram
    actor Player
    participant Controls
    participant Machine
    participant RNG
    participant Payout
    participant Balance

    Player->>Controls: Select denomination
    Player->>Controls: Select coin count
    Controls->>Machine: Configure spin
    Player->>Machine: Spin
    Machine->>RNG: Request reel stops
    RNG-->>Machine: One stop per reel
    Machine->>Machine: Map stops to symbols
    Machine->>Payout: Evaluate active paylines
    Payout-->>Balance: Apply net payout
    Machine-->>Player: Reveal result and history
```

## State model

```text
type SlotGameState =
  | 'ready'
  | 'spinning'
  | 'evaluating'
  | 'result'
```

Suggested provider state:

- `denomination`
- `coinCount`
- `activePaylines`
- `reels`
- `gameState`
- `history`
- `lastResult`
- `lastPayout`

Keep reel-stop data separate from reel presentation. A random stop should map to a symbol; animation should not choose the outcome.

## RNG and reel model

The source rules describe three random stop selections—one per reel—when Spin occurs. Implementation should use an explicit reel-stop table, for example:

```text
ReelStop = {
  reelIndex: 0 | 1 | 2
  stopIndex: number
  symbol: SymbolId
}
```

Weighted reels can be represented by repeated symbol entries or by stop metadata with a weight. Repeated entries are easier to reason about for MVP and tests:

```text
weighted reel = ['cherry', 'bar', 'cherry', 'seven', ...]
```

The implemented MVP reel tables use 32 weighted stops per reel: seven (1),
bar (2), bell (2), cherry (1), and blank (26). This places cherry exposure
at approximately 9.1% across a three-reel spin and substantially reduces
full-match and cherry-count wins compared with the earlier, denser tables.

The production RNG should be testable/injectable. Tests should not rely on random chance.

## Paytable

The Redline MVP paytable is:

| Combination | Net payout multiplier |
|---|---:|
| Three 7s | 50x wager |
| Three bars | 20x wager |
| Three bells | 10x wager |
| Three cherries | 10x wager |
| Two cherries | 5x wager |
| One cherry | 2x wager |

Cherry wins count cherries appearing anywhere on the active center payline. The count is the number of cherry symbols among the three reel positions; reel position does not affect whether a cherry is counted. Mixed non-cherry symbols do not prevent a cherry payout.

For example, `[Cherry, Bar, Cherry]` pays the two-cherry rate, and `[Cherry, Bell, 7]` pays the one-cherry rate.

No symbol or blank that is not listed above has an additional full-match payout in MVP.

Evaluation precedence:

1. Evaluate a listed exact three-symbol match.
2. Otherwise, evaluate the cherry count.
3. Otherwise, no win.

Three cherries is both an exact match and a 3-cherry result. Both rules resolve to 10x, so there is no conflicting payout.

If wins are expressed as net multipliers, settlement should be:

```text
total returned = wager + wager * net payout multiplier
```

If the paytable instead expresses gross machine credits, normalize it to this convention in code.

## Bet sizing

For MVP:

```text
total wager = coin denomination * coin count
```

Deduct the wager when a spin starts or is accepted. Apply the settlement once the reel stops and the outcome has been evaluated.

Examples:

- denomination $1, 3 coins = $3 wager
- denomination $5, 1 coin = $5 wager
- denomination $25, 2 coins = $50 wager

Three coins do not unlock a separate jackpot or multiplier; they only set a larger wager.

## Payline scope

MVP:

- Center horizontal line only
- Three symbol positions: reel 1, reel 2, reel 3

Later:

- 3, 5, or 9 lines
- Top, middle, bottom
- Diagonal and V-shaped patterns
- Validate that each active line is wagered consistently

## Provider architecture

```mermaid
flowchart LR
    Lobby[Game lobby] --> SlotRoute[/slot route]
    SlotRoute --> Provider[SlotProvider]
    Provider --> Context[SlotContext]
    Context --> Machine[Slot machine]
    Machine --> Reels[Three reel displays]
    Machine --> Paytable[Paytable]
    Machine --> Controls[Bet controls]
    Machine --> ActionBar[Shared action bar]
    Machine --> RNG[Weighted reel RNG]
    RNG --> Evaluation[Combination evaluator]
    Evaluation --> Balance[User balance]
    Evaluation --> History[Spin history]
```

## Implementation phases

1. **Rules/paytable:** symbol set, cherry rule, coin behavior, exact payouts.
2. **Data:** reel stop tables and pocket/position metadata.
3. **RNG:** injectable random-stop generator.
4. **Evaluator:** center-line matching and MVP special combinations.
5. **State:** ready/spinning/result transitions.
6. **UI:** machine frame, reels, bet controls, paytable.
7. **Settlement:** balance and history updates.
8. **QA:** deterministic reel tests and Playwright flows.

## QA priorities

- Every weighted reel maps only to valid stops
- Three 7s
- Three bars/bells/cherries
- Single-cherry rule
- Loss with no matching combination
- 1, 2, and 3 coin behavior
- Denomination changes
- Insufficient balance
- Spin disabled while spinning
- Exactly one settlement
- Clear spin-state handling
- Repeated-spin protection
- Shared table switcher and lobby navigation

## Resolved MVP decisions

1. Final base symbol payouts are three 7s (50x), bars (20x), bells (10x), and the cherry count rules (10x/5x/2x).
2. Exact three-symbol matches take precedence over the cherry-count fallback.
3. Three coins triples the wager; no separate max-bet jackpot is included.
4. Wild and multiplier symbols are deferred.
5. MVP has one center payline.
6. Each reel is represented by a weighted stop table; presentation wraps through visible reel positions but outcome stops are chosen independently.
7. Denominations are $1, $5, and $25.

## Implementation-ready acceptance criteria

- A spin is rejected if total wager exceeds the player's available balance.
- The wager is deducted once and only once per accepted spin.
- Bet controls are disabled while spinning/evaluating.
- Three independently weighted reel stops are selected on each accepted spin.
- Final reel positions remain fixed after the stop animation.
- Exact-match evaluation runs before cherry-count evaluation.
- Returned funds equal `wager + wager * net payout` for a win.
- Losing spins return no stake.
- A spin can settle exactly once.
- History records result, wager, payout, and winning rule.
- Reduced-motion settings shorten or remove reel animation without changing the result.
