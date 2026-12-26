import { FC } from 'react'

import { Button } from '../common/Button'
import type { GameName } from '../types'
import { TablePreview } from './TablePreview'

type LobbyTableCardProps = {
  game: GameName
  title: string
  status: string
  actionLabel: string
  path: string
  onPlay: (path: string) => void
}

export const LobbyTableCard: FC<LobbyTableCardProps> = ({
  game,
  title,
  status,
  actionLabel,
  path,
  onPlay,
}) => (
  <article className="rounded-[28px] border border-white/15 bg-zinc-950 p-5">
    <TablePreview game={game} />
    <div className="pt-5">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-1 text-xs uppercase tracking-[.3em] text-red-300">
        {status}
      </p>
      <Button
        className="mt-5 w-full rounded-full border-red-400 bg-red-600 px-5 py-3 font-bold text-white"
        onClick={() => onPlay(path)}
      >
        {actionLabel}
      </Button>
    </div>
  </article>
)
