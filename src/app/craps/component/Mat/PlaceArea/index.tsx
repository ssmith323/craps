import { use } from 'react'

import { PLACE_NUMBERS } from '../../../bets'
import { GameContext } from '../../../GameContext'
import { PlaceBet } from './PlaceBets'

export const Place = () => {
  const { point } = use(GameContext)
  return (
    <div className="grid h-full grid-cols-6 gap-1 rounded-2xl border border-white/40 bg-zinc-950/20 p-2 shadow-[inset_0_0_24px_rgba(0,0,0,.25)]">
      {PLACE_NUMBERS.map((num) => (
        <PlaceBet key={num} number={num} isPoint={point === num} />
      ))}
    </div>
  )
}
