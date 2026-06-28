import { useNavigate } from 'react-router-dom'
import {
  CalendarHeart,
  Heart,
  Building2,
  Wallet,
  Users,
  Store,
  CalendarClock,
  FileText,
  ShieldCheck,
  CreditCard,
  Camera,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import type { EventVertical } from '../data/events'

const FEATURES = [
  { icon: Sparkles, title: 'AI planning', body: 'Generated workback schedules and budget templates in seconds.' },
  { icon: Wallet, title: 'Smart budgeting', body: 'Track planned vs. actual and surface costs you forgot.' },
  { icon: Users, title: 'Guest management', body: 'RSVPs, meals, seating and headcounts in one list.' },
  { icon: Store, title: 'Vendor hub', body: 'Contracts, contacts and payment status for every vendor.' },
  { icon: CalendarClock, title: 'Day-of timeline', body: 'A shared run-of-show that keeps everyone aligned.' },
  { icon: FileText, title: 'Contract review', body: 'AI extracts key terms and flags missing clauses.' },
  { icon: ShieldCheck, title: 'Insurance', body: 'Coverage recommendations matched to your event.' },
  { icon: CreditCard, title: 'Payments & wallet', body: 'Pay vendors and pool contributions in one place.' },
]

export function Landing() {
  const navigate = useNavigate()
  const { setVertical } = useEvent()

  const enter = (v: EventVertical) => {
    setVertical(v)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-svh bg-slate-50">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
            <CalendarHeart className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-900">EventOS</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/wizard')}
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
        >
          Start Planning
        </button>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-10 text-center sm:pt-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
          <Sparkles className="h-3.5 w-3.5" /> AI-powered event operations
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          The operating system for your event.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          AI-powered planning, budgeting, vendor management, and day-of execution
          — in one place.
        </p>

        {/* Template cards */}
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => enter('wedding')}
            className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Wedding / Celebration
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Plan a wedding end-to-end — guests, vendors, shot lists and budget.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
              Open demo
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => enter('corporate')}
            className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Corporate / Conference
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Run a summit — agenda, attendees, sponsors, A/V and speakers.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
              Open demo
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-slate-400">
          Everything in one workspace
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm"
            >
              <f.icon className="h-6 w-6 text-brand-500" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl bg-slate-900 px-6 py-10 text-center">
          <Camera className="h-7 w-7 text-brand-300" />
          <h3 className="text-xl font-bold text-white">
            See the full product vision
          </h3>
          <p className="max-w-md text-sm text-slate-300">
            Launch the interactive prototype and switch between wedding and
            corporate verticals, roles and workspaces.
          </p>
          <button
            type="button"
            onClick={() => enter('wedding')}
            className="mt-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Start Planning
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        EventOS — Phase 0 prototype · All data is mocked for demonstration.
      </footer>
    </div>
  )
}
