'use client'

import { FC, PropsWithChildren, useState } from 'react'

import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import {
  evaluateSymbols,
  REELS,
  selectStop,
  SlotSymbols,
} from '../slots'
import { SlotContext } from './SlotContext'

export const SlotProvider: FC<PropsWithChildren> = ({ children }) => {
  const { money, setMoney } = useUserContext()
  const toast = useToast()
  const [denomination, setDenomination] = useState<1 | 5 | 25>(1)
  const [coinCount, setCoinCount] = useState<1 | 2 | 3>(1)
  const [symbols, setSymbols] = useState<SlotSymbols>(['seven', 'seven', 'seven'])
  const [gameState, setGameState] = useState<
    'ready' | 'spinning' | 'evaluating' | 'result'
  >('ready')
  const [history, setHistory] = useState<ReturnType<typeof evaluateSymbols>[]>(
    [],
  )
  const [lastResult, setLastResult] = useState<
    ReturnType<typeof evaluateSymbols> | null
  >(null)

  const wager = denomination * coinCount

  const spin = () => {
    if (gameState === 'spinning' || gameState === 'evaluating') return
    if (wager > money) {
      toast.error('Not enough money for that wager')
      return
    }

    setGameState('spinning')
    setMoney((balance) => balance - wager)

    const nextSymbols = REELS.map(
      (reel) => selectStop(reel).symbol,
    ) as SlotSymbols

    window.setTimeout(() => {
      setSymbols(nextSymbols)
      setGameState('evaluating')

      window.setTimeout(() => {
        const result = evaluateSymbols(nextSymbols, wager)
        if (result.returnedAmount > 0) {
          setMoney((balance) => balance + result.returnedAmount)
        }
        setLastResult(result)
        setHistory((current) => [result, ...current].slice(0, 12))
        setGameState('result')
        toast.info(
          result.netPayout > 0
            ? `Win: $${result.returnedAmount} returned`
            : 'No winning combination',
        )
      }, 250)
    }, 900)
  }

  return (
    <SlotContext
      value={{
        denomination,
        setDenomination,
        coinCount,
        setCoinCount,
        wager,
        symbols,
        gameState,
        history,
        lastResult,
        spin,
      }}
    >
      {children}
    </SlotContext>
  )
}
