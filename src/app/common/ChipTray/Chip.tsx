import { CASINO_NAME } from '../../constants'
import { Draggable } from '../DragAndDrop/Draggable'

export interface IChip {
  value: number
  image: string
}

interface ChipProps {
  chip: IChip
}

export const Chip = ({ chip }: ChipProps) => {
  return (
    <Draggable id={chip.value.toString()}>
      <div
        className="relative h-12 w-12"
        aria-label={`${chip.value} chip`}
      >
        <img
          src={chip.image}
          alt=""
          draggable={false}
          className="h-full w-full drop-shadow-[0_5px_5px_rgba(0,0,0,.55)]"
        />
        <span className="absolute inset-0 flex flex-col items-center justify-center text-white drop-shadow">
          <span className="text-xs font-black leading-none">{chip.value}</span>
          <span className="mt-0.5 text-[5px] font-bold uppercase leading-none tracking-[.12em]">
            {CASINO_NAME}
          </span>
        </span>
      </div>
    </Draggable>
  )
}
