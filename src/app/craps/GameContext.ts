'use client'
import { createContext,Dispatch, SetStateAction } from 'react'

export enum GameState {
  INIT,
  ROLLING,
  PAYOUT,
  START,
}

interface Game {
  die1: number
  die2: number
  setDie1: Dispatch<SetStateAction<number>>
  setDie2: Dispatch<SetStateAction<number>>
  state: GameState
  setState: Dispatch<SetStateAction<GameState>>
  point: number | null
  setPoint: Dispatch<SetStateAction<number | null>>
}

export const GameContext = createContext<Game>({} as Game)
