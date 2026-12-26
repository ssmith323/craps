export type SymbolId = 'seven' | 'bar' | 'bell' | 'cherry' | 'blank'

export type ReelStop = {
  symbol: SymbolId
  weight: number
}

export type SlotSymbols = [SymbolId, SymbolId, SymbolId]

export type SlotResult = {
  symbols: SlotSymbols
  wager: number
  netPayout: number
  returnedAmount: number
  rule:
    | 'three-seven'
    | 'three-bar'
    | 'three-bell'
    | 'three-cherry'
    | 'two-cherry'
    | 'one-cherry'
    | 'loss'
}

export const DENOMINATIONS = [1, 5, 25] as const
export const COIN_COUNTS = [1, 2, 3] as const

export const SYMBOL_LABELS: Record<SymbolId, string> = {
  seven: '7',
  bar: 'BAR',
  bell: 'BELL',
  cherry: 'CHERRY',
  blank: '—',
}

export const REELS: ReelStop[][] = [
  [
    { symbol: 'seven', weight: 1 },
    { symbol: 'bar', weight: 2 },
    { symbol: 'bell', weight: 2 },
    { symbol: 'cherry', weight: 1 },
    { symbol: 'blank', weight: 26 },
  ],
  [
    { symbol: 'seven', weight: 1 },
    { symbol: 'bar', weight: 2 },
    { symbol: 'bell', weight: 2 },
    { symbol: 'cherry', weight: 1 },
    { symbol: 'blank', weight: 26 },
  ],
  [
    { symbol: 'seven', weight: 1 },
    { symbol: 'bar', weight: 2 },
    { symbol: 'bell', weight: 2 },
    { symbol: 'cherry', weight: 1 },
    { symbol: 'blank', weight: 26 },
  ],
]

export const selectStop = (
  reel: ReelStop[],
  random: () => number = Math.random,
): ReelStop => {
  const totalWeight = reel.reduce((total, stop) => total + stop.weight, 0)
  let selection = random() * totalWeight

  for (const stop of reel) {
    selection -= stop.weight
    if (selection < 0) return stop
  }

  return reel[reel.length - 1]
}

export const evaluateSymbols = (
  symbols: SlotSymbols,
  wager: number,
): SlotResult => {
  let rule: SlotResult['rule'] = 'loss'
  let netPayout = 0

  if (symbols.every((symbol) => symbol === 'seven')) {
    rule = 'three-seven'
    netPayout = 50
  } else if (symbols.every((symbol) => symbol === 'bar')) {
    rule = 'three-bar'
    netPayout = 20
  } else if (symbols.every((symbol) => symbol === 'bell')) {
    rule = 'three-bell'
    netPayout = 10
  } else {
    const cherryCount = symbols.filter((symbol) => symbol === 'cherry').length
    if (cherryCount === 3) {
      rule = 'three-cherry'
      netPayout = 10
    } else if (cherryCount === 2) {
      rule = 'two-cherry'
      netPayout = 5
    } else if (cherryCount === 1) {
      rule = 'one-cherry'
      netPayout = 2
    }
  }

  return {
    symbols,
    wager,
    netPayout,
    returnedAmount: netPayout > 0 ? wager + wager * netPayout : 0,
    rule,
  }
}
