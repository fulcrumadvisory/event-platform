import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  CircleDashed,
  Sparkles,
  ArrowRight,
  CalendarDays,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { daysUntil } from '../data/events'
import { VENDORS } from '../data/vendors'
import { GUESTS } from '../data/guests'
import { TASKS, AI_TIPS } from '../data/tasks'
import { Card, ProgressRing, Badge, currency, PageHeader } from '../components/ui'

const TIP_TONE = {
  info: { ring: 'ring-blue-200 bg-blue-50', icon: 'text-blue-500', label: 'Tip' },
  warn: { ring: 'ring-amber-200 bg-amber-50', icon: 'text-amber-500', label: 'Heads up' },
  risk: { ring: 'ring-red-200 bg-red-50', icon: 'text-red-500', label: 'Risk' },
} as const

export function Dashboard() {
  const { event, vertical } = useEvent()
  const days = daysUntil(event.date)
  const spentPct = Math.round((event.budgetSpent / event.budget) * 100)
  const rsvpPct = Math.round((event.rsvpConfirmed / event.rsvpInvited) * 100)

  const vendors = VENDORS[vertical].slice(0, 4)
  const guests = GUESTS[vertical]
  const tasks = TASKS[vertical]
    .filter((t) => t.status !== 'done')
    .slice(0, 3)
  const tips = AI_TIPS[vertical]

  const noun = vertical === 'wedding' ? 'wedding' : 'summit'
  const peopleNoun = vertical === 'wedding' ? 'guests' : 'attendees'
  const confirmedMeals = guests.filter(
    (g) => g.rsvp === 'confirmed' && g.meal !== 'none',
  ).length

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={`${event.name} · ${event.location}`}
      />

      {/* Hero stats */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex items-center gap-4 lg:col-span-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <CalendarDays className="h-7 w-7" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">{days}</div>
            <div className="text-sm text-slate-500">days until your {noun}</div>
          </div>
        </Card>

        <Card className="flex items-center gap-5">
          <ProgressRing percent={spentPct} size={104} stroke={11}>
            <span className="text-xl font-bold text-slate-900">{spentPct}%</span>
            <span className="text-[10px] uppercase tracking-wide text-slate-400">
              spent
            </span>
          </ProgressRing>
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Budget health
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900">
              {currency(event.budgetSpent)}
            </div>
            <div className="text-sm text-slate-500">
              of {currency(event.budget)}
            </div>
            <Link
              to="/budget"
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-600"
            >
              View budget <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              RSVPs
            </div>
            <Badge tone="green">{rsvpPct}% confirmed</Badge>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {event.rsvpConfirmed}
            <span className="text-base font-medium text-slate-400">
              {' '}
              / {event.rsvpInvited} {peopleNoun}
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-accent"
              style={{ width: `${rsvpPct}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-slate-500">
            {confirmedMeals} meal selections received
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Tasks */}
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Upcoming tasks
            </h2>
            <Link
              to="/timeline"
              className="text-xs font-semibold text-brand-600"
            >
              See timeline
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {tasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                {t.status === 'in_progress' ? (
                  <Clock className="h-5 w-5 text-amber-500" />
                ) : (
                  <CircleDashed className="h-5 w-5 text-slate-300" />
                )}
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-900">
                    {t.title}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.owner} · due {t.dueLabel}
                  </div>
                </div>
                <Badge tone={t.status === 'in_progress' ? 'amber' : 'slate'}>
                  {t.status === 'in_progress' ? 'In progress' : 'Upcoming'}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* Vendor status */}
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Vendor status
            </h2>
            <Link
              to="/vendors"
              className="text-xs font-semibold text-brand-600"
            >
              All vendors
            </Link>
          </div>
          <ul className="space-y-2.5">
            {vendors.map((v) => {
              const ok = v.contract === 'signed'
              const pending = v.contract === 'pending' || v.contract === 'review'
              return (
                <li key={v.id} className="flex items-center gap-2">
                  {ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : pending ? (
                    <Clock className="h-4 w-4 text-amber-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  )}
                  <span className="flex-1 truncate text-sm text-slate-700">
                    {v.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {ok
                      ? 'Booked'
                      : pending
                        ? 'Pending'
                        : 'Not booked'}
                  </span>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>

      {/* AI panel */}
      <Card className="mt-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-brand-500" />
          <h2 className="text-sm font-semibold text-slate-900">
            AI recommendations
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {tips.map((tip) => {
            const t = TIP_TONE[tip.severity]
            return (
              <div
                key={tip.id}
                className={`rounded-xl p-4 ring-1 ring-inset ${t.ring}`}
              >
                <div className="flex items-center gap-1.5">
                  <Sparkles className={`h-4 w-4 ${t.icon}`} />
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {t.label}
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {tip.title}
                </div>
                <p className="mt-1 text-xs text-slate-600">{tip.body}</p>
              </div>
            )
          })}
        </div>
      </Card>
    </>
  )
}
