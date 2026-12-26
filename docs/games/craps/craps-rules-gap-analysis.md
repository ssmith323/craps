# Craps Rules Gap Analysis

Reference: [The Venetian — How to Play Craps](https://www.venetianlasvegas.com/resort/casino/table-games/craps-basic-rules.html)

This document separates the reference rules from the repository's current behavior. “Implemented” means code exists for the concept, not necessarily that it is correct.

## Implementation status

| Area | Reference behavior | Current repository | Status |
|---|---|---|---|
| Pass line | 7/11 pay on come out; 2/3/12 lose; 4/5/6/8/9/10 establish point | 7/11 pay; 2/3/12 collect; 4/5/6/8/9/10 establish point | Partially implemented |
| Point | Point must repeat before 7 | Point repeat pays; 7 is seven-out and resets | Partially implemented |
| Odds | Available after point/come point; listed true odds | Odds is exposed for pass line after point | Partial; come bets absent |
| Place bets | 4/5/6/8/9/10; removable; 9:5, 7:5, 7:6 payouts | UI and state exist for 4/5/6/8/9/10; payout multipliers exist | Partial |
| Field | 3/4/9/10/11 even; 2 double; 12 triple; 5/6/7/8 lose | 2/3/4/9/10/11/12 winners; 2/12 special code; 12 only 2:1 | Partially incorrect |
| Hardways | Hard pair wins; easy way or 7 loses | Equal dice pays; easy target and 7 collect | Partial |
| Don't Pass | Opposite pass with 12 tie | No don't-pass area or logic | Missing |
| Come | 7/11 win; 2/3/12 lose; 4/5/6/8/9/10 establish come points | Travel bet and come-point state/UI; 7/11, craps, and point resolution implemented | Partial |
| Don't Come | 7/11 lose; 2/3 win; 12 tie; 4/5/6/8/9/10 establish points | Travel bet and don't-come-point state/UI; travel and point resolution implemented | Partial |
| Proposition bets | One-roll center bets | No proposition-bet UI or logic | Missing |
| Hop bets | Specific dice combinations | No hop-bet UI or logic | Missing |
| Crapless craps | Variant rules | No variant support | Missing |
| Dice-Ology | Optional side wagers | No support | Missing |

## Come and Don't Come

```mermaid
flowchart TD
    C[Come travel bet] --> C711{7 or 11?}
    C711 -->|yes| CP[Come bet pays]
    C711 -->|no| CCRAP{2, 3, or 12?}
    CCRAP -->|yes| CC[Come bet collects]
    CCRAP -->|no| CPT{4,5,6,8,9,or10?}
    CPT -->|yes| CPOINT[Move bet to come point]

    CPOINT --> CR{Repeated come point?}
    CR -->|yes| CWP[Come point pays]
    CR -->|no| CS7{7?}
    CS7 -->|yes| CLC[Come point collects]
    CS7 -->|no| CPOINT

    DC[Don't Come travel bet] --> DC23{2 or 3?}
    DC23 -->|yes| DCP[Don't Come bet pays]
    DC23 -->|no| DC711{7 or 11?}
    DC711 -->|yes| DCC[Don't Come bet collects]
    DC711 -->|no| DC12{12?}
    DC12 -->|yes| DCT[12 is a push]
    DC12 -->|no| DCPNT{4,5,6,8,9,or10?}
    DCPNT -->|yes| DCPOINT[Move bet to don't-come point]

    DCPOINT --> DCR{Repeated don't-come point?}
    DCR -->|yes| DCLC[Don't-come point collects]
    DCR -->|no| DC7{7?}
    DC7 -->|yes| DCWP[Don't-come point pays]
    DC7 -->|no| DCPOINT
```

The current app represents travel Come and Don't Come bets plus one amount for each established 4/5/6/8/9/10 come point.

Not yet implemented:

- Separate Come odds and Don't Come odds.
- Multiple simultaneous bets of the same come-point type.
- Full table limit and maximum-odds validation.
- Don't Pass and Don't Pass odds.

## Pass line and point

```mermaid
flowchart TD
    CO[Come-out roll] --> P711{7 or 11?}
    P711 -->|yes| PW[Pass wins]
    P711 -->|no| C{2, 3, or 12?}
    C -->|yes| PL[Pass loses]
    C -->|no| PT{4,5,6,8,9,or10?}
    PT -->|yes| POINT[Set point]
    PT -->|no| CO

    POINT --> ROLL[Roll again]
    ROLL --> SEVEN{7?}
    SEVEN -->|yes| SO[Seven-out; pass loses]
    SEVEN -->|no| SAME{Point again?}
    SAME -->|yes| PM[Pass and odds pay]
    SAME -->|no| ROLL
```

Missing or uncertain areas:

- The implementation establishes point on the listed place numbers, but it should be verified against expected come-out/point state transitions.
- 12 and 2/3 come-out pass handling should be tested explicitly.
- Shooter/craps-out messaging and state transitions are tied to a `PAYOUT` effect and may not reliably represent both dice finishing.

## Odds

The reference lists 2:1 on 4/10, 3:2 on 5/9, and 6:5 on 6/8.

The code has odds payout multipliers for 4/10, 5/9, and 6/8. The odds UI is only available on the pass line after a point, and come-bet odds are absent. Correct stake/return accounting should be checked because bet placement already removes money.

## Place bets

```mermaid
flowchart LR
    POINT[Point exists] --> AVAILABLE[Place 4,5,6,8,9,10]
    AVAILABLE --> ROLL[Roll]
    ROLL --> MATCH{Rolled number has place bet?}
    MATCH -->|yes| PAY[Pay place bet]
    MATCH -->|no| STAY[Bet remains]
    ROLL --> SEVEN[Seven] --> CLEAR[Place bets collect]
```

Place payouts in code approximate:

- 4/10: 1.8 times bet.
- 5/9: 1.4 times bet.
- 6/8: 1.166666... times bet.

These correspond to the reference 9:5, 7:5, and 7:6 profit ratios. Stake and profit accounting should be verified consistently.

## Field

Reference field rules:

- even money: 3, 4, 9, 10, 11.
- 2:1 on 2.
- 3:1 on 12.
- lose: 5, 6, 7, 8.

Current code:

- wins: 2, 3, 4, 9, 10, 11, 12.
- payout: code pays `2 * bet` for both 2 and 12.
- UI: says 2 and 12 pay 2:1.

This is a mismatch for 12. It should be resolved as an implementation choice or corrected to reference rules.

## Hardways

```mermaid
flowchart TD
    ROLL[Roll] --> TARGET{Total 4,6,8,or10?}
    TARGET -->|no| STAY[Existing hardway logic may stay]
    TARGET -->|yes| SAME{Dice equal?}
    SAME -->|yes| PAY[Pay hardway]
    SAME -->|no| COLLECT[Collect hardway]
    SEVEN[Roll 7] --> COLLECT7[Collect hardways]
```

Current hardway resolution collects all hardways on any 7, pays the matching pair, and collects an easy-way roll for a hardway target. Rolls that are not 7 or a hardway target leave hardways unchanged.

The hardway payout multipliers in code are fixed profit factors:

- 4/10: 7.
- 6/8: 9.

The supplied reference says 8 for 1 and 10 for 1 depending on number. Exact stake/profit/return conventions should be clarified.

## Bets and areas absent

The repository has no implemented UI or rules for:

- Don't pass.
- Don't come.
- Come.
- Proposition bets.
- Hop bets.
- Crapless craps.
- Dice-Ology.

## Roll and payout risks found

1. Dice roll completion is coordinated with two timers and stale/captured React state.
2. Winner resolution is in a `useEffect`.
3. Bet placement subtracts money, while payout code may add only profit or mixed stake/return values.
4. Place, odds, field, and hardway accounting should have a single documented convention:
   - profit only,
   - or stake plus profit,
   and a single return helper.
5. 12 field payout differs between code/UI and supplied reference.
6. Seven handling for hardways is point/state dependent.

## Suggested next review items

1. Lock down stake/return/payout convention.
2. Add targeted tests for come-out 2, 3, 7, 11, 12 and point establishment.
3. Test point repeat and seven-out.
4. Test field 2/12, place bets, odds, and hardways.
5. Replace timer/captured-state roll coordination with one explicit roll transaction.
6. Decide which additional bet types belong in the first playable release.
