import { useMemo, useState } from 'react'
import { Wallet, Users, CheckCircle2, CreditCard } from 'lucide-react'
import { useEvent } from '../EventContext'
import { VENDORS } from '../data/vendors'
import { Card, PageHeader, Badge, Avatar, currency } from '../components/ui'

const WEDDING_CONTRIBUTORS = [
  { id: 'p1', name: 'Taylor & Morgan', role: 'Couple', amount: 22000, color: '#6C47FF' },
  { id: 'p2', name: 'Eleanor & Robert Taylor', role: 'Parents of Taylor', amount: 12000, color: '#10B981' },
  { id: 'p3', name: 'Priya & James Morgan', role: 'Parents of Morgan', amount: 10000, color: '#F59E0B' },
  { id: 'p4', name: 'Grandma Whitman', role: 'Family gift', amount: 3500, color: '#EC4899' },
]

const CORP_CONTRIBUTORS = [
  { id: 'cp1', name: 'Corporate Events Budget', role: 'Primary', amount: 45000, color: '#6C47FF' },
  { id: 'cp2', name: 'Sales Org Co-fund', role: 'Department', amount: 9000, color: '#10B981' },
  { id: 'cp3', name: 'Platinum Sponsor — Northwind', role: 'Sponsorship', amount: 8000, color: '#F59E0B' },
]

export function Payments() {
  const { vertical, event } = useEvent()
  const vendors = VENDORS[vertical].filter((v) => v.payment !== 'na')
  const contributors =
    vertical === 'wedding' ? WEDDING_CONTRIBUTORS : CORP_CONTRIBUTORS

  const [paid, setPaid] = useState<string[]>([])

  const walletTotal = contributors.reduce((s, c) => s + c.amount, 0)
  const outstanding = useMemo(
    () =>
      vendors
        .filter((v) => !paid.includes(v.id))
        .reduce((s, v) => s + (v.total - v.paid), 0),
    [vendors, paid],
  )

  return (
    <>
      <PageHeader
        title="Payments"
        subtitle="Vendor balances, the shared event wallet and contributor ledger."
      />

      {/* Wallet + outstanding */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-slate-900 text-white">
          <div className="flex items-center gap-2 text-slate-300">
            <Wallet className="h-5 w-5" />
            <span className="text-xs font-medium uppercase tracking-wide">
              Event wallet
            </span>
          </div>
          <div className="mt-2 text-3xl font-extrabold">
            {currency(walletTotal)}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Pooled from {contributors.length} contributors
          </div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Outstanding to vendors
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {currency(outstanding)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            across {vendors.filter((v) => !paid.includes(v.id)).length} vendors
          </div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Total budget
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {currency(event.budget)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {currency(event.budgetSpent)} committed
          </div>
        </Card>
      </div>

      {/* Vendor balances */}
      <Card className="mt-4 overflow-hidden p-0">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Vendor balances
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Vendor</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">
                  Paid
                </th>
                <th className="px-5 py-3 font-medium">Balance</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vendors.map((v) => {
                const isPaid = paid.includes(v.id) || v.payment === 'paid'
                const balance = isPaid ? 0 : v.total - v.paid
                return (
                  <tr key={v.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={v.name}
                          color={v.avatarColor}
                          size="sm"
                        />
                        <div>
                          <div className="font-medium text-slate-900">
                            {v.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            {v.category}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-700">
                      {currency(v.total)}
                    </td>
                    <td className="hidden px-5 py-3 text-slate-700 sm:table-cell">
                      {currency(isPaid ? v.total : v.paid)}
                    </td>
                    <td className="px-5 py-3 font-semibold text-slate-900">
                      {currency(balance)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {balance === 0 ? (
                        <Badge tone="green">
                          <CheckCircle2 className="h-3 w-3" /> Paid
                        </Badge>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPaid((p) => [...p, v.id])}
                          className="inline-flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
                        >
                          <CreditCard className="h-3.5 w-3.5" /> Pay now
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Contributors */}
      <Card className="mt-4">
        <div className="mb-3 flex items-center gap-2">
          <Users className="h-5 w-5 text-brand-500" />
          <h2 className="text-sm font-semibold text-slate-900">Contributors</h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {contributors.map((c) => (
            <li key={c.id} className="flex items-center gap-3 py-3">
              <Avatar name={c.name} color={c.color} size="md" />
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">
                  {c.name}
                </div>
                <div className="text-xs text-slate-500">{c.role}</div>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {currency(c.amount)}
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}
