import { FC } from 'react'

export const SlotsPreview: FC = () => (
  <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#351019] to-[#09090b]">
    <div className="absolute left-1/2 top-8 h-52 w-72 -translate-x-1/2 rounded-[32px] border-4 border-zinc-600 bg-zinc-900 shadow-xl">
      <div className="absolute inset-x-8 top-8 flex gap-2 rounded-xl bg-black p-3">
        {['7', '7', '7'].map((symbol, index) => (
          <div
            key={index}
            className="flex h-20 flex-1 items-center justify-center rounded bg-white text-4xl font-bold text-red-600"
          >
            {symbol}
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 left-1/2 h-12 w-44 -translate-x-1/2 rounded-full bg-red-600" />
    </div>
  </div>
)
