import { FC } from 'react'

export const CrapsPreview: FC = () => {
  return (
    <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d3a] to-[#102d29]">
      <div className="absolute inset-x-0 bottom-10 h-28 skew-x-[-8deg] rounded-[50%] border border-red-100/20" />
      <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/35 bg-zinc-950/25 px-8 py-5 text-center">
        <div className="text-xl font-bold tracking-[.25em] text-white">
          PASS LINE
        </div>
        <div className="mt-2 text-xs tracking-[.18em] text-red-100">
          COME OUT • POINT
        </div>
      </div>
    </div>
  )
}
