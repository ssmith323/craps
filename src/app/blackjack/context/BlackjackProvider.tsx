import { FC, PropsWithChildren, useState } from 'react'

import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { Card, CardNumberValue } from '../component/card'
import Deck from '../component/deck'
import { BLACKJACK_GAME_STATE } from '../types'
import { BlackjackContext } from './BlackjackContext'

const handScore = (hand: Card[]): number => {
  let score = hand.reduce(
    (total, card) => total + CardNumberValue[card.value]!,
    0,
  )
  let aces = hand.filter((card) => card.value === 'Ace').length

  while (score > 21 && aces > 0) {
    score -= 10
    aces -= 1
  }

  return score
}

const isNaturalBlackjack = (hand: Card[]) =>
  hand.length === 2 && handScore(hand) === 21

type RoundResult = 'player-win' | 'dealer-win' | 'push' | 'blackjack'

export const BlackjacProvider: FC<PropsWithChildren> = ({ children }) => {
  const { setMoney } = useUserContext()
  const [bet, setBet] = useState<number | null>(null)
  const [deck, setDeck] = useState(() => new Deck())
  const [gameState, setGameState] = useState<BLACKJACK_GAME_STATE>('init')
  const [playerHand, setPlayerHand] = useState<Card[]>([])
  const [dealerHand, setDealerHand] = useState<Card[]>([])
  const [playerScore, setPlayerScore] = useState<number>(0)
  const [dealerScore, setDealerScore] = useState<number>(0)
  const toast = useToast()

  const finishRound = (result: RoundResult, announce = true) => {
    const roundBet = bet ?? 0

    if (result === 'player-win') {
      setMoney((money) => money + roundBet * 2)
      if (announce) toast.success('Player wins!')
    } else if (result === 'blackjack') {
      setMoney((money) => money + roundBet * 2.5)
      if (announce) toast.success('Blackjack! You win!')
    } else if (result === 'push') {
      setMoney((money) => money + roundBet)
      if (announce) toast.info('It is a tie!')
    } else if (announce) {
      toast.error('Dealer wins!')
    }

    setBet(null)
    setGameState('gameover')

    if (deck.cards.length < 10) {
      setDeck(new Deck())
      toast.info('Deck shuffled!')
    }
  }

  const deal = () => {
    if (!bet) {
      toast.error('Place a bet before dealing')
      return
    }

    const playerCard1 = deck.drawCard()
    const dealerCard1 = deck.drawCard()
    const playerCard2 = deck.drawCard()
    const dealerCard2 = deck.drawCard()
    const nextPlayerHand = [playerCard1, playerCard2]
    const nextDealerHand = [dealerCard1, dealerCard2]
    const nextPlayerScore = handScore(nextPlayerHand)
    const nextDealerScore = handScore(nextDealerHand)

    setPlayerHand(nextPlayerHand)
    setDealerHand(nextDealerHand)
    setPlayerScore(nextPlayerScore)
    setDealerScore(nextDealerScore)

    const playerBlackjack = isNaturalBlackjack(nextPlayerHand)
    const dealerBlackjack = isNaturalBlackjack(nextDealerHand)

    if (playerBlackjack || dealerBlackjack) {
      if (playerBlackjack && dealerBlackjack) {
        finishRound('push')
      } else if (playerBlackjack) {
        finishRound('blackjack')
      } else {
        finishRound('dealer-win')
      }
      return
    }

    setGameState('player-playing')
  }

  const hit = () => {
    const card = deck.drawCard()
    const nextPlayerHand = [...playerHand, card]
    const nextPlayerScore = handScore(nextPlayerHand)

    setPlayerHand(nextPlayerHand)
    setPlayerScore(nextPlayerScore)

    if (nextPlayerScore > 21) {
      finishRound('dealer-win', false)
      toast.error('You busted!')
    }
  }

  const stand = () => {
    setGameState('dealer-playing')
    let nextDealerHand = [...dealerHand]
    let nextDealerScore = handScore(nextDealerHand)

    while (nextDealerScore < 17) {
      nextDealerHand = [...nextDealerHand, deck.drawCard()]
      nextDealerScore = handScore(nextDealerHand)
    }

    setDealerHand(nextDealerHand)
    setDealerScore(nextDealerScore)

    if (nextDealerScore > 21) {
      setGameState('gameover')
      finishRound('player-win', false)
      toast.success('Dealer busted!')
    } else if (nextDealerScore > playerScore) {
      finishRound('dealer-win')
    } else if (nextDealerScore < playerScore) {
      finishRound('player-win')
    } else {
      finishRound('push')
    }
  }

  return (
    <BlackjackContext
      value={{
        bet,
        setBet,
        deal,
        hit,
        stand,
        dealerScore,
        playerScore,
        gameState,
        dealerHand,
        playerHand,
        deck,
      }}
    >
      {children}
    </BlackjackContext>
  )
}
