import { FC } from 'react'

import { Dices } from '../Dice'
import { History } from '../History'
import { AllHardwaysButton } from './AllHardwaysButton'
import { AllPlaceBetsButton } from './AllPlaceBetsButton'

export const Actions: FC = () => {
  return (
    <div className="relative z-20 mt-3 flex items-end justify-between gap-3 rounded-2xl border border-white/20 bg-zinc-950/55 px-4 py-3 backdrop-blur">
      <div className="flex items-end gap-3">
        <div className="pb-1">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-red-200">
            Bulk bets
          </h3>
        </div>
        <AllHardwaysButton />
        <AllPlaceBetsButton />
      </div>
      <div className="flex items-center gap-3">
        <Dices />
        <History />
      </div>
    </div>
  )
}
