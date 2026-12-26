export enum SuitIcon {
  'Hearts' = '♥',
  'Diamonds' = '♦',
  'Clubs' = '♣',
  'Spades' = '♠',
}

export enum Suit {
  'Hearts' = 'Hearts',
  'Diamonds' = 'Diamonds',
  'Clubs' = 'Clubs',
  'Spades' = 'Spades',
}

export enum Rank {
  'Two' = 'Two',
  'Three' = 'Three',
  'Four' = 'Four',
  'Five' = 'Five',
  'Six' = 'Six',
  'Seven' = 'Seven',
  'Eight' = 'Eight',
  'Nine' = 'Nine',
  'Ten' = 'Ten',
  'Jack' = 'Jack',
  'Queen' = 'Queen',
  'King' = 'King',
  'Ace' = 'Ace',
}

export const RANK_INFO: Record<Rank, { label: string; value: number }> = {
  [Rank.Two]: { label: '2', value: 2 },
  [Rank.Three]: { label: '3', value: 3 },
  [Rank.Four]: { label: '4', value: 4 },
  [Rank.Five]: { label: '5', value: 5 },
  [Rank.Six]: { label: '6', value: 6 },
  [Rank.Seven]: { label: '7', value: 7 },
  [Rank.Eight]: { label: '8', value: 8 },
  [Rank.Nine]: { label: '9', value: 9 },
  [Rank.Ten]: { label: '10', value: 10 },
  [Rank.Jack]: { label: 'J', value: 10 },
  [Rank.Queen]: { label: 'Q', value: 10 },
  [Rank.King]: { label: 'K', value: 10 },
  [Rank.Ace]: { label: 'A', value: 11 },
}

export type Card = { suit: Suit; rank: Rank }
