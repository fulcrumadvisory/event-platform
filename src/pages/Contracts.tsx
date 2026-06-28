import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Download,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { Card, PageHeader, Badge } from '../components/ui'

interface ExtractedTerm {
  label: string
  value: string
  tone: 'green' | 'amber' | 'red'
  note: string
}

const WEDDING_CONTRACT = {
  vendor: 'Riverside Manor',
  title: 'Venue Rental & Catering Agreement',
  uploaded: 'Uploaded Mar 1, 2026 · 14 pages · PDF',
  terms: [
    {
      label: 'Payment schedule',
      value: '50% deposit · balance due 30 days prior',
      tone: 'green',
      note: 'Standard structure. Deposit already paid; balance reminder scheduled.',
    },
    {
      label: 'Cancellation policy',
      value: 'Full forfeiture within 90 days of event',
      tone: 'amber',
      note: 'Aggressive window. Consider event insurance to offset this exposure.',
    },
    {
      label: 'Force majeure clause',
      value: 'Not present in document',
      tone: 'red',
      note: 'No protection for weather, closure or emergencies. Request an addendum before final payment.',
    },
    {
      label: 'Overtime rate',
      value: '$250 / hour after 10:00 PM',
      tone: 'amber',
      note: 'Reception may run past 10 PM. Budget 1–2 hours of overtime as a TBD.',
    },
  ] satisfies ExtractedTerm[],
}

const CORP_CONTRACT = {
  vendor: 'StageCraft A/V',
  title: 'A/V Production Services Agreement',
  uploaded: 'Uploaded May 20, 2026 · 9 pages · PDF',
  terms: [
    {
      label: 'Payment schedule',
      value: '40% on signing · 60% net-15 after event',
      tone: 'green',
      note: 'Favorable terms. Most of the spend lands after delivery.',
    },
    {
      label: 'Cancellation policy',
      value: 'Tiered — 100% forfeiture within 14 days',
      tone: 'amber',
      note: 'Short window relative to a 12-week runway. Confirm before peak.',
    },
    {
      label: 'Force majeure clause',
      value: 'Not present in document',
      tone: 'red',
      note: 'No coverage for venue or labor disruptions. Add mutual force majeure language.',
    },
    {
      label: 'Overtime rate',
      value: '$185 / hour per technician after 8 hrs',
      tone: 'amber',
      note: 'Agenda runs 9+ hours. Expect overtime; capture it as a TBD line.',
    },
  ] satisfies ExtractedTerm[],
}

const ICON = {
  green: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
  amber: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  red: <XCircle className="h-5 w-5 text-red-500" />,
}

const BAR = {
  green: 'border-l-emerald-400 bg-emerald-50/50',
  amber: 'border-l-amber-400 bg-amber-50/50',
  red: 'border-l-red-400 bg-red-50/50',
}

export function Contracts() {
  const { vertical } = useEvent()
  const contract = vertical === 'wedding' ? WEDDING_CONTRACT : CORP_CONTRACT
  const flags = contract.terms.filter((t) => t.tone !== 'green').length

  return (
    <>
      <PageHeader
        title="Contracts"
        subtitle="AI extracts key terms and flags risky or missing clauses."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Document card */}
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <div className="font-semibold text-slate-900">
                {contract.vendor}
              </div>
              <div className="text-xs text-slate-500">{contract.title}</div>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">{contract.uploaded}</p>
          <div className="mt-4 flex items-center gap-2">
            <Badge tone={flags > 0 ? 'amber' : 'green'}>
              {flags} item{flags === 1 ? '' : 's'} need attention
            </Badge>
          </div>
          <button
            type="button"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download className="h-4 w-4" /> Download original
          </button>
        </Card>

        {/* Extracted terms */}
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-500" />
            <h2 className="text-sm font-semibold text-slate-900">
              AI-extracted terms
            </h2>
          </div>
          <div className="space-y-3">
            {contract.terms.map((t) => (
              <div
                key={t.label}
                className={`rounded-xl border border-slate-200 border-l-4 p-4 ${BAR[t.tone]}`}
              >
                <div className="flex items-start gap-3">
                  {ICON[t.tone]}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {t.label}
                      </span>
                      <span className="text-sm text-slate-700">{t.value}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{t.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
