'use client'

import { ReactNode } from 'react'

import { useUserContext } from '../craps/context/UserContext'

type GameActionBarProps = {
  actions: ReactNode
}

export const GameActionBar = ({ actions }: GameActionBarProps) => {
  const { money } = useUserContext()

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex min-h-20 items-center justify-between gap-4 border-t border-white/20 bg-zinc-950/95 px-6 py-3 text-white shadow-2xl backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-sm font-bold">
          $
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Player balance
          </div>
          <div className="text-lg font-bold text-red-300">
            ${money.toLocaleString()}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 [&_button]:min-w-24 [&_button]:rounded-full [&_button]:border-red-400 [&_button]:bg-red-600 [&_button]:px-5 [&_button]:py-2 [&_button]:font-bold [&_button]:text-white [&_button]:disabled:bg-zinc-700">
        {actions}
      </div>
    </div>
  )
}
