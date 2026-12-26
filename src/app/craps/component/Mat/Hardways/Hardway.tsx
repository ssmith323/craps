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
      <div className="relative flex flex-col m-2 p-1 border border-white space-y-1 grow items-center">
        <div className="text-lg p-4">{hardway}</div>
        <Chip bet={hardwayBet} removeBet={removeBet} />
      </div>
    </Droppable>
  )
}
