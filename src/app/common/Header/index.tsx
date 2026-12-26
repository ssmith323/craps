import { CASINO_NAME } from '@/app/constants'

import { TableSwitcher } from '../TableSwitcher'

type HeaderProps = {
  tableName?: string
  gameName?: string
}

export const Header = ({ tableName, gameName }: HeaderProps) => {
  return (
    <header className="col-span-3 flex items-start justify-between px-6 pt-5">
      <div>
        <div className="text-xl font-bold uppercase tracking-[.35em]">
          {CASINO_NAME} Casino
        </div>
        <div className="mt-1 text-xs uppercase tracking-[.35em] text-red-300">
          {gameName} / {tableName}
        </div>
      </div>
      <TableSwitcher />
    </header>
  )
}
