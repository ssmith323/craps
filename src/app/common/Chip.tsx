import { FC } from 'react'

import { CASINO_NAME } from '../constants'

interface ChipProps {
  bet: number | null
  removeBet?: () => void
}

export const Chip: FC<ChipProps> = ({ bet, removeBet }) => {
  const image =
    bet !== null && bet >= 500
      ? '/chips/redline-chip-500.svg'
      : bet !== null && bet >= 100
        ? '/chips/redline-chip-100.svg'
        : bet !== null && bet >= 25
          ? '/chips/redline-chip-25.svg'
          : bet !== null && bet >= 5
            ? '/chips/redline-chip-5.svg'
            : '/chips/redline-chip-1.svg'

  return (
    bet &&
    bet > 0 && (
      <button
        className="absolute right-0 top-0 h-12 w-12"
        onClick={removeBet}
        aria-label={`Bet ${bet}`}
      >
        <img
          src={image}
          alt=""
          draggable={false}
          className="h-full w-full drop-shadow-[0_5px_5px_rgba(0,0,0,.55)]"
        />
        <span className="absolute inset-0 flex flex-col items-center justify-center text-white drop-shadow">
          <span className="text-xs font-black leading-none">{bet}</span>
          <span className="mt-0.5 text-[5px] font-bold uppercase leading-none tracking-[.12em]">
            {CASINO_NAME}
          </span>
        </span>
      </button>
    )
  )
}
