import { FC } from 'react'

import { BackjackPreview } from './BlackjackPreview'
import { CrapsPreview } from './CrapsPreview'
import { RoulettePreview } from './RoulettePreview'

type TablePreviewProps = {
  game: 'blackjack' | 'craps' | 'roulette'
}

export const TablePreview: FC<TablePreviewProps> = ({ game }) => {
  if (game === 'roulette') {
    return <RoulettePreview />
  }

  if (game === 'blackjack') {
    return <BackjackPreview />
  }

  return <CrapsPreview />
}
