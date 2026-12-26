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

export enum CardNumber {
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

export const CardNumberValue: Record<CardNumber, number> = {
  [CardNumber.Two]: 2,
  [CardNumber.Three]: 3,
  [CardNumber.Four]: 4,
  [CardNumber.Five]: 5,
  [CardNumber.Six]: 6,
  [CardNumber.Seven]: 7,
  [CardNumber.Eight]: 8,
  [CardNumber.Nine]: 9,
  [CardNumber.Ten]: 10,
  [CardNumber.Jack]: 10,
  [CardNumber.Queen]: 10,
  [CardNumber.King]: 10,
  [CardNumber.Ace]: 11,
}
export type Card = { suit: Suit; value: CardNumber }
