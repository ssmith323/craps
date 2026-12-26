import { BLACKJACK_GAME_STATE } from '../types'
import { Card } from './card'
import { CardBack, PlayingCard } from './PlayingCard'

interface HandProps {
  cards: Card[]
  isDealer?: boolean
  gameState: BLACKJACK_GAME_STATE
}

export const Hand = ({ cards, isDealer, gameState }: HandProps) => {
  const hideFirstCard =
    isDealer &&
    !['dealer-playing', 'gameover'].includes(gameState)

  return (
    <div className="flex gap-2" aria-label={isDealer ? 'Dealer hand' : 'Player hand'}>
      {cards.map((card) =>
        hideFirstCard && card === cards[0] ? (
          <CardBack key={`${card.suit}-${card.value}`} />
        ) : (
          <PlayingCard
            key={`${card.suit}-${card.value}`}
            card={card}
          />
        ),
      )}
    </div>
  )
}
