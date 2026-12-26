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
  const { money, setMoney } = useUserContext()
  const [bet, setBet] = useState<number | null>(null)
  const [deck, setDeck] = useState(() => new Deck())
  const [gameState, setGameState] = useState<BLACKJACK_GAME_STATE>('init')
  const [playerHands, setPlayerHands] = useState<Card[][]>([])
  const [activeHandIndex, setActiveHandIndex] = useState(0)
  const [splitRound, setSplitRound] = useState(false)
  const [dealerHand, setDealerHand] = useState<Card[]>([])
  const [dealerScore, setDealerScore] = useState<number>(0)
  const toast = useToast()

  const playerScores = playerHands.map(handScore)
  const playerHand = playerHands[0] ?? []
  const playerScore = playerScores[0] ?? 0
  const canSplit =
    gameState === 'player-playing' &&
    playerHands.length === 1 &&
    playerHands[0]?.length === 2 &&
    CardNumberValue[playerHands[0][0].value] ===
      CardNumberValue[playerHands[0][1].value]
  const canDoubleDown =
    gameState === 'player-playing' &&
    !splitRound &&
    playerHands.length === 1 &&
    playerHands[0]?.length === 2

  const finishRound = (result: RoundResult, announce = true) => {
    const roundBet = bet ?? 0

    if (result === 'player-win') {
      setMoney((balance) => balance + roundBet * 2)
      if (announce) toast.success('Player wins!')
    } else if (result === 'blackjack') {
      setMoney((balance) => balance + roundBet * 2.5)
      if (announce) toast.success('Blackjack! You win!')
    } else if (result === 'push') {
      setMoney((balance) => balance + roundBet)
      if (announce) toast.info('It is a tie!')
    } else if (announce) {
      toast.error('Dealer wins!')
    }

    setBet(null)
    setSplitRound(false)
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
    const nextDealerScore = handScore(nextDealerHand)

    setPlayerHands([nextPlayerHand])
    setActiveHandIndex(0)
    setSplitRound(false)
    setDealerHand(nextDealerHand)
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

  const split = () => {
    if (!canSplit || !bet) return
    if (money < bet) {
      toast.error('Not enough money to split')
      return
    }

    const [first, second] = playerHand
    const nextHands = [
      [first, deck.drawCard()],
      [second, deck.drawCard()],
    ]

    setMoney((balance) => balance - bet)
    setPlayerHands(nextHands)
    setActiveHandIndex(0)
    setSplitRound(true)
  }

  const doubleDown = () => {
    if (!canDoubleDown || !bet) return
    if (money < bet) {
      toast.error('Not enough money to double down')
      return
    }

    const doubledBet = bet * 2
    const nextHand = [...playerHands[0], deck.drawCard()]
    const nextPlayerScore = handScore(nextHand)
    setMoney((balance) => balance - bet)
    setPlayerHands([nextHand])
    setBet(doubledBet)

    if (nextPlayerScore > 21) {
      setBet(null)
      setGameState('gameover')
      toast.error('You busted!')
      return
    }

    let nextDealerHand = [...dealerHand]
    let nextDealerScore = handScore(nextDealerHand)
    while (nextDealerScore < 17) {
      nextDealerHand = [...nextDealerHand, deck.drawCard()]
      nextDealerScore = handScore(nextDealerHand)
    }
    setDealerHand(nextDealerHand)
    setDealerScore(nextDealerScore)

    if (nextDealerScore > 21 || nextPlayerScore > nextDealerScore) {
      setMoney((balance) => balance + doubledBet * 2)
      toast.success('Player wins!')
    } else if (nextPlayerScore === nextDealerScore) {
      setMoney((balance) => balance + doubledBet)
      toast.info('It is a tie!')
    } else {
      toast.error('Dealer wins!')
    }
    setBet(null)
    setGameState('gameover')
  }

  const playDealer = (hands: Card[][]) => {
    let nextDealerHand = [...dealerHand]
    let nextDealerScore = handScore(nextDealerHand)

    while (nextDealerScore < 17) {
      nextDealerHand = [...nextDealerHand, deck.drawCard()]
      nextDealerScore = handScore(nextDealerHand)
    }

    setDealerHand(nextDealerHand)
    setDealerScore(nextDealerScore)

    const roundBet = bet ?? 0
    let returnedMoney = 0
    hands.forEach((hand) => {
      const score = handScore(hand)
      if (score > 21) return
      if (nextDealerScore > 21 || score > nextDealerScore) {
        returnedMoney += roundBet * 2
      } else if (score === nextDealerScore) {
        returnedMoney += roundBet
      }
    })

    setMoney((balance) => balance + returnedMoney)
    setBet(null)
    setSplitRound(false)
    setGameState('gameover')
  }

  const hit = () => {
    const card = deck.drawCard()
    const nextHands = playerHands.map((hand, index) =>
      index === activeHandIndex ? [...hand, card] : hand,
    )
    setPlayerHands(nextHands)

    const nextScore = handScore(nextHands[activeHandIndex])
    if (nextScore <= 21) return

    if (splitRound && activeHandIndex < nextHands.length - 1) {
      setActiveHandIndex((index) => index + 1)
      toast.error('Hand busted!')
      return
    }

    if (splitRound) {
      playDealer(nextHands)
      toast.error('Hand busted!')
      return
    }

    finishRound('dealer-win', false)
    toast.error('You busted!')
  }

  const stand = () => {
    if (splitRound && activeHandIndex < playerHands.length - 1) {
      setActiveHandIndex((index) => index + 1)
      return
    }

    if (splitRound) {
      setGameState('dealer-playing')
      playDealer(playerHands)
      return
    }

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
        split,
        doubleDown,
        canSplit,
        canDoubleDown,
        hit,
        stand,
        dealerScore,
        playerScore,
        gameState,
        dealerHand,
        playerHand,
        playerHands,
        playerScores,
        activeHandIndex,
        deck,
      }}
    >
      {children}
    </BlackjackContext>
  )
}
