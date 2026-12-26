'use client'

import { usePathname, useRouter } from 'next/navigation'

export const TableSwitcher = () => {
  const pathname = usePathname()
  const router = useRouter()
  const currentTable = pathname?.startsWith('/blackjack')
    ? '/blackjack'
    : pathname?.startsWith('/roulette')
      ? '/roulette'
      : pathname?.startsWith('/slots')
        ? '/slots'
        : '/craps'

  return (
    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
      Table
      <select
        aria-label="Switch table"
        value={currentTable}
        onChange={(event) => router.push(event.currentTarget.value)}
        className="rounded-full border border-white/20 bg-zinc-900 px-3 py-2 text-sm font-bold normal-case tracking-normal text-white"
      >
        <option value="/blackjack">Black Jack</option>
        <option value="/craps">Craps</option>
        <option value="/roulette">Roulette</option>
        <option value="/slots">Slots</option>
      </select>
    </label>
  )
}

export default TableSwitcher
