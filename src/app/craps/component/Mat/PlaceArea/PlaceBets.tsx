import { FC } from 'react'

import { PLACE_BETS_TYPE } from '@/app/craps/bets'
import { useCrapsContext } from '@/app/craps/context/CrapsBetsContext'

import { Chip } from '../../../../common/Chip'
import { Droppable } from '../../../../common/DragAndDrop/Droppable'
import { useUserContext } from '../../../context/UserContext'

interface NumberProps {
  number: PLACE_BETS_TYPE
  isPoint: boolean
}
export const PlaceBet: FC<NumberProps> = ({ number, isPoint }) => {
  const { setMoney } = useUserContext()
  const { bets } = useCrapsContext()
  const removeBet = () => {
    bets[`setPlace${number}`](null)
    setMoney((money) => money + (bets[`place${number}`] ?? 0))
  }

  return (
    <div className="flex h-full min-h-28 flex-col items-center overflow-hidden rounded-xl border border-white/30 bg-zinc-950/25 text-white">
      <div className="flex h-7 w-full items-center justify-center border-b border-white/20 bg-zinc-950/20">
        <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-red-200">
          Place
        </span>
      </div>
      <div
        className={[
          'relative flex w-full flex-1 items-center justify-center text-3xl font-black tabular-nums',
          isPoint ? 'bg-red-600/30 text-white' : 'text-zinc-100',
        ].join(' ')}
      >
        <span className="drop-shadow">{number}</span>
        {isPoint && (
          <div className="absolute left-1/2 top-1 -translate-x-1/2 rounded-full border border-red-200 bg-red-600 px-2 py-0.5 text-[8px] font-black uppercase tracking-[0.16em] text-white shadow">
            On
          </div>
        )}
      </div>
      <Droppable id={`setPlace${number}`}>
        <div className="relative h-10 w-full border-t border-white/20 bg-zinc-950/15">
          <Chip bet={bets[`place${number}`]} removeBet={removeBet} />
        </div>
      </Droppable>
    </div>
  )
}
