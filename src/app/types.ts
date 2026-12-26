export type GameName = 'blackjack' | 'craps' | 'roulette'

export type GameLobbyTile = {
  game: GameName
  title: string
  status: string
  actionLabel: string
  path: string
}
