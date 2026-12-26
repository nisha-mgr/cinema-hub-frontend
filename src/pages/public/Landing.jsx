import { Link } from 'react-router-dom'
import {
  Armchair,
  ArrowRight,
  Building2,
  CalendarClock,
  CreditCard,
  Film,
  Gift,
  Popcorn,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Ticket,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/Logo'

const HOME_BY_ROLE = {
  platform_admin: '/admin',
  cinema_owner: '/owner',
  customer: '/account',
}

const FEATURES = [
  {
    icon: Film,
    title: 'Browse movies & showtimes',
    text: 'See what is playing across cinemas and pick a showtime that suits you.',
  },
  {
    icon: Building2,
    title: 'Compare cinemas',
    text: 'Compare cinemas, branches, ticket prices and seat availability in one place.',
  },
  {
    icon: Armchair,
    title: 'Pick your seats',
    text: 'Choose your exact seats on an interactive seat map with live availability.',
  },
  {
    icon: CreditCard,
    title: 'Book & pay online',
    text: 'Pay securely through a Nepali digital wallet and get your digital ticket.',
  },
  {
    icon: Popcorn,
    title: 'Snacks & drinks',
    text: 'Order food and beverages with your booking and have them delivered to your seat.',
  },
  {
    icon: Gift,
    title: 'Loyalty points',
    text: 'Earn points on every ticket and redeem them for discounts or free tickets.',
  },
]

const STEPS = [
  {
    icon: Search,
    title: 'Find a movie',
    text: 'Browse now showing and upcoming films across all cinemas on CinemaHUB.',
  },
  {
    icon: CalendarClock,
    title: 'Choose cinema & showtime',
    text: 'Compare cinemas, showtimes, prices and available seats.',
  },
  {
    icon: Ticket,
    title: 'Book & enjoy',
    text: 'Pay online, get your digital ticket and show it at the cinema.',
  },
]

const BARCODE_BARS = [6, 10, 4, 8, 12, 5, 9, 3, 11, 7, 5, 10, 6, 8, 4, 12, 6, 9, 4, 7]

export default function Landing() {
  const { user } = useAuth()
  const dashboardPath = user ? HOME_BY_ROLE[user.role] : null

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a href="#main" className="skip-link">Skip to content</a>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="focus-ring rounded-xl" aria-label="CinemaHUB home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-semibold text-muted md:flex" aria-label="Main">
            <a href="#features" className="focus-ring rounded-lg px-3 py-2 transition-colors hover:text-white">Features</a>
            <a href="#how-it-works" className="focus-ring rounded-lg px-3 py-2 transition-colors hover:text-white">How it works</a>
            <a href="#cinemas" className="focus-ring rounded-lg px-3 py-2 transition-colors hover:text-white">For Cinemas</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {dashboardPath ? (
              <Link
                to={dashboardPath}
                className="focus-ring rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="focus-ring whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold text-muted transition-colors hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register/customer"
                  className="focus-ring whitespace-nowrap rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="bg-grid relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted">
                <Sparkles size={13} className="text-brand" aria-hidden="true" />
                Nepal&apos;s multi-cinema booking platform
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                All your cinemas.
                <br />
                <span className="bg-gradient-to-r from-brand to-rose-400 bg-clip-text text-transparent">
                  One ticket window.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Browse movies, compare cinemas and showtimes, pick your seats and book tickets
                across multiple cinemas — all in one place.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#features"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
                >
                  Explore CinemaHUB <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link
                  to="/register/cinema"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-brand/60 hover:bg-surface-2"
                >
                  <Store size={16} aria-hidden="true" /> List Your Cinema
                </Link>
              </div>

              <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-muted">
                {[
                  { icon: ShieldCheck, text: 'Secure online payment' },
                  { icon: Armchair, text: 'Real-time seat availability' },
                  { icon: Building2, text: 'Multiple cinemas, one account' },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="inline-flex items-center gap-1.5">
                    <Icon size={14} className="text-emerald-400" aria-hidden="true" /> {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Decorative ticket card */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-brand/15 blur-3xl" aria-hidden="true" />

              <div className="animate-float relative overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between border-b border-dashed border-line px-6 py-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">CinemaHUB E-Ticket</span>
                  <Ticket size={18} className="text-brand" aria-hidden="true" />
                </div>

                <div className="px-6 py-6">
                  <div className="flex items-center gap-4">
                    <div
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white shadow-lg shadow-brand/25"
                      aria-hidden="true"
                    >
                      <Film size={28} />
                    </div>
                    <div>
                      <div className="text-xl font-extrabold tracking-tight">Movie Night</div>
                      <div className="text-xs text-muted">Your cinema · Your showtime · Your seats</div>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: 'Cinema', value: 'Any' },
                      { label: 'Showtime', value: 'Your pick' },
                      { label: 'Seats', value: 'Your choice' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl border border-line/70 bg-bg px-2 py-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-muted">{item.label}</div>
                        <div className="mt-1 text-sm font-bold">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative flex items-center justify-between border-t border-dashed border-line px-6 py-4">
                  <span
                    className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-line bg-bg"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-line bg-bg"
                    aria-hidden="true"
                  />
                  <div className="flex h-8 items-end gap-[3px]" aria-hidden="true">
                    {BARCODE_BARS.map((h, i) => (
                      <span key={i} className="w-[3px] rounded-sm bg-white/60" style={{ height: `${h * 2.4}px` }} />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-muted" translate="no">CINEMAHUB</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────────────────── */}
        <section id="features" className="scroll-mt-24 border-t border-line bg-surface/40 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">Features</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Everything you need for a movie night
              </h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                One account for movies, cinemas, seats, snacks and rewards.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/40 hover:bg-surface-2/50"
                >
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-white"
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand">Simple by design</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">How it works</h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                From finding a film to taking your seat in three simple steps.
              </p>
            </div>

            <div className="relative mt-12 grid gap-4 md:grid-cols-3">
              <div
                className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden border-t border-dashed border-line md:block"
                aria-hidden="true"
              />
              {STEPS.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="relative rounded-2xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-base font-extrabold text-white shadow-lg shadow-brand/25">
                      {index + 1}
                    </span>
                    <Icon size={22} className="text-brand" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-base font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── For cinemas ──────────────────────────────────────────────── */}
        <section id="cinemas" className="scroll-mt-24 border-t border-line bg-surface/40 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted">
                <Store size={13} className="text-brand" aria-hidden="true" /> For Cinema Owners
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Run your cinema on CinemaHUB
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Register your cinema and manage branches, screens, movies, showtimes, staff and
                bookings from one dashboard. Every application is reviewed by the platform
                administrator before your cinema goes live.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  'Your own private cinema dashboard',
                  'Manage showtimes, ticket prices and seats',
                  'Staff accounts scoped to their branch',
                  'Bookings, food orders and reports in one place',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/register/cinema"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
                >
                  Register your cinema <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-brand/60 hover:bg-surface-2"
                >
                  Owner sign in
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-brand/10 blur-2xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-black/40 sm:p-8">
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand"
                    aria-hidden="true"
                  >
                    <Building2 size={20} />
                  </div>
                  <div>
                    <div className="text-base font-bold">Your cinema, your dashboard</div>
                    <div className="text-xs text-muted">Pending until approved by the platform admin</div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    { label: 'Cinema application', value: 'Submitted', done: true },
                    { label: 'Platform review', value: 'Pending', done: false },
                    { label: 'Cinema dashboard', value: 'Unlocked after approval', done: false },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 rounded-xl border border-line/70 bg-bg px-4 py-3 text-sm"
                    >
                      <span className="text-muted">{row.label}</span>
                      <span className={`font-semibold ${row.done ? 'text-emerald-300' : ''}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA band ─────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/25 via-surface to-surface px-6 py-14 text-center sm:px-12">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready for your next movie night?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
                  Create a free account to book tickets, earn loyalty points and order snacks at your seat.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/register/customer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
                  >
                    Create a customer account <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/login"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-brand/60 hover:bg-surface-2"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Logo />
            <p className="text-xs text-muted">Movies, cinemas and tickets in one place.</p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-muted" aria-label="Footer">
            <Link to="/login" className="focus-ring rounded-lg px-1 py-0.5 transition-colors hover:text-white">Sign in</Link>
            <Link to="/register/customer" className="focus-ring rounded-lg px-1 py-0.5 transition-colors hover:text-white">Create account</Link>
            <Link to="/register/cinema" className="focus-ring rounded-lg px-1 py-0.5 transition-colors hover:text-white">Register cinema</Link>
          </nav>
          <p className="text-xs text-muted">© 2026 CinemaHUB. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
