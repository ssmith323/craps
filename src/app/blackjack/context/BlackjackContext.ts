import { createContext, Dispatch, SetStateAction, use } from 'react'

import { Card } from '../component/card'
import Deck from '../component/deck'
import { BLACKJACK_GAME_STATE } from '../types'

interface IBlackjack {
  bet: number | null
  setBet: Dispatch<SetStateAction<number | null>>
  stand: () => void
  hit: () => void
  deal: () => void
  split: () => void
  doubleDown: () => void
  canSplit: boolean
  canDoubleDown: boolean
  dealerScore: number
  playerScore: number
  gameState: BLACKJACK_GAME_STATE
  dealerHand: Card[]
  playerHand: Card[]
  playerHands: Card[][]
  playerScores: number[]
  activeHandIndex: number
  deck: Deck
}

export const BlackjackContext = createContext<IBlackjack>({} as IBlackjack)

export const useBlackjackContext = () => {
  const context = use(BlackjackContext)
  if (!context) {
    throw new Error(
      'useBlackjackContext must be used within a BlackjackProvider',
    )
  }
  return context
}
