import { useState } from 'react'
import {
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion,
  CloudRain,
  Umbrella,
  HeartPulse,
  Sparkles,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { Card, PageHeader, Badge, currency } from '../components/ui'

type CoverageStatus = 'active' | 'recommended' | 'optional'

interface Coverage {
  id: string
  name: string
  icon: typeof ShieldCheck
  status: CoverageStatus
  premiumLow: number
  premiumHigh: number
  description: string
}

const WEDDING_COVERAGE: Coverage[] = [
  { id: 'w1', name: 'Liability coverage', icon: ShieldCheck, status: 'active', premiumLow: 150, premiumHigh: 300, description: 'Required by Riverside Manor. $1M policy already bound for the event date.' },
  { id: 'w2', name: 'Cancellation & postponement', icon: Umbrella, status: 'recommended', premiumLow: 200, premiumHigh: 450, description: 'Covers lost deposits if the event is cancelled — your venue has a 90-day forfeiture window.' },
  { id: 'w3', name: 'Severe weather', icon: CloudRain, status: 'recommended', premiumLow: 175, premiumHigh: 400, description: 'Outdoor June ceremony with rain risk and no force majeure clause in the venue contract.' },
  { id: 'w4', name: 'Vendor no-show', icon: ShieldAlert, status: 'optional', premiumLow: 90, premiumHigh: 200, description: 'Reimburses costs to replace a vendor who fails to deliver on the day.' },
]

const CORP_COVERAGE: Coverage[] = [
  { id: 'c1', name: 'General liability', icon: ShieldCheck, status: 'active', premiumLow: 400, premiumHigh: 700, description: 'Required by Marriott Marquis. $2M policy bound for the summit dates.' },
  { id: 'c2', name: 'Event cancellation', icon: Umbrella, status: 'recommended', premiumLow: 900, premiumHigh: 1800, description: 'Protects $62K of spend with non-refundable deposits if the summit is cancelled.' },
  { id: 'c3', name: 'Speaker / key-person', icon: HeartPulse, status: 'recommended', premiumLow: 350, premiumHigh: 700, description: 'Covers replacement and rebooking costs if the keynote speaker can’t appear.' },
  { id: 'c4', name: 'Cyber & data', icon: ShieldAlert, status: 'optional', premiumLow: 250, premiumHigh: 600, description: 'For the registration platform and attendee data handled by the event app.' },
]

const STATUS: Record<
  CoverageStatus,
  { tone: 'green' | 'amber' | 'slate'; label: string; icon: typeof ShieldCheck }
> = {
  active: { tone: 'green', label: 'Active', icon: ShieldCheck },
  recommended: { tone: 'amber', label: 'Recommended', icon: ShieldAlert },
  optional: { tone: 'slate', label: 'Optional', icon: ShieldQuestion },
}

export function Insurance() {
  const { vertical } = useEvent()
  const coverage = vertical === 'wedding' ? WEDDING_COVERAGE : CORP_COVERAGE
  const [quoted, setQuoted] = useState<string[]>([])

  const recommended = coverage.filter((c) => c.status === 'recommended').length

  return (
    <>
      <PageHeader
        title="Insurance"
        subtitle="Coverage recommendations matched to your event’s risk profile."
      />

      <Card className="mb-4 border-amber-200 bg-amber-50/60">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 text-amber-500" />
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {recommended} coverage type{recommended === 1 ? '' : 's'} recommended
            </div>
            <p className="text-xs text-slate-600">
              Based on your venue contract terms, spend and risk notes. Quotes are
              illustrative for this prototype.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        {coverage.map((c) => {
          const s = STATUS[c.status]
          const isQuoted = quoted.includes(c.id)
          return (
            <Card key={c.id} className="flex flex-col">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="font-semibold text-slate-900">{c.name}</div>
                </div>
                <Badge tone={s.tone}>
                  <s.icon className="h-3 w-3" />
                  {s.label}
                </Badge>
              </div>

              <p className="mt-3 flex-1 text-sm text-slate-600">
                {c.description}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                  <div className="text-xs text-slate-400">Est. premium</div>
                  <div className="text-sm font-semibold text-slate-900">
                    {currency(c.premiumLow)}–{currency(c.premiumHigh)}
                  </div>
                </div>
                {c.status === 'active' ? (
                  <Badge tone="green">Bound</Badge>
                ) : isQuoted ? (
                  <Badge tone="blue">Quote requested</Badge>
                ) : (
                  <button
                    type="button"
                    onClick={() => setQuoted((q) => [...q, c.id])}
                    className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
                  >
                    Get a quote
                  </button>
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </>
  )
}
