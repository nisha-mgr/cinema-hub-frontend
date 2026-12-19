// One number card on the dashboard. value=null shows "-" (data not built in the backend yet).
export default function StatCard({ label, value, note, icon: Icon }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
        {Icon && <Icon size={18} className="text-muted" />}
      </div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight">{value ?? '-'}</div>
      {note && <div className="mt-2 text-xs font-semibold text-muted">{note}</div>}
    </div>
  )
}