'use client'
import { createContext } from 'react'

export interface IRoll {
  id: string
  shooter: number
  roll: number
  bet: number
  winnings: number
  losing: number
}

interface IHistory {
  rolls: IRoll[]
  addRoll: (roll: Omit<IRoll, 'id'>) => void
}

export const HistoryContext = createContext<IHistory>({} as IHistory)
