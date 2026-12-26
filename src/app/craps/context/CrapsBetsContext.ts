'use client'
import { createContext, Dispatch, SetStateAction, use } from 'react'

interface ICrapsBets {
  pass: number | null
  setPass: Dispatch<SetStateAction<number | null>>
  field: number | null
  setField: Dispatch<SetStateAction<number | null>>
  odds: number | null
  setOdds: Dispatch<SetStateAction<number | null>>
  come: number | null
  setCome: Dispatch<SetStateAction<number | null>>
  come4: number | null
  setCome4: Dispatch<SetStateAction<number | null>>
  come5: number | null
  setCome5: Dispatch<SetStateAction<number | null>>
  come6: number | null
  setCome6: Dispatch<SetStateAction<number | null>>
  come8: number | null
  setCome8: Dispatch<SetStateAction<number | null>>
  come9: number | null
  setCome9: Dispatch<SetStateAction<number | null>>
  come10: number | null
  setCome10: Dispatch<SetStateAction<number | null>>
  dontCome: number | null
  setDontCome: Dispatch<SetStateAction<number | null>>
  dontCome4: number | null
  setDontCome4: Dispatch<SetStateAction<number | null>>
  dontCome5: number | null
  setDontCome5: Dispatch<SetStateAction<number | null>>
  dontCome6: number | null
  setDontCome6: Dispatch<SetStateAction<number | null>>
  dontCome8: number | null
  setDontCome8: Dispatch<SetStateAction<number | null>>
  dontCome9: number | null
  setDontCome9: Dispatch<SetStateAction<number | null>>
  dontCome10: number | null
  setDontCome10: Dispatch<SetStateAction<number | null>>
  place4: number | null
  setPlace4: Dispatch<SetStateAction<number | null>>
  place5: number | null
  setPlace5: Dispatch<SetStateAction<number | null>>
  place6: number | null
  setPlace6: Dispatch<SetStateAction<number | null>>
  place8: number | null
  setPlace8: Dispatch<SetStateAction<number | null>>
  place9: number | null
  setPlace9: Dispatch<SetStateAction<number | null>>
  place10: number | null
  setPlace10: Dispatch<SetStateAction<number | null>>
  hard4: number | null
  setHard4: Dispatch<SetStateAction<number | null>>
  hard6: number | null
  setHard6: Dispatch<SetStateAction<number | null>>
  hard8: number | null
  setHard8: Dispatch<SetStateAction<number | null>>
  hard10: number | null
  setHard10: Dispatch<SetStateAction<number | null>>
}

interface ICraps {
  bets: ICrapsBets
}

export const CrapsContext = createContext<ICraps>({} as ICraps)

export const useCrapsContext = () => {
  const context = use(CrapsContext)
  if (!context) {
    throw new Error('useCrapsContext must be used within a CrapsProvider')
  }
  return context
}
