'use client'
import { DndContext, DragEndEvent } from '@dnd-kit/core'

import { Button } from '@/app/common/Button'
import { Chip } from '@/app/common/Chip'
import { ChipTray } from '@/app/common/ChipTray'
import { Droppable } from '@/app/common/DragAndDrop/Droppable'
import { GameActionBar } from '@/app/common/GameActionBar'
import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { useBlackjackContext } from '../context/BlackjackContext'
import { Hand } from './hand'

export const Table = () => {
  const {
    bet,
    setBet,
    stand,
    deal,
    split,
    doubleDown,
    canSplit,
    canDoubleDown,
    hit,
    dealerScore,
    dealerHand,
    playerHands,
    playerScores,
    activeHandIndex,
    gameState,
    deck,
  } = useBlackjackContext()
  const toast = useToast()
  const { money, setMoney } = useUserContext()

  const removeBet = () => {
    setBet(null)
    setMoney((money) => money + (bet ?? 0))
  }

  const handleDrag = (event: DragEndEvent) => {
    const num = parseInt(String(event.active.id ?? '0'), 10)
    if (money >= num) {
      setBet((b) => (b ?? 0) + num)
      setMoney((money) => money - num)
      toast.success('Nice bet!')
    } else {
      toast.error('Not enough money to place the bet')
    }
  }

  return (
    <DndContext onDragEnd={handleDrag}>
      <div className="bg-green-900 border-2 p-4 rounded-xl relative flex flex-col items-center gap-4">
        <Hand cards={dealerHand} gameState={gameState} isDealer />
        <div className="flex gap-4">
          {playerHands.map((hand, index) => (
            <div
              key={hand.map((card) => `${card.suit}-${card.value}`).join('|')}
              className={
                gameState === 'player-playing' && activeHandIndex === index
                  ? 'rounded border border-yellow-300 p-2'
                  : 'p-2'
              }
            >
              <Hand cards={hand} gameState={gameState} />
              {playerScores[index] > 0 && (
                <div>Player score {playerScores[index]}</div>
              )}
            </div>
          ))}
        </div>
        <Droppable id="bet">
          <div className="relative border border-white h-4 w-full">
            <Chip bet={bet ?? 0} removeBet={removeBet} />
          </div>
        </Droppable>
        {dealerScore > 0 && <div>Dealer score {dealerScore}</div>}
        {(gameState === 'init' || gameState === 'gameover') && <ChipTray />}
        <div className="text-white">Deck left: {deck.cards.length}</div>
      </div>
      <GameActionBar
        actions={
          <>
            {(gameState === 'init' || gameState === 'gameover') && (
              <Button onClick={deal}>
                {gameState === 'gameover' ? 'Play again' : 'Deal'}
              </Button>
            )}
            {gameState === 'player-playing' && (
              <>
                {canSplit && <Button onClick={split}>Split</Button>}
                {canDoubleDown && (
                  <Button onClick={doubleDown}>Double down</Button>
                )}
                <Button onClick={hit}>Hit</Button>
                <Button onClick={stand}>Stand</Button>
              </>
            )}
          </>
        }
      />
    </DndContext>
  )
}
