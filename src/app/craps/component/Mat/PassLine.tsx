import { use } from 'react'

import { useToast } from '@/app/common/ToastContext'

import { Chip } from '../../../common/Chip'
import { Droppable } from '../../../common/DragAndDrop/Droppable'
import { useCrapsContext } from '../../context/CrapsBetsContext'
import { useUserContext } from '../../context/UserContext'
import { GameContext } from '../../GameContext'

export const PassLine = () => {
  const { setMoney } = useUserContext()
  const {
    bets: { pass, setPass, odds, setOdds },
  } = useCrapsContext()
  const { point } = use(GameContext)
  const toast = useToast()

  const removeBet = () => {
    if (!point) {
      setPass(null)
      setMoney((money) => money + (pass ?? 0))
    } else {
      toast.error('Cannot remove pass line bet after point is set')
    }
  }

  const removeOdds = () => {
    setOdds(null)
    setMoney((money) => money + (odds ?? 0))
  }

  return (
    <Droppable id={!point ? 'setPass' : 'setOdds'}>
      <div className="relative min-h-20 overflow-hidden rounded-2xl border border-white/40 bg-zinc-950/20 px-5 py-3 shadow-[inset_0_0_24px_rgba(0,0,0,.25)]">
        <div className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-white/20" />
        <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-5">
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-red-200">
              Come out
            </p>
            <p className="text-xs text-zinc-300">7 or 11 wins • 2, 3, 12 craps</p>
          </div>

          <div className="relative flex h-14 min-w-44 items-center justify-center rounded-xl border border-white/35 bg-zinc-950/25 px-8">
            <h3 className="text-base font-black uppercase tracking-[0.32em] text-white drop-shadow">
              Pass Line
            </h3>
            <Chip bet={pass} removeBet={removeBet} />
          </div>

          <div className="relative flex h-14 items-center rounded-xl border border-red-300/35 bg-red-950/20 px-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-red-200">
                Odds
              </p>
              <p className="text-xs text-zinc-300">
                {point ? `On ${point}` : 'Available after point'}
              </p>
            </div>
            <Chip bet={odds} removeBet={removeOdds} />
          </div>
        </div>
      </div>
    </Droppable>
  )
}
