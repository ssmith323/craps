type RouletteBetTargetProps = {
  betKey: string
  label: string
  pockets: number[]
  payout: number
  className: string
  amount?: number
  gameState: string
  placeBet: (
    key: string,
    label: string,
    pockets: number[],
    payout: number,
  ) => void
  children: React.ReactNode
}

export const RouletteBetTarget = ({
  betKey,
  label,
  pockets,
  payout,
  className,
  amount,
  gameState,
  placeBet,
  children,
}: RouletteBetTargetProps) => (
  <button
    aria-label={`${label}${amount ? `, $${amount} bet` : ''}`}
    disabled={gameState !== 'betting'}
    onClick={() => placeBet(betKey, label, pockets, payout)}
    className={`relative border border-white/35 font-bold disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
  >
    {children}
    {amount ? (
      <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-red-600 text-[10px] text-white shadow">
        {amount}
      </span>
    ) : null}
  </button>
)
