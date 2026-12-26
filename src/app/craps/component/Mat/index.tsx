import { DndContext, DragEndEvent } from '@dnd-kit/core'

import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { ChipTray } from '../../../common/ChipTray'
import { useCrapsContext } from '../../context/CrapsBetsContext'
import { Dices } from '../Dice'
import { ComeBets } from './ComeBets'
import { FieldBets } from './FieldBets'
import { Hardways } from './Hardways'
import { PassLine } from './PassLine'
import { Place } from './PlaceArea'

export const Mat = () => {
  const { money, setMoney } = useUserContext()
  const { bets } = useCrapsContext()
  const toast = useToast()

  const handleDrag = (event: DragEndEvent) => {
    const num = parseInt(String(event.active.id ?? '0'), 10)
    const droppableId = event.collisions?.[0]?.id
    if (money >= num) {
      const setters = bets as unknown as Record<
        string,
        (update: (value: number | null) => number | null) => void
      >
      if (droppableId && setters[String(droppableId)]) {
        setters[String(droppableId)]((field) => (field ?? 0) + num)
        setMoney((money) => money - num)
        toast.success('Nice bet!')
      } else {
        toast.error('Not valid bet')
      }
    } else {
      toast.error('Not enough money to place the bet')
    }
  }

  return (
    <DndContext onDragEnd={handleDrag}>
      <div className="bg-green-900 border-2 p-4 rounded-xl relative">
        <div className="grid grid-cols-3 grid-rows-4 gap-1">
          <div className="col-span-2">
            <Place />
          </div>
          <div className="col-span-2 col-start-1 row-start-2">
            <FieldBets />
          </div>
          <div className="row-span-2 col-start-3 row-start-1">
            <Hardways />
          </div>
          <div className="col-span-3 row-start-3">
            <PassLine />
          </div>
          <div className="col-span-3 row-start-4">
            <ComeBets />
          </div>
        </div>

        <ChipTray />
        <Dices />
      </div>
    </DndContext>
  )
}
