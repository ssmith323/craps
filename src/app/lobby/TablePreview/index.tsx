import { FC } from 'react'

import { BackjackPreview } from '../../blackjack/BlackjackPreview'
import { CrapsPreview } from '../../craps/CrapsPreview'
import { RoulettePreview } from '../../roulette/RoulettePreview'
import { SlotsPreview } from '../../slots/SlotsPreview'
import type { GameName } from '../../types'

type TablePreviewProps = {
  game: GameName
}

export const TablePreview: FC<TablePreviewProps> = ({ game }) => {
  if (game === 'roulette') {
    return <RoulettePreview />
  }

  if (game === 'slots') {
    return <SlotsPreview />
  }

  if (game === 'blackjack') {
    return <BackjackPreview />
  }

  return <CrapsPreview />
}
