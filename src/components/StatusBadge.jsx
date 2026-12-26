const styles = {
  active: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/25',
  approved: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/25',
  pending: 'bg-amber-500/15 text-amber-300 ring-amber-500/25',
  suspended: 'bg-orange-500/15 text-orange-300 ring-orange-500/25',
  rejected: 'bg-red-500/15 text-red-300 ring-red-500/25',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1 ring-inset ${
        styles[status] || 'bg-slate-500/15 text-slate-300 ring-slate-500/25'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
