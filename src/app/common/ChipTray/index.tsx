import { useUserContext } from '@/app/craps/context/UserContext'

import { Chip, IChip } from './Chip'

const TRAY: IChip[] = [
  { value: 1, image: '/chips/redline-chip-1.svg' },
  { value: 5, image: '/chips/redline-chip-5.svg' },
  { value: 25, image: '/chips/redline-chip-25.svg' },
  { value: 100, image: '/chips/redline-chip-100.svg' },
  { value: 500, image: '/chips/redline-chip-500.svg' },
]

export const ChipTray = () => {
  const { money } = useUserContext()
  return (
    <div className="flex gap-2">
      {TRAY.filter(({ value }) => value <= money).map((chip) => (
        <Chip key={chip.value} chip={chip} />
      ))}
    </div>
  )
}
