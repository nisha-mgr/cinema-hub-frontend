const styles = {
  active: 'bg-emerald-500/15 text-emerald-400',
  approved: 'bg-emerald-500/15 text-emerald-400',
  pending: 'bg-amber-500/15 text-amber-400',
  suspended: 'bg-orange-500/15 text-orange-400',
  rejected: 'bg-red-500/15 text-red-400',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${
        styles[status] || 'bg-slate-500/15 text-slate-300'
      }`}
    >
      {status}
    </span>
  )
}