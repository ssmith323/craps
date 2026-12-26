import { use } from 'react'

import { FIELD_BETS,PLACE_NUMBERS } from '../bets'
import { GameContext } from '../GameContext'

export enum BetResults {
  PAY = 'PAY',
  STAY = 'STAY',
  COLLECT = 'COLLECT',
}

export interface IHardwayResults {
  four: BetResults
  six: BetResults
  eight: BetResults
  ten: BetResults
}

export interface IGameResults {
  pass: BetResults
  come: BetResults
  dontCome: BetResults
  field: BetResults
  odds: BetResults
  place: BetResults
  hardways: IHardwayResults
  crapOut: boolean
}

const createInitialResults = (): IGameResults => ({
  pass: BetResults.STAY,
  come: BetResults.STAY,
  dontCome: BetResults.STAY,
  field: BetResults.STAY,
  odds: BetResults.STAY,
  place: BetResults.STAY,
  hardways: {
    four: BetResults.STAY,
    six: BetResults.STAY,
    eight: BetResults.STAY,
    ten: BetResults.STAY,
  },
  crapOut: false,
})

export const checkHardways = (
  die1: number,
  die2: number,
): IHardwayResults => {
  const hardways: IHardwayResults = {
    four: BetResults.STAY,
    six: BetResults.STAY,
    eight: BetResults.STAY,
    ten: BetResults.STAY,
  }

  if (die1 + die2 === 7) {
    hardways.four = BetResults.COLLECT
    hardways.six = BetResults.COLLECT
    hardways.eight = BetResults.COLLECT
    hardways.ten = BetResults.COLLECT
    return hardways
  }

  const hardwayKey = ({
    4: 'four',
    6: 'six',
    8: 'eight',
    10: 'ten',
  } as const)[die1 + die2 as 4 | 6 | 8 | 10]

  if (hardwayKey) {
    if (die1 === die2) {
      hardways[hardwayKey] = BetResults.PAY
    } else {
      hardways[hardwayKey] = BetResults.COLLECT
    }
  }

  return hardways
}

export const useCheckWinners = () => {
  const { die1, die2, point, setPoint } = use(GameContext)
  const check = (): IGameResults => {
    const results = createInitialResults()
    const totalRoll = die1 + die2

    if (point == null) {
      if (totalRoll === 7 || totalRoll === 11) {
        results.pass = BetResults.PAY
      } else if (PLACE_NUMBERS.some((num) => num === totalRoll)) {
        setPoint(totalRoll)
      } else {
        results.pass = BetResults.COLLECT
      }
    }
    if (point != null) {
      if (totalRoll === 7) {
        setPoint(null)
        return {
          pass: BetResults.COLLECT,
          come: BetResults.PAY,
          dontCome: BetResults.COLLECT,
          field: BetResults.COLLECT,
          odds: BetResults.COLLECT,
          place: BetResults.COLLECT,
          hardways: checkHardways(die1, die2),
          crapOut: true,
        }
      } else if (totalRoll === point) {
        setPoint(null)
        results.pass = BetResults.PAY
        results.odds = BetResults.PAY
      }
      if (PLACE_NUMBERS.some((num) => num === totalRoll)) {
        results.place = BetResults.PAY
      }
    }
    if (FIELD_BETS.some((num) => num === totalRoll)) {
      results.field = BetResults.PAY
    } else {
      results.field = BetResults.COLLECT
    }

    if (totalRoll === 7 || totalRoll === 11) {
      results.come = BetResults.PAY
    } else if ([2, 3, 12].includes(totalRoll)) {
      results.come = BetResults.COLLECT
    }

    if ([7, 11].includes(totalRoll)) {
      results.dontCome = BetResults.COLLECT
    } else if ([2, 3].includes(totalRoll)) {
      results.dontCome = BetResults.PAY
    }

    if (totalRoll === 12) {
      results.dontCome = BetResults.STAY
    }

    results.hardways = checkHardways(die1, die2)

    return results
  }

  return check
}
