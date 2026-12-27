import { DndContext, DragEndEvent } from '@dnd-kit/core'

import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { ChipTray } from '../../../common/ChipTray'
import { useCrapsContext } from '../../context/CrapsBetsContext'
import { Actions } from '../Actions'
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
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] border-4 border-zinc-900 bg-[#0b3027] p-3 shadow-[0_28px_80px_rgba(0,0,0,.65)] ring-1 ring-red-200/20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-red-500/35 via-red-900/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/10" />

        <div className="relative grid grid-cols-12 gap-2 p-2">
          <section className="col-span-9">
            <Place />
          </section>
          <section className="col-span-3 row-span-3">
            <Hardways />
          </section>
          <section className="col-span-9">
            <FieldBets />
          </section>
          {/* <section className="col-span-9">
            <ComeBets />
          </section> */}
          <section className="col-span-12">
            <PassLine />
          </section>
        </div>

        <ChipTray />
        <Actions />
      </div>
    </DndContext>
  )
}
