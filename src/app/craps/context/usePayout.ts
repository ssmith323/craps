import { use } from 'react'

import { PLACE_BETS_TYPE } from '../bets'
import { GameContext } from '../GameContext'
import { useCrapsContext } from './CrapsBetsContext'
import { BetResults, IGameResults } from './useCheckWinners'
import { useUserContext } from './UserContext'

const ODDS_PAYOUT = new Map<PLACE_BETS_TYPE, number>([
  [4, 2],
  [5, 1.5],
  [6, 1.2],
  [10, 2],
  [9, 1.5],
  [8, 1.2],
])

const PLACE_PAYOUT = new Map<PLACE_BETS_TYPE, number>([
  [4, 1.8],
  [5, 1.4],
  [6, 1.16666666667],
  [10, 1.8],
  [9, 1.4],
  [8, 1.16666666667],
])

const HARDWAYS_PAYOUT = new Map([
  [4, 7],
  [6, 9],
  [8, 9],
  [10, 7],
])

export const usePayout = () => {
  const { setMoney } = useUserContext()
  const { bets } = useCrapsContext()
  const { die1, die2 } = use(GameContext)

  const payoutUser = (results: IGameResults) => {
    let winnings = 0
    let losings = 0
    const totalRoll = die1 + die2

    const moveComeBet = (number: number) => {
      const bet = bets.come ?? 0
      if (!bet) return

      bets.setCome(null)
      const addComePoint = (
        setPointBet: (update: (current: number | null) => number | null) => void,
      ) => setPointBet((current) => (current ?? 0) + bet)

      if (number === 4) addComePoint(bets.setCome4)
      if (number === 5) addComePoint(bets.setCome5)
      if (number === 6) addComePoint(bets.setCome6)
      if (number === 8) addComePoint(bets.setCome8)
      if (number === 9) addComePoint(bets.setCome9)
      if (number === 10) addComePoint(bets.setCome10)
    }

    const moveDontComeBet = (number: number) => {
      const bet = bets.dontCome ?? 0
      if (!bet) return

      bets.setDontCome(null)
      const addDontComePoint = (
        setPointBet: (update: (current: number | null) => number | null) => void,
      ) => setPointBet((current) => (current ?? 0) + bet)

      if (number === 4) addDontComePoint(bets.setDontCome4)
      if (number === 5) addDontComePoint(bets.setDontCome5)
      if (number === 6) addDontComePoint(bets.setDontCome6)
      if (number === 8) addDontComePoint(bets.setDontCome8)
      if (number === 9) addDontComePoint(bets.setDontCome9)
      if (number === 10) addDontComePoint(bets.setDontCome10)
    }

    if (bets.come != null) {
      if (results.come === BetResults.PAY) {
        const payout = bets.come * 2
        winnings += payout
        setMoney((money) => money + payout)
        bets.setCome(null)
      } else if (results.come === BetResults.COLLECT) {
        losings += bets.come
        bets.setCome(null)
      } else if (PLACE_PAYOUT.has(totalRoll as PLACE_BETS_TYPE)) {
        moveComeBet(totalRoll)
      }
    }

    if (bets.dontCome != null) {
      if (results.dontCome === BetResults.PAY) {
        const payout = bets.dontCome * 2
        winnings += payout
        setMoney((money) => money + payout)
        bets.setDontCome(null)
      } else if (results.dontCome === BetResults.COLLECT) {
        losings += bets.dontCome
        bets.setDontCome(null)
      } else if (PLACE_PAYOUT.has(totalRoll as PLACE_BETS_TYPE)) {
        moveDontComeBet(totalRoll)
      }
    }

    if (totalRoll === 7) {
      losings += bets.come4 ?? 0
      losings += bets.come5 ?? 0
      losings += bets.come6 ?? 0
      losings += bets.come8 ?? 0
      losings += bets.come9 ?? 0
      losings += bets.come10 ?? 0
      bets.setCome4(null)
      bets.setCome5(null)
      bets.setCome6(null)
      bets.setCome8(null)
      bets.setCome9(null)
      bets.setCome10(null)

      ;[
        [bets.dontCome4, bets.setDontCome4, 4],
        [bets.dontCome5, bets.setDontCome5, 5],
        [bets.dontCome6, bets.setDontCome6, 6],
        [bets.dontCome8, bets.setDontCome8, 8],
        [bets.dontCome9, bets.setDontCome9, 9],
        [bets.dontCome10, bets.setDontCome10, 10],
      ].forEach(([bet, setter]) => {
        if (typeof bet === 'number') {
          const payout = bet * 2
          winnings += payout
          setMoney((money) => money + payout)
          ;(setter as (value: null) => void)(null)
        }
      })
    } else if (PLACE_PAYOUT.has(totalRoll as PLACE_BETS_TYPE)) {
      const comeBet = bets[
        `come${totalRoll}` as
          | 'come4'
          | 'come5'
          | 'come6'
          | 'come8'
          | 'come9'
          | 'come10'
      ]
      if (comeBet != null) {
        const payout = comeBet * 2
        winnings += payout
        setMoney((money) => money + payout)
      }

      const dontComeBet = bets[
        `dontCome${totalRoll}` as
          | 'dontCome4'
          | 'dontCome5'
          | 'dontCome6'
          | 'dontCome8'
          | 'dontCome9'
          | 'dontCome10'
      ]
      if (dontComeBet != null) {
        losings += dontComeBet
      }
    }

    if (PLACE_PAYOUT.has(totalRoll as PLACE_BETS_TYPE)) {
      if (totalRoll === 4) {
        bets.setCome4(null)
        bets.setDontCome4(null)
      } else if (totalRoll === 5) {
        bets.setCome5(null)
        bets.setDontCome5(null)
      } else if (totalRoll === 6) {
        bets.setCome6(null)
        bets.setDontCome6(null)
      } else if (totalRoll === 8) {
        bets.setCome8(null)
        bets.setDontCome8(null)
      } else if (totalRoll === 9) {
        bets.setCome9(null)
        bets.setDontCome9(null)
      } else if (totalRoll === 10) {
        bets.setCome10(null)
        bets.setDontCome10(null)
      }
    }

    if (results.field === BetResults.PAY && bets.field != null) {
      const payout =
        die1 + die2 === 2 || die1 + die2 === 12 ? 2 * bets.field : bets.field
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.field === BetResults.COLLECT) {
      losings += bets.field ?? 0
      bets.setField(null)
    }
    if (results.pass === BetResults.PAY && bets.pass != null) {
      let payout = bets.pass
      if (results.odds && bets.odds != null) {
        payout +=
          Math.floor(
            ODDS_PAYOUT.get((die1 + die2) as PLACE_BETS_TYPE)! * bets.odds,
          ) + bets.odds
        bets.setOdds(null)
      }
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.pass === BetResults.COLLECT) {
      losings += bets.pass ?? 0
      losings += bets.odds ?? 0
      bets.setPass(null)
      bets.setOdds(null)
    }
    if (results.place === BetResults.PAY) {
      const placeBet =
        die1 + die2 === 4
          ? bets.place4
          : die1 + die2 === 5
            ? bets.place5
            : die1 + die2 === 6
              ? bets.place6
              : die1 + die2 === 8
                ? bets.place8
                : die1 + die2 === 9
                  ? bets.place9
                  : bets.place10
      const payout = Math.floor(
        PLACE_PAYOUT.get((die1 + die2) as PLACE_BETS_TYPE)! *
          (placeBet ?? 0),
      )
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.place === BetResults.COLLECT) {
      losings += bets.place4 ?? 0
      losings += bets.place5 ?? 0
      losings += bets.place6 ?? 0
      losings += bets.place8 ?? 0
      losings += bets.place9 ?? 0
      losings += bets.place10 ?? 0
      bets.setPlace4(null)
      bets.setPlace5(null)
      bets.setPlace6(null)
      bets.setPlace8(null)
      bets.setPlace9(null)
      bets.setPlace10(null)
    }
    if (results.hardways.four === BetResults.PAY) {
      const payout = Math.floor((bets.hard4 ?? 0) * HARDWAYS_PAYOUT.get(4)!)
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.hardways.four === BetResults.COLLECT) {
      losings += bets.hard4 ?? 0
      bets.setHard4(null)
    }

    if (results.hardways.six === BetResults.PAY) {
      const payout = Math.floor((bets.hard6 ?? 0) * HARDWAYS_PAYOUT.get(6)!)
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.hardways.six === BetResults.COLLECT) {
      losings += bets.hard6 ?? 0
      bets.setHard6(null)
    }

    if (results.hardways.eight === BetResults.PAY) {
      const payout = Math.floor((bets.hard8 ?? 0) * HARDWAYS_PAYOUT.get(8)!)
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.hardways.eight === BetResults.COLLECT) {
      losings += bets.hard8 ?? 0
      bets.setHard8(null)
    }

    if (results.hardways.ten === BetResults.PAY) {
      const payout = Math.floor((bets.hard10 ?? 0) * HARDWAYS_PAYOUT.get(10)!)
      winnings += payout
      setMoney((m) => m + payout)
    } else if (results.hardways.ten === BetResults.COLLECT) {
      losings += bets.hard10 ?? 0
      bets.setHard10(null)
    }

    return { winnings, losings }
  }

  return payoutUser
}
