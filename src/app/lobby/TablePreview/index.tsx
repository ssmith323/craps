import { FC } from 'react'

import { BackjackPreview } from '../../blackjack/BlackjackPreview'
import { CrapsPreview } from '../../craps/CrapsPreview'
import { RoulettePreview } from '../../roulette/RoulettePreview'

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
