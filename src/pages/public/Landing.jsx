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

export default function Landing() {
  const { user } = useAuth()
  const dashboardPath = user ? HOME_BY_ROLE[user.role] : null

  return (
    <div className="min-h-screen">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" aria-label="CinemaHUB home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            <a href="#cinemas" className="transition hover:text-white">For Cinemas</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {dashboardPath ? (
              <Link
                to={dashboardPath}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3 py-2 text-sm font-bold text-muted transition hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register/customer"
                  className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-dark"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-muted">
              <Ticket size={13} className="text-brand" /> Nepal&apos;s multi-cinema booking platform
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              All your cinemas.
              <br />
              <span className="text-brand">One ticket window.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Browse movies, compare cinemas and showtimes, pick your seats and book tickets
              across multiple cinemas — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
              >
                Explore CinemaHUB <ArrowRight size={16} />
              </a>
              <Link
                to="/register/cinema"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-bold text-white transition hover:border-brand"
              >
                <Store size={16} /> List Your Cinema
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" /> Secure online payment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Armchair size={14} className="text-emerald-400" /> Real-time seat availability
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={14} className="text-emerald-400" /> Multiple cinemas, one account
              </span>
            </div>
          </div>

          {/* Decorative ticket card */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted">CinemaHUB Ticket</span>
                <Ticket size={18} className="text-brand" />
              </div>

              <div className="mt-5 flex items-center gap-4 rounded-2xl bg-bg p-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                  <Film size={28} />
                </div>
                <div>
                  <div className="text-lg font-extrabold tracking-tight">Movie Night</div>
                  <div className="text-xs text-muted">Your cinema · Your showtime · Your seats</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: 'Cinema', value: 'Any' },
                  { label: 'Showtime', value: 'Your pick' },
                  { label: 'Seats', value: 'Your choice' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-bg px-2 py-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted">{item.label}</div>
                    <div className="mt-1 text-sm font-bold">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-dashed border-line pt-4 text-xs text-muted">
                <span>Book in a few taps</span>
                <span className="font-bold text-white">CinemaHUB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────────── */}
      <section id="features" className="border-t border-line bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Everything you need for a movie night
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              One account for movies, cinemas, seats, snacks and rewards.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-surface p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">How it works</h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              From finding a film to taking your seat in three simple steps.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <div key={title} className="relative rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-white">
                    {index + 1}
                  </span>
                  <Icon size={20} className="text-brand" />
                </div>
                <h3 className="mt-4 text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For cinemas ────────────────────────────────────────────────── */}
      <section id="cinemas" className="border-t border-line bg-surface/40 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-muted">
              <Store size={13} className="text-brand" /> For Cinema Owners
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Run your cinema on CinemaHUB
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Register your cinema and manage branches, screens, movies, showtimes, staff and
              bookings from one dashboard. Every application is reviewed by the platform
              administrator before your cinema goes live.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              {[
                'Your own private cinema dashboard',
                'Manage showtimes, ticket prices and seats',
                'Staff accounts scoped to their branch',
                'Bookings, food orders and reports in one place',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register/cinema"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
              >
                Register your cinema <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-bold text-white transition hover:border-brand"
              >
                Owner sign in
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
                <Building2 size={20} />
              </div>
              <div>
                <div className="text-base font-bold">Your cinema, your dashboard</div>
                <div className="text-xs text-muted">Pending until approved by the platform admin</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { label: 'Cinema application', value: 'Submitted' },
                { label: 'Platform review', value: 'Pending' },
                { label: 'Cinema dashboard', value: 'Unlocked after approval' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 rounded-xl bg-bg px-4 py-3 text-sm">
                  <span className="text-muted">{row.label}</span>
                  <span className="font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA band ───────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/20 via-surface to-surface px-6 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready for your next movie night?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
              Create a free account to book tickets, earn loyalty points and order snacks at your seat.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/register/customer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
              >
                Create a customer account <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-bold text-white transition hover:border-brand"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row">
          <Logo />
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-muted">
            <Link to="/login" className="transition hover:text-white">Sign in</Link>
            <Link to="/register/customer" className="transition hover:text-white">Create account</Link>
            <Link to="/register/cinema" className="transition hover:text-white">Register cinema</Link>
          </nav>
          <p className="text-xs text-muted">© 2026 CinemaHUB. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
