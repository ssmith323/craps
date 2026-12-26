import { FC } from 'react'

export const RoulettePreview: FC = () => {
  return (
    <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#21483e] to-[#102d29]">
      <div className="absolute left-1/2 top-8 h-36 w-36 -translate-x-1/2 rounded-full border-[10px] border-zinc-900 bg-[conic-gradient(#dc2626_0_25%,#18181b_25%_50%,#16a34a_50%_55%,#dc2626_55%_75%,#18181b_75%)] shadow-xl" />
      <div className="absolute left-1/2 top-[86px] h-10 w-10 -translate-x-1/2 rounded-full border-4 border-zinc-700 bg-zinc-100" />
      <div className="absolute inset-x-12 bottom-5 h-16 rounded-lg border border-white/30 bg-zinc-950/30" />
    </div>
  )
}
