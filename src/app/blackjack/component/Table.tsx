'use client'
import { DndContext, DragEndEvent } from '@dnd-kit/core'

import { Button } from '@/app/common/Button'
import { Chip } from '@/app/common/Chip'
import { ChipTray } from '@/app/common/ChipTray'
import { Droppable } from '@/app/common/DragAndDrop/Droppable'
import { GameActionBar } from '@/app/common/GameActionBar'
import { useToast } from '@/app/common/ToastContext'
import { useUserContext } from '@/app/craps/context/UserContext'

import { CASINO_NAME } from '../../constants'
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
      <main className="min-h-screen overflow-hidden bg-[#09090b] pb-24 text-white">
        <header className="px-6 pt-5">
          <div className="text-xl font-bold uppercase tracking-[.35em]">
            {CASINO_NAME} Casino
          </div>
          <div className="mt-1 text-xs uppercase tracking-[.35em] text-red-300">
            Black Jack / Table 01
          </div>
        </header>

        <section className="relative mx-auto mt-5 h-[580px] max-w-6xl overflow-hidden rounded-[50%/18%] border-4 border-zinc-700 bg-zinc-950 shadow-[0_28px_70px_rgba(0,0,0,.7)]">
          <div className="absolute inset-x-0 top-0 h-24 rounded-t-[50%] border-b border-red-200/50 bg-gradient-to-b from-red-500 to-red-900" />
          <div className="absolute inset-x-8 bottom-5 top-28 rounded-[45%/20%] border border-red-100/20 bg-gradient-to-br from-[#21483e] to-[#102d29] shadow-inner" />

          <div className="absolute inset-x-0 top-32 flex flex-col items-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[.45em] text-red-100">
              Dealer
              {dealerScore > 0 && (
                <span className="ml-3 tracking-normal text-white">
                  {dealerScore}
                </span>
              )}
            </div>
            <Hand cards={dealerHand} gameState={gameState} isDealer />
          </div>

          <div className="absolute inset-x-0 bottom-28 flex flex-col items-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[.45em] text-red-100">
              Player
            </div>
            <div className="flex max-w-[85%] items-end justify-center gap-5">
              {playerHands.map((hand, index) => (
                <div
                  key={hand.map((card) => `${card.suit}-${card.rank}`).join('|')}
                  className={
                    gameState === 'player-playing' &&
                    activeHandIndex === index
                      ? 'rounded-xl border border-yellow-300 p-2'
                      : 'p-2'
                  }
                >
                  <Hand cards={hand} gameState={gameState} />
                  {playerScores[index] > 0 && (
                    <div
                      aria-label={`Player score ${playerScores[index]}`}
                      className="mt-2 text-center text-sm font-bold"
                    >
                      {playerScores[index]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Droppable id="bet">
            <div className="absolute bottom-24 right-[12%] flex h-28 w-28 items-center justify-center rounded-full border-4 border-red-100/70 bg-zinc-950 shadow-xl">
              <div className="relative border border-white h-4 w-full">
                <Chip bet={bet ?? 0} removeBet={removeBet} />
              </div>
              <span className="pointer-events-none absolute -bottom-7 text-[10px] font-semibold uppercase tracking-[.35em] text-red-100">
                Bet
              </span>
            </div>
          </Droppable>

          <div className="absolute bottom-8 left-[18%] z-10">
            {(gameState === 'init' || gameState === 'gameover') && (
              <ChipTray />
            )}
          </div>
          <div className="absolute bottom-8 right-8 text-xs uppercase tracking-[.25em] text-red-100">
            Deck left <span className="ml-1 text-white">{deck.cards.length}</span>
          </div>
        </section>
      </main>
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
