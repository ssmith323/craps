import { use, useState } from 'react'

import { Button } from '../../common/Button'
import { Drawer } from '../../common/Drawer'
import { HistoryContext } from '../context/HistoryContext'

const cellStyle = 'px-2'
export const History = () => {
  const { rolls } = use(HistoryContext)
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="rounded-full border border-white/25 bg-zinc-950/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white hover:border-red-300/60 hover:bg-red-950/50"
      >
        History
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)}>
        <div className="min-h-dvh bg-[linear-gradient(145deg,#18181b_0%,#09090b_55%,#310d16_100%)]">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-red-300/20 bg-zinc-950/95 px-6 py-5 backdrop-blur">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-300">
                Table 01
              </p>
              <h1 className="mt-1 text-2xl font-black uppercase tracking-[0.12em] text-white">
                Roll History
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xl leading-none text-zinc-300 hover:border-red-300/60 hover:text-white"
              aria-label="Close history"
            >
              ×
            </button>
          </div>

          {rolls.length === 0 ? (
            <div className="mx-6 mt-6 rounded-2xl border border-dashed border-white/20 bg-white/5 px-5 py-10 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-300">
                No rolls yet
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                Completed rolls will appear here.
              </p>
            </div>
          ) : (
            <div className="p-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/20">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/15 text-[9px] uppercase tracking-[0.16em] text-red-200">
                      <th className={`${cellStyle} py-3`}>Shooter</th>
                      <th className={`${cellStyle} py-3`}>Roll</th>
                      <th className={`${cellStyle} py-3`}>Bet</th>
                      <th className={`${cellStyle} py-3`}>Win</th>
                      <th className={`${cellStyle} py-3`}>Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rolls.map((roll) => (
                      <tr
                        key={roll.id}
                        className="border-b border-white/10 text-sm tabular-nums last:border-0"
                      >
                        <td className={`${cellStyle} py-3 text-zinc-400`}>
                          {roll.shooter}
                        </td>
                        <td className={`${cellStyle} py-3 font-black text-white`}>
                          {roll.roll}
                        </td>
                        <td className={`${cellStyle} py-3 text-zinc-300`}>
                          ${roll.bet}
                        </td>
                        <td className={`${cellStyle} py-3 text-emerald-300`}>
                          ${roll.winnings}
                        </td>
                        <td className={`${cellStyle} py-3 text-red-300`}>
                          ${roll.losing}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </Drawer>
    </>
  )
}
