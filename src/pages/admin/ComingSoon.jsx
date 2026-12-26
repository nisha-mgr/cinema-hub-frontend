import { Link } from 'react-router-dom'
import { ArrowLeft, Hammer } from 'lucide-react'

export default function ComingSoon({ title, description }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted">This module is planned for a later phase.</p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-dashed border-line bg-surface p-12 text-center sm:p-16">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/25" aria-hidden="true">
            <Hammer size={26} />
          </div>
          <p className="mt-4 text-base font-bold">This page is not built yet.</p>
          {description && <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted">{description}</p>}
          <p className="mt-2 text-sm text-muted">It will be added in a later sprint.</p>
          <Link
            to="/admin"
            className="focus-ring mt-6 inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-brand/50"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to overview
          </Link>
        </div>
      </div>
    </div>
  )
}
