import { Hammer } from 'lucide-react'

export default function ComingSoon({ title, description }) {
  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
      <div className="mt-8 grid place-items-center rounded-xl border border-dashed border-line bg-surface p-16 text-center">
        <Hammer className="text-muted" size={32} />
        <p className="mt-4 font-semibold">This page is not built yet.</p>
        {description && <p className="mt-2 max-w-xl text-sm text-muted">{description}</p>}
        <p className="mt-2 text-sm text-muted">It will be added in a later sprint.</p>
      </div>
    </div>
  )
}