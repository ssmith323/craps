import { FC } from 'react'

import { useCrapsContext } from '@/app/craps/context/CrapsBetsContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { Chip } from '../../../../common/Chip'
import { Droppable } from '../../../../common/DragAndDrop/Droppable'

interface HardwayProps {
  hardway: 4 | 6 | 8 | 10
}

export const Hardway: FC<HardwayProps> = ({ hardway }) => {
  const { setMoney } = useUserContext()
  const { bets } = useCrapsContext()

  const hardwayBet = {
    4: bets.hard4,
    6: bets.hard6,
    8: bets.hard8,
    10: bets.hard10,
  }[hardway]

  const clearHardway = {
    4: bets.setHard4,
    6: bets.setHard6,
    8: bets.setHard8,
    10: bets.setHard10,
  }[hardway]

  const removeBet = () => {
    clearHardway(null)
    setMoney((money) => money + (hardwayBet ?? 0))
  }

  return (
    <Droppable id={`setHard${hardway}`}>
      <div className="relative flex min-h-24 flex-col items-center justify-center rounded-xl border border-white/30 bg-zinc-950/25 px-2 py-3 shadow-[inset_0_0_14px_rgba(0,0,0,.18)]">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-200">
          Hard
        </div>
        <div className="text-3xl font-black tabular-nums text-white drop-shadow">
          {hardway}
        </div>
        <div className="mt-1 h-px w-8 bg-red-300/50" />
        <Chip bet={hardwayBet} removeBet={removeBet} />
      </div>
    </Droppable>
  )
}
