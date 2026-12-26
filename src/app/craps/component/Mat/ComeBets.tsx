import { Chip } from '../../../common/Chip'
import { Droppable } from '../../../common/DragAndDrop/Droppable'
import { PLACE_NUMBERS } from '../../bets'
import { useCrapsContext } from '../../context/CrapsBetsContext'
import { useUserContext } from '../../context/UserContext'

export const ComeBets = () => {
  const { setMoney } = useUserContext()
  const { bets } = useCrapsContext()

  const removeBet = (
    amount: number | null,
    clear: (value: null) => void,
  ) => {
    clear(null)
    setMoney((money) => money + (amount ?? 0))
  }

  const comePointBet = (number: (typeof PLACE_NUMBERS)[number]) =>
    bets[
      `come${number}` as
        | 'come4'
        | 'come5'
        | 'come6'
        | 'come8'
        | 'come9'
        | 'come10'
    ]

  const dontComePointBet = (number: (typeof PLACE_NUMBERS)[number]) =>
    bets[
      `dontCome${number}` as
        | 'dontCome4'
        | 'dontCome5'
        | 'dontCome6'
        | 'dontCome8'
        | 'dontCome9'
        | 'dontCome10'
    ]

  return (
    <div className="grid grid-cols-2 gap-1 border border-white p-2">
      <div>
        <h3 className="text-center">Come</h3>
        <Droppable id="setCome">
          <div className="border border-white h-12">
            <Chip
              bet={bets.come}
              removeBet={() =>
                removeBet(bets.come, bets.setCome as (value: null) => void)
              }
            />
          </div>
        </Droppable>
      </div>

      <div>
        <h3 className="text-center">Don&apos;t Come</h3>
        <Droppable id="setDontCome">
          <div className="border border-white h-12">
            <Chip
              bet={bets.dontCome}
              removeBet={() =>
                removeBet(
                  bets.dontCome,
                  bets.setDontCome as (value: null) => void,
                )
              }
            />
          </div>
        </Droppable>
      </div>

      <div className="col-span-2 grid grid-cols-6 gap-1">
        {PLACE_NUMBERS.map((number) => (
          <div key={number} className="border border-white text-center">
            <div>{number}</div>
            <Droppable id={`setCome${number}`}>
              <Chip bet={comePointBet(number)} />
            </Droppable>
            <Droppable id={`setDontCome${number}`}>
              <Chip bet={dontComePointBet(number)} />
            </Droppable>
          </div>
        ))}
      </div>
    </div>
  )
}
