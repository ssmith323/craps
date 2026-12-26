'use client'
import { FC, PropsWithChildren, useState } from 'react'

import { CrapsContext } from './CrapsBetsContext'

export const CrapsBetsProvider: FC<PropsWithChildren> = ({ children }) => {
  const [fieldBet, setFieldBet] = useState<number | null>(null)
  const [passBet, setPassBet] = useState<number | null>(null)
  const [odds, setOdds] = useState<number | null>(null)
  const [comeBet, setComeBet] = useState<number | null>(null)
  const [come4, setCome4] = useState<number | null>(null)
  const [come5, setCome5] = useState<number | null>(null)
  const [come6, setCome6] = useState<number | null>(null)
  const [come8, setCome8] = useState<number | null>(null)
  const [come9, setCome9] = useState<number | null>(null)
  const [come10, setCome10] = useState<number | null>(null)
  const [dontComeBet, setDontComeBet] = useState<number | null>(null)
  const [dontCome4, setDontCome4] = useState<number | null>(null)
  const [dontCome5, setDontCome5] = useState<number | null>(null)
  const [dontCome6, setDontCome6] = useState<number | null>(null)
  const [dontCome8, setDontCome8] = useState<number | null>(null)
  const [dontCome9, setDontCome9] = useState<number | null>(null)
  const [dontCome10, setDontCome10] = useState<number | null>(null)
  const [place4, setPlace4] = useState<number | null>(null)
  const [place5, setPlace5] = useState<number | null>(null)
  const [place6, setPlace6] = useState<number | null>(null)
  const [place8, setPlace8] = useState<number | null>(null)
  const [place9, setPlace9] = useState<number | null>(null)
  const [place10, setPlace10] = useState<number | null>(null)
  const [hard4, setHard4] = useState<number | null>(null)
  const [hard6, setHard6] = useState<number | null>(null)
  const [hard8, setHard8] = useState<number | null>(null)
  const [hard10, setHard10] = useState<number | null>(null)

  return (
    <CrapsContext
      value={{
        bets: {
          field: fieldBet,
          setField: setFieldBet,
          pass: passBet,
          setPass: setPassBet,
          setOdds,
          odds,
          come: comeBet,
          setCome: setComeBet,
          come4,
          setCome4,
          come5,
          setCome5,
          come6,
          setCome6,
          come8,
          setCome8,
          come9,
          setCome9,
          come10,
          setCome10,
          dontCome: dontComeBet,
          setDontCome: setDontComeBet,
          dontCome4,
          setDontCome4,
          dontCome5,
          setDontCome5,
          dontCome6,
          setDontCome6,
          dontCome8,
          setDontCome8,
          dontCome9,
          setDontCome9,
          dontCome10,
          setDontCome10,
          place6,
          setPlace6,
          place10,
          place4,
          place5,
          place8,
          place9,
          setPlace10,
          setPlace4,
          setPlace5,
          setPlace8,
          setPlace9,
          hard4,
          hard6,
          hard8,
          hard10,
          setHard4,
          setHard6,
          setHard8,
          setHard10,
        },
      }}
    >
      {children}
    </CrapsContext>
  )
}
