import { use } from 'react'

import { PLACE_NUMBERS } from '../../../bets'
import { GameContext } from '../../../GameContext'
import { PlaceBet } from './PlaceBets'

export const Place = () => {
  const { point } = use(GameContext)
  return (
    <div className="h-full grid grid-cols-6 gap-0">
      {PLACE_NUMBERS.map((num) => (
        <PlaceBet key={num} number={num} isPoint={point === num} />
      ))}
    </div>
  )
}
