// One number card on the dashboard. value=null shows "—" (data not built in the backend yet).
const ACCENTS = {
  brand: 'bg-brand/15 text-brand',
  emerald: 'bg-emerald-500/15 text-emerald-400',
  amber: 'bg-amber-500/15 text-amber-400',
  sky: 'bg-sky-500/15 text-sky-400',
  slate: 'bg-slate-500/15 text-slate-400',
}

export default function StatCard({ label, value, note, icon: Icon, accent = 'brand' }) {
  const isSoon = value === null || value === undefined

  return (
    <div className="card p-5 transition-colors hover:border-line/80 hover:bg-surface-2/40">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
        {Icon && (
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${ACCENTS[accent] || ACCENTS.brand}`}
            aria-hidden="true"
          >
            <Icon size={17} />
          </span>
        )}
      </div>
      <div className={`mt-3 text-3xl font-extrabold tracking-tight tabular-nums ${isSoon ? 'text-muted' : ''}`}>
        {isSoon ? '—' : value}
      </div>
      {note && <div className="mt-2 text-xs font-medium text-muted">{note}</div>}
    </div>
  )
}
