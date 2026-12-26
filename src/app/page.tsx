'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Input } from './common/Input'
import { useToast } from './common/ToastContext'
import { CASINO_NAME } from './constants'
import { useUserContext } from './craps/context/UserContext'
import { LobbyTableCard } from './lobby/LobbyTableCard'
import type { GameLobbyTile } from './types'

const GAMES: GameLobbyTile[] = [
  {
    game: 'blackjack',
    title: 'BLACK JACK',
    status: '1 table • live',
    actionLabel: 'Play Black Jack',
    path: '/blackjack',
  },
  {
    game: 'craps',
    title: 'CRAPS',
    status: 'Open table',
    actionLabel: 'Play Craps',
    path: '/craps',
  },
  {
    game: 'roulette',
    title: 'ROULETTE',
    status: 'European • single zero',
    actionLabel: 'Play Roulette',
    path: '/roulette',
  },
  {
    game: 'slots',
    title: 'SLOTS',
    status: 'Classic 3 reel',
    actionLabel: 'Play Slots',
    path: '/slots',
  },
]

export default function Home() {
  const router = useRouter()
  const toast = useToast()
  const { setMoney } = useUserContext()
  const [initialMoney, setInitialMoney] = useState<number | ''>('')

  const startGame = (path: string) => {
    if (
      initialMoney === '' ||
      !Number.isFinite(initialMoney) ||
      initialMoney <= 0
    ) {
      toast.error('Please enter a valid amount of money')
      return
    }
    setMoney(initialMoney)
    router.push(path)
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-5 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <div>
          <div className="text-2xl font-bold uppercase tracking-[.35em]">
            {CASINO_NAME} Casino
          </div>
          <div className="mt-1 text-xs uppercase tracking-[.35em] text-red-300">
            Game lobby
          </div>
        </div>
        <div className="rounded-full border border-red-300/50 bg-zinc-950 px-5 py-2 text-right">
          <div className="text-[10px] font-semibold uppercase tracking-[.25em] text-zinc-400">
            Starting balance
          </div>
          <div className="font-bold text-red-300">
            ${initialMoney === '' ? '—' : initialMoney.toLocaleString()}
          </div>
        </div>
      </header>

      <nav className="mx-auto mt-8 flex max-w-6xl items-center gap-8 border-b border-white/15 pb-4 text-sm">
        <span className="border-b-2 border-red-500 pb-4 font-bold">Tables</span>
        <span className="text-zinc-400">Featured</span>
        <span className="text-zinc-400">Low stakes</span>
      </nav>

      <section className="mx-auto mt-8 max-w-6xl">
        <div className="mb-6 flex max-w-sm items-end gap-3">
          <Input
            type="number"
            min="1"
            placeholder="Enter starting money"
            onChange={(event) => {
              const value = event.currentTarget.value
              setInitialMoney(value === '' ? '' : Number(value))
            }}
            value={initialMoney}
          >
            Starting Money
          </Input>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {GAMES.map((game) => (
            <LobbyTableCard key={game.game} {...game} onPlay={startGame} />
          ))}
        </div>
      </section>
    </main>
  )
}
