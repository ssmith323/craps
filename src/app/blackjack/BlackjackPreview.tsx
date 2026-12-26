import { FC } from 'react'

export const BackjackPreview: FC = () => {
  return (
    <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#275e50] to-[#102d29]">
      <div className="absolute inset-x-0 bottom-8 h-20 -skew-x-6 rounded-[50%] border border-red-100/20" />
      <div className="absolute left-[38%] top-16 h-28 w-20 rotate-[-4deg] rounded-lg border-2 border-zinc-200 bg-white shadow-xl">
        <span className="absolute left-2 top-1 text-xl font-bold text-red-600">
          A♥
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-5xl text-red-600">
          ♥
        </span>
      </div>
      <div className="absolute left-[52%] top-16 h-28 w-20 rotate-[5deg] rounded-lg border-2 border-zinc-200 bg-white shadow-xl">
        <span className="absolute left-2 top-1 text-xl font-bold text-zinc-950">
          K♠
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-5xl text-zinc-950">
          ♠
        </span>
      </div>
    </div>
  )
}
