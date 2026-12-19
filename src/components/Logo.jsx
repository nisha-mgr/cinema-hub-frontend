import { Clapperboard } from 'lucide-react'

export default function Logo({ subtitle }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-white">
        <Clapperboard size={22} />
      </div>
      <div className="leading-tight">
        <div className="text-lg font-extrabold tracking-tight">
          CINEMA<span className="text-brand">HUB</span>
        </div>
        {subtitle && (
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted">{subtitle}</div>
        )}
      </div>
    </div>
  )
}