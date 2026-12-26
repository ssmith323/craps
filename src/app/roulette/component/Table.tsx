'use client'

import { Button } from '@/app/common/Button'
import { GameActionBar } from '@/app/common/GameActionBar'
import TableSwitcher from '@/app/common/TableSwitcher'
import { CASINO_NAME } from '@/app/constants'

import { useRouletteContext } from '../context/RouletteContext'
import { POCKETS } from '../pockets'

const CHIPS = [1, 5, 25, 100, 500]

const red = (number: number) =>
  POCKETS.find((pocket) => pocket.number === number)?.color === 'red'

const pocketStyle = (number: number) =>
  number === 0
    ? 'bg-green-600'
    : red(number)
      ? 'bg-red-600'
      : 'bg-zinc-950'

type RouletteBetTargetProps = {
  betKey: string
  label: string
  pockets: number[]
  payout: number
  className: string
  amount?: number
  gameState: string
  placeBet: (
    key: string,
    label: string,
    pockets: number[],
    payout: number,
  ) => void
  children: React.ReactNode
}

const RouletteBetTarget = ({
  betKey,
  label,
  pockets,
  payout,
  className,
  amount,
  gameState,
  placeBet,
  children,
}: RouletteBetTargetProps) => (
  <button
    aria-label={`${label}${amount ? `, $${amount} bet` : ''}`}
    disabled={gameState !== 'betting'}
    onClick={() => placeBet(betKey, label, pockets, payout)}
    className={`relative border border-white/35 font-bold disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
  >
    {children}
    {amount ? (
      <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-red-600 text-[10px] text-white shadow">
        {amount}
      </span>
    ) : null}
  </button>
)

export default function Table() {
  const {
    bets,
    selectedChip,
    setSelectedChip,
    gameState,
    winningPocket,
    history,
    placeBet,
    clearBets,
    spin,
  } = useRouletteContext()

  const betAmount = (key: string) =>
    bets.find((bet) => bet.key === key)?.amount

  const numberRows = [3, 2, 1].map((row) =>
    Array.from({ length: 12 }, (_, index) => row + index * 3),
  )

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] pb-24 text-white">
      <header className="flex items-start justify-between px-6 pt-5">
        <div>
          <div className="text-xl font-bold uppercase tracking-[.35em]">
            {CASINO_NAME} Casino
          </div>
          <div className="mt-1 text-xs uppercase tracking-[.35em] text-red-300">
            Roulette / Table 01
          </div>
        </div>
        <TableSwitcher />
      </header>

      <section className="mx-auto mt-3 max-w-6xl">
        <div className="flex items-center justify-center gap-8">
          <div
            className={`relative h-52 w-52 rounded-full border-[10px] border-zinc-800 bg-[conic-gradient(#dc2626_0_10%,#18181b_10%_20%,#dc2626_20%_30%,#18181b_30%_40%,#16a34a_40%_45%,#dc2626_45%_55%,#18181b_55%_65%,#dc2626_65%_75%,#18181b_75%_85%,#dc2626_85%_95%,#18181b_95%)] shadow-[0_20px_50px_rgba(0,0,0,.7)] ${
              gameState === 'spinning' ? 'animate-spin' : ''
            }`}
            aria-label={
              winningPocket === null
                ? 'Roulette wheel'
                : `Winning pocket ${winningPocket}`
            }
          >
            <div className="absolute inset-10 flex items-center justify-center rounded-full border-4 border-zinc-700 bg-zinc-100 text-5xl font-bold text-zinc-950">
              {winningPocket ?? '•'}
            </div>
          </div>
          <div className="w-40">
            <div className="text-xs uppercase tracking-[.3em] text-zinc-400">
              Last results
            </div>
            <div className="mt-2 flex min-h-9 flex-wrap gap-1">
              {history.map((number, index) => (
                <span
                  key={`${number}-${index}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${pocketStyle(number)}`}
                >
                  {number}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-5 rounded-[28px] border-4 border-zinc-700 bg-zinc-950 p-4 shadow-2xl">
          <div className="grid grid-cols-[52px_repeat(12,minmax(34px,1fr))] gap-1">
            <RouletteBetTarget
              betKey="straight-0"
              label="Straight 0"
              pockets={[0]}
              payout={35}
              amount={betAmount('straight-0')}
              gameState={gameState}
              placeBet={placeBet}
              className="row-span-3 h-full min-h-32 bg-green-600"
            >
              0
            </RouletteBetTarget>

            {numberRows.map((row, rowIndex) =>
              row.map((number) => (
                <RouletteBetTarget
                  key={`${rowIndex}-${number}`}
                  betKey={`straight-${number}`}
                  label={`Straight ${number}`}
                  pockets={[number]}
                  payout={35}
                  amount={betAmount(`straight-${number}`)}
                  gameState={gameState}
                  placeBet={placeBet}
                  className={`h-11 ${pocketStyle(number)} text-white`}
                >
                  {number}
                </RouletteBetTarget>
              )),
            )}

            {([1, 2, 3] as const).map((column) => (
              <RouletteBetTarget
                key={`column-${column}`}
                betKey={`column-${column}`}
                label={`Column ${column}`}
                pockets={POCKETS.filter(
                  (pocket) => pocket.column === column,
                ).map((pocket) => pocket.number)}
                payout={2}
                amount={betAmount(`column-${column}`)}
                gameState={gameState}
                placeBet={placeBet}
                className="col-span-1 h-12 bg-zinc-900"
              >
                2:1
              </RouletteBetTarget>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1">
            {([1, 2, 3] as const).map((dozen) => (
              <RouletteBetTarget
                key={`dozen-${dozen}`}
                betKey={`dozen-${dozen}`}
                label={`${dozen === 1 ? '1st' : dozen === 2 ? '2nd' : '3rd'} dozen`}
                pockets={POCKETS.filter(
                  (pocket) => pocket.dozen === dozen,
                ).map((pocket) => pocket.number)}
                payout={2}
                amount={betAmount(`dozen-${dozen}`)}
                gameState={gameState}
                placeBet={placeBet}
                className="h-12 bg-zinc-900"
              >
                {dozen === 1 ? '1–12' : dozen === 2 ? '13–24' : '25–36'}
              </RouletteBetTarget>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-6 gap-1">
            {[
              {
                key: 'low',
                label: 'Low 1–18',
                pockets: Array.from({ length: 18 }, (_, i) => i + 1),
              },
              {
                key: 'even',
                label: 'Even',
                pockets: Array.from({ length: 18 }, (_, i) => (i + 1) * 2),
              },
              {
                key: 'red',
                label: 'Red',
                pockets: POCKETS.filter((pocket) => pocket.color === 'red').map(
                  (pocket) => pocket.number,
                ),
              },
              {
                key: 'black',
                label: 'Black',
                pockets: POCKETS.filter(
                  (pocket) => pocket.color === 'black',
                ).map((pocket) => pocket.number),
              },
              {
                key: 'odd',
                label: 'Odd',
                pockets: Array.from({ length: 18 }, (_, i) => i * 2 + 1),
              },
              {
                key: 'high',
                label: 'High 19–36',
                pockets: Array.from({ length: 18 }, (_, i) => i + 19),
              },
            ].map((target) => (
              <RouletteBetTarget
                key={target.key}
                betKey={target.key}
                label={target.label}
                pockets={target.pockets}
                payout={1}
                amount={betAmount(target.key)}
                gameState={gameState}
                placeBet={placeBet}
                className="h-12 bg-zinc-900"
              >
                {target.label}
              </RouletteBetTarget>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                aria-label={`${chip} chip`}
                onClick={() => setSelectedChip(chip)}
                className={`h-12 w-12 rounded-full border-4 border-white/70 text-xs font-bold ${
                  selectedChip === chip ? 'bg-red-600' : 'bg-zinc-700'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="text-sm text-zinc-400">
            Selected chip <span className="font-bold text-white">${selectedChip}</span>
          </div>
        </div>
      </section>

      <GameActionBar
        actions={
          <>
            <Button onClick={clearBets} disabled={bets.length === 0 || gameState !== 'betting'}>
              Clear bets
            </Button>
            <Button
              onClick={spin}
              disabled={bets.length === 0 || gameState !== 'betting'}
            >
              Spin
            </Button>
          </>
        }
      />
    </main>
  )
}
