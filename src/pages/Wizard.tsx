import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CalendarHeart,
  Heart,
  Building2,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Flag,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import type { EventVertical } from '../data/events'
import { TASKS } from '../data/tasks'
import { TBD_ITEMS } from '../data/budget'
import { currency } from '../components/ui'

const STEPS = [
  'Event type',
  'Date & venue',
  'Guests & budget',
  'Risk assessment',
  'Your plan',
]

interface FormState {
  vertical: EventVertical
  name: string
  date: string
  venue: string
  headcount: string
  budget: string
  outdoor: boolean
  travel: boolean
  alcohol: boolean
}

export function Wizard() {
  const navigate = useNavigate()
  const { setVertical } = useEvent()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>({
    vertical: 'wedding',
    name: 'Taylor & Morgan Wedding',
    date: '2027-06-14',
    venue: 'Riverside Manor',
    headcount: '152',
    budget: '47500',
    outdoor: true,
    travel: false,
    alcohol: true,
  })

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }))

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1))
  const back = () => setStep((s) => Math.max(0, s - 1))

  const openDashboard = () => {
    setVertical(form.vertical)
    navigate('/dashboard')
  }

  const riskScore =
    (form.outdoor ? 2 : 0) +
    (form.travel ? 1 : 0) +
    (form.alcohol ? 1 : 0) +
    (form.vertical === 'wedding' ? 1 : 1)
  const riskLabel = riskScore >= 4 ? 'High' : riskScore >= 2 ? 'Medium' : 'Low'
  const riskTone =
    riskScore >= 4
      ? 'bg-red-50 text-red-700 ring-red-200'
      : riskScore >= 2
        ? 'bg-amber-50 text-amber-700 ring-amber-200'
        : 'bg-emerald-50 text-emerald-700 ring-emerald-200'

  const milestones = TASKS[form.vertical].filter((t) => t.milestone).slice(0, 5)
  const tbds = TBD_ITEMS[form.vertical].slice(0, 3)

  return (
    <div className="min-h-svh bg-slate-50">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
            <CalendarHeart className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-900">EventOS</span>
        </Link>
        <Link to="/" className="text-sm font-medium text-slate-500 hover:text-slate-700">
          Cancel
        </Link>
      </header>

      <div className="mx-auto max-w-3xl px-6 pb-16">
        {/* Stepper */}
        <ol className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <div
                className={[
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  i < step
                    ? 'bg-brand-500 text-white'
                    : i === step
                      ? 'bg-brand-500 text-white ring-4 ring-brand-100'
                      : 'bg-slate-200 text-slate-500',
                ].join(' ')}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 rounded ${i < step ? 'bg-brand-500' : 'bg-slate-200'}`}
                />
              )}
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
            Step {step + 1} of {STEPS.length}
          </div>
          <h2 className="mb-6 text-xl font-bold text-slate-900">
            {STEPS[step]}
          </h2>

          {/* Step 0 — event type */}
          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  { v: 'wedding', icon: Heart, title: 'Wedding / Celebration', body: 'Personal events with guests, vendors and a shot list.' },
                  { v: 'corporate', icon: Building2, title: 'Corporate / Conference', body: 'Summits and conferences with agenda and speakers.' },
                ] as const
              ).map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => {
                    set('vertical', o.v)
                    if (o.v === 'corporate') {
                      setForm((f) => ({
                        ...f,
                        vertical: 'corporate',
                        name: 'Acme Q3 Leadership Summit',
                        date: '2026-09-18',
                        venue: 'Marriott Marquis',
                        headcount: '85',
                        budget: '62000',
                        outdoor: false,
                        travel: true,
                      }))
                    } else {
                      setForm((f) => ({
                        ...f,
                        vertical: 'wedding',
                        name: 'Taylor & Morgan Wedding',
                        date: '2027-06-14',
                        venue: 'Riverside Manor',
                        headcount: '152',
                        budget: '47500',
                        outdoor: true,
                        travel: false,
                      }))
                    }
                  }}
                  className={[
                    'rounded-xl border-2 p-5 text-left transition',
                    form.vertical === o.v
                      ? 'border-brand-500 bg-brand-50/60'
                      : 'border-slate-200 hover:border-slate-300',
                  ].join(' ')}
                >
                  <o.icon className="h-7 w-7 text-brand-600" />
                  <div className="mt-3 font-semibold text-slate-900">
                    {o.title}
                  </div>
                  <div className="text-xs text-slate-500">{o.body}</div>
                </button>
              ))}
            </div>
          )}

          {/* Step 1 — date & venue */}
          {step === 1 && (
            <div className="space-y-4">
              <Field label="Event name">
                <input
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className={inputCls}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Date">
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Venue">
                  <input
                    value={form.venue}
                    onChange={(e) => set('venue', e.target.value)}
                    className={inputCls}
                  />
                </Field>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.outdoor}
                  onChange={(e) => set('outdoor', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-500"
                />
                Outdoor / open-air component
              </label>
            </div>
          )}

          {/* Step 2 — guests & budget */}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={form.vertical === 'wedding' ? 'Guest count' : 'Attendee count'}>
                <input
                  type="number"
                  value={form.headcount}
                  onChange={(e) => set('headcount', e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="Total budget (USD)">
                <input
                  type="number"
                  value={form.budget}
                  onChange={(e) => set('budget', e.target.value)}
                  className={inputCls}
                />
              </Field>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.alcohol}
                  onChange={(e) => set('alcohol', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-500"
                />
                Bar / alcohol service
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.travel}
                  onChange={(e) => set('travel', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-500"
                />
                Guests / speakers travelling in
              </label>
            </div>
          )}

          {/* Step 3 — risk assessment */}
          {step === 3 && (
            <div>
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset ${riskTone}`}
              >
                <AlertTriangle className="h-4 w-4" /> Risk score: {riskLabel}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {form.outdoor && (
                  <RiskRow>Outdoor venue — weather contingency recommended.</RiskRow>
                )}
                {form.date.startsWith('2027-06') && (
                  <RiskRow>June date — peak season pricing and rain risk.</RiskRow>
                )}
                {form.alcohol && (
                  <RiskRow>Bar service — liability coverage advised.</RiskRow>
                )}
                {form.travel && (
                  <RiskRow>Travel logistics — capture travel in the budget.</RiskRow>
                )}
                <RiskRow>
                  Verify vendor contracts include a force majeure clause.
                </RiskRow>
              </ul>
            </div>
          )}

          {/* Step 4 — output */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Sparkles className="h-5 w-5 text-brand-500" />
                EventOS generated a starter plan for{' '}
                <span className="font-semibold text-slate-900">{form.name}</span>
                .
              </div>

              {/* Risk badge */}
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset ${riskTone}`}
              >
                <AlertTriangle className="h-4 w-4" /> Risk: {riskLabel}
                {form.outdoor ? ' — outdoor' : ''}
                {form.date.startsWith('2027-06') ? ' + June' : ''}
              </div>

              {/* Workback schedule */}
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-900">
                  AI-generated workback schedule
                </h3>
                <ol className="space-y-2">
                  {milestones.map((m) => (
                    <li
                      key={m.id}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <Flag className="h-3.5 w-3.5 text-brand-500" />
                      <span className="flex-1">{m.title}</span>
                      <span className="text-xs text-slate-400">
                        {m.dueLabel}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Budget template + TBDs */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    Suggested budget template
                  </h3>
                  <p className="text-sm text-slate-600">
                    {currency(Number(form.budget) || 0)} across{' '}
                    {form.vertical === 'wedding' ? '8' : '8'} categories, scaled
                    to {form.headcount}{' '}
                    {form.vertical === 'wedding' ? 'guests' : 'attendees'}.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    Top TBD recommendations
                  </h3>
                  <ul className="space-y-1.5">
                    {tbds.map((t) => (
                      <li
                        key={t.id}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
                        <span className="flex-1">{t.label}</span>
                        <span className="font-semibold text-amber-700">
                          {currency(t.lowEstimate)}–{currency(t.highEstimate)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={openDashboard}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Open Dashboard <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Nav buttons */}
          {step < STEPS.length - 1 && (
            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700 disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const inputCls =
  'w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100'

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-500">
        {label}
      </span>
      {children}
    </label>
  )
}

function RiskRow({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
      <span>{children}</span>
    </li>
  )
}
