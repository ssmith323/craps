# Roulette Rules Reference

Reference: [Wikipedia — Roulette](https://en.wikipedia.org/wiki/Roulette)

This is a planning summary, not a casino-specific rulesheet. Roulette variants and table procedures vary; the proposed Redline MVP rules should be explicit in the UI.

## Proposed MVP rules

- Use European/single-zero roulette: pockets 0 and 1–36.
- Random winning pocket on every spin.
- Betting is closed for the spin while the wheel is in motion.
- Payouts use standard table odds below, with the original stake returned for a win in addition to the net payout.
- No call bets, neighbor bets, race-track bets, or side bets in MVP.
- 0 loses outside bets unless a later rule decision adds a special rule.
- No la partage/en prison in MVP.

## Inside bets

| Bet | Winning pockets | Net payout |
|---|---|---:|
| Straight up | 1 number | 35:1 |
| Split | 2 adjacent numbers | 17:1 |
| Street | 3 numbers in a horizontal row | 11:1 |
| Corner | 4 numbers in a 2×2 block | 8:1 |
| Six line | 6 numbers in two adjacent rows | 5:1 |

Other inside bets (trio, first four) may be considered after MVP; a single-zero layout supports 0-1-2, 0-2-3, and 0-1-2-3 as variant-specific bets.

## Outside bets

| Bet | Winning pockets | Net payout |
|---|---|---:|
| Red / Black | 18 corresponding numbers | 1:1 |
| Odd / Even | 18 corresponding numbers | 1:1 |
| Low (1–18) / High (19–36) | 18 numbers | 1:1 |
| Dozen | 1–12, 13–24, or 25–36 | 2:1 |
| Column | 12 numbers in a layout column | 2:1 |

Outside bets lose on 0 under the proposed MVP rules.

## European/Redline variant decisions

| Decision | Recommendation | Reason |
|---|---|---|
| Wheel | European single zero | Lower house edge and simpler MVP |
| Zero handling | Lose even-money bets | Clear and predictable MVP |
| Special zero rules | Exclude la partage/en prison | Avoid stateful bet imprisonment |
| Double zero | Exclude | Prevents a separate payout/rule model |
| Minimum/maximum bets | Configurable | Needed for later casino table rules |
| Repeating bets | Optional later feature | Useful, but not required for core spin loop |

## Settlement convention

For a $10 straight-up bet at 35:1:

- Losing spin: player loses $10.
- Winning spin: player receives $350 net winnings plus the $10 returned stake ($360 total).

For every bet, implementation should store the stake and calculate:

```text
total returned = stake + stake * net payout
```

This convention avoids ambiguous “35:1” implementation.

## Random wheel and layout

The pockets 1–36 have fixed roulette layout and wheel colors. 0 is green. The color sequence and layout order are not interchangeable: bet matching should use number metadata rather than a visual-layout assumption.

Useful wheel metadata:

- pocket number
- pocket color
- wheel position
- whether the number is odd/even
- low/high range
- dozen
- column

## Open rules questions

1. Should 0 lose or should la partage apply to even-money bets?
2. Should the MVP include neighbors/special bets?
3. Is 1–36 layout placement sufficient, or is there also an animated wheel?
4. Should a spin automatically repeat bets or require a new wager?
5. What minimum and maximum inside/outside bet rules should the table use?
