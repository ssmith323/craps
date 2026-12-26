'use client'

import { createContext, use } from 'react'

import { SlotResult, SlotSymbols } from '../slots'

export type SlotGameState = 'ready' | 'spinning' | 'evaluating' | 'result'

type ISlotContext = {
  denomination: 1 | 5 | 25
  setDenomination: (denomination: 1 | 5 | 25) => void
  coinCount: 1 | 2 | 3
  setCoinCount: (coinCount: 1 | 2 | 3) => void
  wager: number
  symbols: SlotSymbols
  gameState: SlotGameState
  history: SlotResult[]
  lastResult: SlotResult | null
  spin: () => void
}

export const SlotContext = createContext<ISlotContext>({} as ISlotContext)

export const useSlotContext = () => use(SlotContext)
