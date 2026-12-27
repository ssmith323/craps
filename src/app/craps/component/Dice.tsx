import { FC, use } from 'react'

import { GameContext } from '../GameContext'

interface DiceProps {
  num: number
}

const pipPositions: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [
    [24, 24],
    [76, 76],
  ],
  3: [
    [24, 24],
    [50, 50],
    [76, 76],
  ],
  4: [
    [24, 24],
    [76, 24],
    [24, 76],
    [76, 76],
  ],
  5: [
    [24, 24],
    [76, 24],
    [50, 50],
    [24, 76],
    [76, 76],
  ],
  6: [
    [24, 24],
    [76, 24],
    [24, 50],
    [76, 50],
    [24, 76],
    [76, 76],
  ],
}

const Dice: FC<DiceProps> = ({ num }) => {
  if (!pipPositions[num]) {
    return (
      <div className="h-[100px] w-[100px] animate-pulse rounded-[18px] border-2 border-zinc-700 bg-zinc-100" />
    )
  }

  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      role="img"
      aria-label={`Die showing ${num}`}
    >
      <rect
        x="6"
        y="6"
        width="82"
        height="82"
        rx="16"
        fill="#fafafa"
        stroke="#d4d4d8"
        strokeWidth="2"
      />
      {pipPositions[num].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="8" fill="#dc2626" />
      ))}
    </svg>
  )
}

export const Dices = () => {
  const { die1, die2 } = use(GameContext)

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/20 px-3 py-2">
      <div className="h-16 w-16 [&_svg]:h-full [&_svg]:w-full">
        <Dice num={die1} />
      </div>
      <div className="h-16 w-16 [&_svg]:h-full [&_svg]:w-full">
        <Dice num={die2} />
      </div>
    </div>
  )
}
