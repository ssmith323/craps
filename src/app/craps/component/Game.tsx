import { use, useEffect, useState } from 'react'

import { Header } from '@/app/common/Header'

import { GameActionBar } from '../../common/GameActionBar'
import { useToast } from '../../common/ToastContext'
import { useCheckWinners } from '../context/useCheckWinners'
import { useHistory } from '../context/useHistory'
import { usePayout } from '../context/usePayout'
import { GameContext, GameState } from '../GameContext'
import { Actions } from './Actions'
import { RollButton } from './Actions/RollButton'
import { Mat } from './Mat'

export const Game = () => {
  const check = useCheckWinners()
  const payout = usePayout()
  const toast = useToast()
  const { addHistory, getTotalBet, totalDamage } = useHistory()
  const { state, setState, die1, die2 } = use(GameContext)

  const [shooter, setShooter] = useState(0)
  useEffect(() => {
    if (state === GameState.PAYOUT && die1 < 7 && die2 < 7) {
      toast.info(`Rolled ${die1 + die2}`)
      const totalBet = getTotalBet()
      const results = check()
      const { winnings, losings } = payout(results)

      addHistory(shooter, die1 + die2, totalBet, winnings, losings)
      if (results.crapOut) {
        const shooterDamage = totalDamage(shooter) - losings + winnings
        if (shooterDamage > 0) {
          toast.success(`You won ${shooterDamage}`)
        } else {
          toast.error(`You lost ${Math.abs(shooterDamage)}`)
        }
        queueMicrotask(() => setShooter((shooter) => shooter + 1))
      }
      setState(GameState.INIT)
    }
    // eslint-disable-next-line @eslint-react/exhaustive-deps
  }, [state, check, setState])

  return (
    <main className="grid min-h-screen grid-cols-3 bg-[#09090b] text-white">
      <Header tableName="Table 01" gameName="Craps" />
      <div className="col-span-3 p-4 pt-2">
        <Mat />
      </div>
      <Actions />
      <GameActionBar actions={<RollButton label="Roll dice" />} />
    </main>
  )
}
