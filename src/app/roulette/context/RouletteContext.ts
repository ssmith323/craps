'use client'

import { createContext, use } from 'react'

export type RouletteBet = {
  key: string
  label: string
  amount: number
  pockets: number[]
  payout: number
}

export type RouletteGameState = 'betting' | 'spinning' | 'settling' | 'result'

interface IRouletteContext {
  bets: RouletteBet[]
  selectedChip: number
  setSelectedChip: (chip: number) => void
  gameState: RouletteGameState
  winningPocket: number | null
  history: number[]
  placeBet: (
    key: string,
    label: string,
    pockets: number[],
    payout: number,
  ) => void
  clearBets: () => void
  spin: () => void
}

export const RouletteContext = createContext<IRouletteContext>(
  {} as IRouletteContext,
)

export const useRouletteContext = () => use(RouletteContext)
