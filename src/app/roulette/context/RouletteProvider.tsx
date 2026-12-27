'use client'

import { FC, PropsWithChildren, useState } from 'react'

import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { EUROPEAN_POCKET_NUMBERS } from '../pockets'
import {
  RouletteBet,
  RouletteContext,
  RouletteGameState,
} from './RouletteContext'

export const RouletteProvider: FC<PropsWithChildren> = ({ children }) => {
  const { money, setMoney } = useUserContext()
  const toast = useToast()
  const [bets, setBets] = useState<RouletteBet[]>([])
  const [selectedChip, setSelectedChip] = useState(25)
  const [gameState, setGameState] = useState<RouletteGameState>('betting')
  const [winningPocket, setWinningPocket] = useState<number | null>(null)
  const [history, setHistory] = useState<number[]>([])

  const placeBet = (
    key: string,
    label: string,
    pockets: number[],
    payout: number,
  ) => {
    if (gameState !== 'betting') return
    if (selectedChip > money) {
      toast.error('Not enough money for that chip')
      return
    }

    setMoney((balance) => balance - selectedChip)
    setBets((current) => {
      const existing = current.find((bet) => bet.key === key)
      if (existing) {
        return current.map((bet) =>
          bet.key === key
            ? { ...bet, amount: bet.amount + selectedChip }
            : bet,
        )
      }
      return [
        ...current,
        { key, label, pockets, payout, amount: selectedChip },
      ]
    })
  }

  const clearBets = () => {
    if (gameState !== 'betting') return
    const stake = bets.reduce((total, bet) => total + bet.amount, 0)
    setMoney((balance) => balance + stake)
    setBets([])
  }

  const spin = () => {
    if (gameState !== 'betting' || bets.length === 0) return
    setGameState('spinning')
    setWinningPocket(null)

    window.setTimeout(() => {
      const result =
        EUROPEAN_POCKET_NUMBERS[
          Math.floor(Math.random() * EUROPEAN_POCKET_NUMBERS.length)
        ]
      setWinningPocket(result)
      setGameState('settling')

      const returned = bets.reduce((total, bet) => {
        if (!bet.pockets.includes(result)) return total
        return total + bet.amount + bet.amount * bet.payout
      }, 0)

      if (returned > 0) setMoney((balance) => balance + returned)
      setHistory((current) => [result, ...current].slice(0, 12))
      setBets([])
      toast.info(
        returned > 0
          ? `${result} — winning bets returned $${returned}`
          : `${result} — no winning bets`,
      )
      setGameState('betting')
    }, 900)
  }

  return (
    <RouletteContext
      value={{
        bets,
        selectedChip,
        setSelectedChip,
        gameState,
        winningPocket,
        history,
        placeBet,
        clearBets,
        spin,
      }}
    >
      {children}
    </RouletteContext>
  )
}
