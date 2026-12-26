import { CASINO_NAME } from '../../constants'
import { Card, Suit, SuitIcon } from './card'

const rankLabel: Record<Card['value'], string> = {
  Two: '2',
  Three: '3',
  Four: '4',
  Five: '5',
  Six: '6',
  Seven: '7',
  Eight: '8',
  Nine: '9',
  Ten: '10',
  Jack: 'J',
  Queen: 'Q',
  King: 'K',
  Ace: 'A',
}

export const PlayingCard = ({ card }: { card: Card }) => {
  const isRed =
    card.suit === Suit.Diamonds || card.suit === Suit.Hearts

  return (
    <div
      data-testid="playing-card"
      aria-label={`${card.value} of ${card.suit}`}
      className="relative h-28 w-20 shrink-0 overflow-hidden rounded-lg border-2 border-zinc-200 bg-white shadow-[0_8px_18px_rgba(0,0,0,.35)]"
    >
      <div
        className={`absolute left-1.5 top-1 flex flex-col items-center leading-none ${
          isRed ? 'text-red-600' : 'text-zinc-950'
        }`}
      >
        <span className="text-lg font-bold">{rankLabel[card.value]}</span>
        <span className="text-sm">{SuitIcon[card.suit]}</span>
      </div>
      <div
        className={`absolute inset-0 flex items-center justify-center text-4xl ${
          isRed ? 'text-red-600' : 'text-zinc-950'
        }`}
        aria-hidden="true"
      >
        {SuitIcon[card.suit]}
      </div>
      <div
        className={`absolute bottom-1 right-1.5 rotate-180 flex flex-col items-center leading-none ${
          isRed ? 'text-red-600' : 'text-zinc-950'
        }`}
        aria-hidden="true"
      >
        <span className="text-lg font-bold">{rankLabel[card.value]}</span>
        <span className="text-sm">{SuitIcon[card.suit]}</span>
      </div>
    </div>
  )
}

export const CardBack = () => (
  <div
    data-testid="playing-card-back"
    aria-label="Hidden dealer card"
    className="h-28 w-20 shrink-0 rounded-lg border-2 border-blue-200 bg-blue-600 p-1.5 shadow-[0_8px_18px_rgba(0,0,0,.35)]"
  >
    <div className="flex h-full items-center justify-center rounded border border-blue-300 bg-[linear-gradient(45deg,rgba(255,255,255,.18)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.18)_75%),linear-gradient(45deg,rgba(255,255,255,.18)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.18)_75%)] bg-[length:14px_14px] bg-[position:0_0,7px_7px]">
      <span className="rounded-full border border-blue-200 bg-blue-700 px-2 py-1 text-xs font-bold text-white">
        {CASINO_NAME.toUpperCase()}
      </span>
    </div>
  </div>
)
