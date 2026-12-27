import { Chip } from '../../../common/Chip'
import { Droppable } from '../../../common/DragAndDrop/Droppable'
import { FIELD_BETS } from '../../bets'
import { useCrapsContext } from '../../context/CrapsBetsContext'
import { useUserContext } from '../../context/UserContext'

export const FieldBets = () => {
  const { setMoney } = useUserContext()
  const {
    bets: { setField, field },
  } = useCrapsContext()

  const removeBet = () => {
    setField(null)
    setMoney((money) => money + (field ?? 0))
  }

  return (
    <Droppable id="setField">
      <div className="relative min-h-32 overflow-hidden rounded-2xl border border-white/40 bg-zinc-950/20 px-4 py-3 shadow-[inset_0_0_24px_rgba(0,0,0,.25)]">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <h3 className="text-sm font-bold tracking-[0.35em] text-white">
              FIELD
            </h3>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-red-200">
              2 &amp; 12 pay 2:1
            </p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {FIELD_BETS.map((num) => (
            <div
              key={num}
              className={[
                'flex h-16 items-center justify-center rounded-lg border text-xl font-black tabular-nums',
                num === 2 || num === 12
                  ? 'border-red-300/80 bg-red-600/35 text-white shadow-[inset_0_0_14px_rgba(254,202,202,.12)]'
                  : 'border-white/25 bg-zinc-950/25 text-zinc-100',
              ].join(' ')}
            >
              <span className="drop-shadow">{num}</span>
            </div>
          ))}
        </div>

        <div className="absolute right-3 top-3">
          <Chip bet={field} removeBet={removeBet} />
        </div>
      </div>
    </Droppable>
  )
}
