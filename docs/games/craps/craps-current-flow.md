# Current Craps Implementation

This document describes the code as it exists today. It is an **as-built** view, not a statement that the implementation matches casino rules.

## System overview

```mermaid
flowchart LR
    U[Starting money] --> P[UserProvider]
    P --> T[Craps table]
    T --> M[Mat]
    T --> A[Actions]
    M -->|drag chip| B[CrapsBetsProvider]
    B -->|bet amount| P
    A -->|roll| G[GameProvider]
    G -->|dice and state| W[Winner check]
    W -->|bet results| Q[Payout]
    Q -->|money changes| P
    Q --> H[Roll history]
```

The craps mat also contains travel Come and Don’t Come bets and point boxes for 4, 5, 6, 8, 9, and 10.

## Providers and state

```mermaid
flowchart TD
    L[Craps page] --> BP[CrapsBetsProvider]
    BP --> GP[GameProvider]
    GP --> HP[HistoryProvider]
    HP --> GT[Game component]

    GP --> GC[GameContext: dice, state, point]
    BP --> BC[CrapsContext: pass, field, odds, place, hardways]
    HP --> HC[HistoryContext: rolls]
    GT --> MAT[Mat]
    GT --> ACT[Actions]
```

The table uses in-memory React context:

- `UserProvider` holds money.
- `CrapsBetsProvider` holds bet amounts.
- `GameProvider` holds both dice, game state, and point.
- `HistoryProvider` holds resolved-roll history.
- Nothing in this flow is persisted in a backend or database.

## Betting flow

```mermaid
sequenceDiagram
    participant User
    participant ChipTray
    participant Mat
    participant Bets as CrapsBetsProvider
    participant Money as UserProvider

    User->>ChipTray: Drag chip
    ChipTray-->>Mat: Chip identifier and value
    User->>Mat: Drop on betting area
    Mat->>Bets: Increment selected bet setter
    Mat->>Money: Subtract chip value
    Bets-->>Mat: Updated bet amount
```

Chip drag handling is in `Mat/index.tsx`. Individual bet areas use droppable IDs that are resolved dynamically to bet setters. Removing a bet calls its setter with `null` and refunds the bet amount to money.

## Roll flow

```mermaid
sequenceDiagram
    participant User
    participant Roll as RollButton
    participant Context as GameContext
    participant Dice as setTimeout callbacks
    participant Game

    User->>Roll: Roll
    Roll->>Context: ROLLING
    Roll->>Context: Set both dice to 7 temporarily
    Roll->>Dice: Schedule die-one update
    Roll->>Dice: Schedule die-two update
    Dice-->>Context: Independently set dice values
    Dice-->>Context: Attempt to set PAYOUT/ROLLING
    Context-->>Game: State and dice render
```

Important implementation detail: `RollButton` schedules two independent timers and reads React state captured by the callback. It does not wait for both timers to complete before explicitly resolving a roll.

When `Game` observes `PAYOUT`, it:

1. Reads the roll total.
2. Calculates the current total bet.
3. Checks winners.
4. Applies payouts.
5. Appends history.
6. Handles shooter/crap-out messaging.
7. Resets game state to `INIT`.

```mermaid
flowchart TD
    S[PAYOUT observed] --> T[Toast roll total]
    T --> TB[Read total bet]
    TB --> C[Check winners]
    C --> P[Apply payouts]
    P --> H[Add roll to history]
    H --> CO{Crap out?}
    CO -->|yes| SH[Report shooter damage and increment shooter]
    CO -->|no| I[Reset INIT]
    SH --> I
```

## Pass-line and point flow

```mermaid
stateDiagram-v2
    [*] --> ComeOut: point is null
    ComeOut --> PassWin: 7 or 11
    ComeOut --> CrapOutLoss: 2, 3, or 12
    ComeOut --> Point: 4, 5, 6, 8, 9, or 10

    Point --> PointWin: roll point
    Point --> SevenOut: roll 7
    Point --> Point: another number
    PointWin --> ComeOut: point reset
    SevenOut --> ComeOut: point reset

    PassWin --> [*]
    CrapOutLoss --> [*]
```

The winner check implements a pass-line decision when point is null:

- 7 or 11 → pay pass.
- 2, 3, or 12 → collect pass.
- 4, 5, 6, 8, 9, or 10 → establish point.

When a point exists:

- point again → pay pass and odds.
- 7 → collect pass, odds, field, and place bets; collect hardways; mark crap out.
- other place number → mark place bets for the rolled number for payment.

## Bet resolution map

```mermaid
flowchart TD
    R[Roll total] --> F{Field number}
    F -->|2,3,4,9,10,11,12| FP[Field pays]
    F -->|5,6,7,8| FC[Field collects]

    R --> PL{Pass and point rules}
    PL --> PW[Pass/odds result]

    R --> PN{Place number 4,5,6,8,9,10}
    PN --> PP[Place bet for total pays]

    R --> H{Hardway number 4,6,8,10}
    H -->|two equal dice| HP[Hardway pays]
    H -->|same total with unequal dice| HC[Hardway collects]
    H -->|other total| HS[Hardway stays]
```

The hardway “stay” behavior is coded for totals not equal to a hardway target. A seven-out also has special handling that collects all hardways.

## Payout implementation

The payout hook reads bet state and roll dice, adds winnings to money, records losing amounts for history, and clears bets depending on the result.

Notable implementation characteristics:

- Bets are deducted when placed, so the money/payout formulas need to be read carefully in relation to stake return.
- Field 2 and 12 are both implemented as `2 * bet` in the payout code.
- The UI says 2 and 12 pay 2:1.
- Pass wins add the pass bet plus odds profit/stake handling.
- Place payouts use profit multipliers.
- Hardway payouts use fixed profit multipliers.

## Key source files

- `src/app/craps/page.tsx`
- `src/app/craps/context/CrapsBetsProvider.tsx`
- `src/app/craps/context/GameProvider.tsx`
- `src/app/craps/component/Actions/RollButton.tsx`
- `src/app/craps/component/Game.tsx`
- `src/app/craps/context/useCheckWinners.ts`
- `src/app/craps/context/usePayout.ts`
- `src/app/craps/component/Mat/index.tsx`
