import { Mail, Phone, User } from 'lucide-react'
import { useEvent } from '../EventContext'
import {
  VENDORS,
  type ContractStatus,
  type PaymentStatus,
} from '../data/vendors'
import { PageHeader, Badge, Avatar, currency } from '../components/ui'

const CONTRACT: Record<
  ContractStatus,
  { tone: 'green' | 'amber' | 'red' | 'blue'; label: string }
> = {
  signed: { tone: 'green', label: 'Contract signed' },
  pending: { tone: 'amber', label: 'Contract pending' },
  review: { tone: 'blue', label: 'In review' },
  not_booked: { tone: 'red', label: 'Not booked' },
}

const PAYMENT: Record<
  PaymentStatus,
  { tone: 'green' | 'amber' | 'red' | 'slate'; label: string }
> = {
  paid: { tone: 'green', label: 'Paid in full' },
  partial: { tone: 'amber', label: 'Deposit paid' },
  unpaid: { tone: 'red', label: 'Unpaid' },
  na: { tone: 'slate', label: 'No invoice' },
}

export function Vendors() {
  const { vertical } = useEvent()
  const vendors = VENDORS[vertical]

  return (
    <>
      <PageHeader
        title="Vendors"
        subtitle={`${vendors.length} vendors · ${vendors.filter((v) => v.contract === 'signed').length} under signed contract`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.map((v) => {
          const c = CONTRACT[v.contract]
          const p = PAYMENT[v.payment]
          return (
            <div
              key={v.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Avatar name={v.name} color={v.avatarColor} size="lg" />
                <div className="min-w-0">
                  <div className="truncate font-semibold text-slate-900">
                    {v.name}
                  </div>
                  <div className="text-xs text-slate-500">{v.category}</div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone={c.tone}>{c.label}</Badge>
                <Badge tone={p.tone}>{p.label}</Badge>
              </div>

              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <User className="h-4 w-4 text-slate-400" />
                  {v.contact}
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <a
                    href={`mailto:${v.email}`}
                    className="truncate hover:text-brand-600"
                  >
                    {v.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="h-4 w-4 text-slate-400" />
                  {v.phone}
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="text-slate-500">
                  {v.payment === 'na' ? 'Estimate' : 'Balance'}
                </span>
                <span className="font-semibold text-slate-900">
                  {v.payment === 'na'
                    ? currency(v.total)
                    : `${currency(v.total - v.paid)} of ${currency(v.total)}`}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
