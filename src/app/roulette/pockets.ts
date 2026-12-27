export type PocketColor = 'red' | 'black' | 'green'

export type Pocket = {
  number: number
  color: PocketColor
  column: 1 | 2 | 3 | null
  dozen: 1 | 2 | 3 | null
}

const RED_NUMBERS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
])

export const POCKETS: Pocket[] = Array.from({ length: 37 }, (_, number) => ({
  number,
  color: number === 0 ? 'green' : RED_NUMBERS.has(number) ? 'red' : 'black',
  column: number === 0 ? null : ((((number - 1) % 3) + 1) as 1 | 2 | 3),
  dozen: number === 0 ? null : (Math.ceil(number / 12) as 1 | 2 | 3),
}))

export const EUROPEAN_POCKET_NUMBERS = POCKETS.map(({ number }) => number)

const red = (number: number) =>
  POCKETS.find((pocket) => pocket.number === number)?.color === 'red'

export const pocketStyle = (number: number) =>
  number === 0 ? 'bg-green-600' : red(number) ? 'bg-red-600' : 'bg-zinc-950'
