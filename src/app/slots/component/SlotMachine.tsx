'use client'

import { Button } from '@/app/common/Button'
import { GameActionBar } from '@/app/common/GameActionBar'
import { TableSwitcher } from '@/app/common/TableSwitcher'
import { CASINO_NAME } from '@/app/constants'

import { useSlotContext } from '../context/SlotContext'
import { COIN_COUNTS, DENOMINATIONS, SYMBOL_LABELS } from '../slots'

export const SlotMachine = () => {
  const {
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
  } = useSlotContext()

  const busy = gameState === 'spinning' || gameState === 'evaluating'

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] pb-24 text-white">
      <header className="flex items-start justify-between px-6 pt-5">
        <div>
          <div className="text-xl font-bold uppercase tracking-[.35em]">
            {CASINO_NAME} Casino
          </div>
          <div className="mt-1 text-xs uppercase tracking-[.35em] text-red-300">
            Slots / Table 01
          </div>
        </div>
        <TableSwitcher />
      </header>

      <section className="mx-auto mt-4 grid max-w-6xl grid-cols-[1fr_260px] gap-5">
        <div className="rounded-[42px] border-4 border-zinc-600 bg-gradient-to-b from-zinc-800 to-zinc-950 p-8 shadow-[0_28px_70px_rgba(0,0,0,.7)]">
          <div className="text-center text-sm font-bold uppercase tracking-[.35em] text-red-200">
            3 Reel Classic
          </div>
          <div className="mt-4 flex gap-3 rounded-3xl border-4 border-red-500 bg-black p-5">
            {symbols.map((symbol, index) => (
              <div
                key={index}
                className={`flex h-44 flex-1 items-center justify-center rounded-xl border-2 border-zinc-400 bg-zinc-100 text-4xl font-black ${
                  symbol === 'cherry' ? 'text-red-600' : 'text-zinc-950'
                } ${gameState === 'spinning' ? 'animate-pulse' : ''}`}
              >
                {SYMBOL_LABELS[symbol]}
              </div>
            ))}
          </div>

          <div className="-mt-24 h-1 translate-y-24 bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,.9)]" />

          <div className="mt-28 min-h-16 rounded-xl border border-white/20 bg-zinc-950 px-4 py-3 text-center">
            <div className="text-xs uppercase tracking-[.25em] text-zinc-400">
              {gameState === 'spinning'
                ? 'Spinning'
                : gameState === 'evaluating'
                  ? 'Evaluating'
                  : lastResult
                    ? lastResult.rule === 'loss'
                      ? 'No win'
                      : `${lastResult.rule.replaceAll('-', ' ')} — $${lastResult.returnedAmount}`
                    : 'Place bet'}
            </div>
            {lastResult && gameState !== 'spinning' && (
              <div className="mt-1 text-sm text-red-200">
                Wager ${lastResult.wager} • Net payout {lastResult.netPayout}x
              </div>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <fieldset>
              <legend className="mb-2 text-xs uppercase tracking-[.25em] text-zinc-400">
                Denomination
              </legend>
              <div className="flex gap-2">
                {DENOMINATIONS.map((value) => (
                  <button
                    key={value}
                    aria-label={`$${value} denomination`}
                    disabled={busy}
                    onClick={() => setDenomination(value)}
                    className={`h-12 w-12 rounded-full border-2 border-white/60 font-bold ${
                      denomination === value ? 'bg-red-600' : 'bg-zinc-700'
                    }`}
                  >
                    ${value}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-xs uppercase tracking-[.25em] text-zinc-400">
                Coins
              </legend>
              <div className="flex gap-2">
                {COIN_COUNTS.map((count) => (
                  <button
                    key={count}
                    aria-label={`${count} coins`}
                    disabled={busy}
                    onClick={() => setCoinCount(count)}
                    className={`h-12 w-12 rounded-full border-2 border-white/60 font-bold ${
                      coinCount === count ? 'bg-red-600' : 'bg-zinc-700'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm text-zinc-400">
              Wager <strong className="text-white">${wager}</strong>
            </span>
            <Button onClick={spin} disabled={busy}>
              {busy ? 'Spinning' : 'Spin'}
            </Button>
          </div>
        </div>

        <aside className="rounded-[24px] border border-white/20 bg-zinc-950 p-5">
          <h2 className="text-lg font-bold">Paytable</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Three 7s</span>
              <strong>50x</strong>
            </div>
            <div className="flex justify-between">
              <span>Three bars</span>
              <strong>20x</strong>
            </div>
            <div className="flex justify-between">
              <span>Three bells</span>
              <strong>10x</strong>
            </div>
            <div className="flex justify-between">
              <span>Three cherries</span>
              <strong>10x</strong>
            </div>
            <div className="flex justify-between">
              <span>Two cherries</span>
              <strong>5x</strong>
            </div>
            <div className="flex justify-between">
              <span>One cherry</span>
              <strong>2x</strong>
            </div>
          </div>
          <p className="mt-4 text-xs text-zinc-400">
            3 coins increase wager; no separate jackpot.
          </p>

          <h2 className="mt-6 text-lg font-bold">Recent spins</h2>
          <div className="mt-3 space-y-2">
            {history.map((result, index) => (
              <div
                key={`${result.rule}-${index}`}
                className="rounded border border-white/10 p-2 text-xs"
              >
                <div>
                  {result.symbols
                    .map((symbol) => SYMBOL_LABELS[symbol])
                    .join(' • ')}
                </div>
                <div className="mt-1 text-zinc-400">
                  ${result.wager} • {result.rule}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <GameActionBar
        actions={
          <Button onClick={spin} disabled={busy}>
            Spin
          </Button>
        }
      />
    </main>
  )
}
