'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Button } from './common/Button'
import { Input } from './common/Input'
import { useToast } from './common/ToastContext'
import { CASINO_NAME } from './constants'
import { useUserContext } from './craps/context/UserContext'

const TablePreview = ({ game }: { game: 'blackjack' | 'craps' }) => {
  if (game === 'blackjack') {
    return (
      <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#275e50] to-[#102d29]">
        <div className="absolute inset-x-0 bottom-8 h-20 -skew-x-6 rounded-[50%] border border-red-100/20" />
        <div className="absolute left-[38%] top-16 h-28 w-20 rotate-[-4deg] rounded-lg border-2 border-zinc-200 bg-white shadow-xl">
          <span className="absolute left-2 top-1 text-xl font-bold text-red-600">
            A♥
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-5xl text-red-600">
            ♥
          </span>
        </div>
        <div className="absolute left-[52%] top-16 h-28 w-20 rotate-[5deg] rounded-lg border-2 border-zinc-200 bg-white shadow-xl">
          <span className="absolute left-2 top-1 text-xl font-bold text-zinc-950">
            K♠
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-5xl text-zinc-950">
            ♠
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d3a] to-[#102d29]">
      <div className="absolute inset-x-0 bottom-10 h-28 skew-x-[-8deg] rounded-[50%] border border-red-100/20" />
      <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/35 bg-zinc-950/25 px-8 py-5 text-center">
        <div className="text-xl font-bold tracking-[.25em] text-white">
          PASS LINE
        </div>
        <div className="mt-2 text-xs tracking-[.18em] text-red-100">
          COME OUT • POINT
        </div>
      </div>
    </div>
  )
}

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

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-[28px] border border-white/15 bg-zinc-950 p-5">
            <TablePreview game="blackjack" />
            <div className="pt-5">
              <h2 className="text-2xl font-bold">BLACK JACK</h2>
              <p className="mt-1 text-xs uppercase tracking-[.3em] text-red-300">
                1 table • live
              </p>
              <Button
                className="mt-5 w-full rounded-full border-red-400 bg-red-600 px-5 py-3 font-bold text-white"
                onClick={() => startGame('/blackjack')}
              >
                Play Black Jack
              </Button>
            </div>
          </article>

          <article className="rounded-[28px] border border-white/15 bg-zinc-950 p-5">
            <TablePreview game="craps" />
            <div className="pt-5">
              <h2 className="text-2xl font-bold">CRAPS</h2>
              <p className="mt-1 text-xs uppercase tracking-[.3em] text-red-300">
                Open table
              </p>
              <Button
                className="mt-5 w-full rounded-full border-red-400 bg-red-600 px-5 py-3 font-bold text-white"
                onClick={() => startGame('/craps')}
              >
                Play Craps
              </Button>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
