import { Hardway } from './Hardway'

export const Hardways = () => {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-white/40 bg-zinc-950/20 px-3 py-3 shadow-[inset_0_0_24px_rgba(0,0,0,.25)]">
      <div className="mb-2 text-center">
        <h3 className="text-sm font-black uppercase tracking-[0.32em] text-white">
          Hardways
        </h3>
        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-red-200">
          The hard pair
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Hardway hardway={4} />
        <Hardway hardway={10} />
        <Hardway hardway={6} />
        <Hardway hardway={8} />
      </div>
    </div>
  )
}
