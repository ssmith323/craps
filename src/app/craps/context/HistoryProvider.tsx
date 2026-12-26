import { FC, PropsWithChildren, useState } from 'react'

import { HistoryContext, IRoll } from './HistoryContext'

export const HistoryProvider: FC<PropsWithChildren> = ({ children }) => {
  const [rolls, setRolls] = useState<IRoll[]>([])

  const addRoll = (roll: Omit<IRoll, 'id'>) =>
    setRolls((rolls) => [
      ...rolls,
      { ...roll, id: `${roll.shooter}-${roll.roll}-${rolls.length}` },
    ])

  return (
    <HistoryContext value={{ rolls, addRoll }}>
      {children}
    </HistoryContext>
  )
}
