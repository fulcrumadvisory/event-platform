import { useState } from 'react'
import { Sparkles, Plus, X, TrendingUp } from 'lucide-react'
import { useEvent } from '../EventContext'
import { BUDGETS, TBD_ITEMS } from '../data/budget'
import { Card, PageHeader, currency, Badge } from '../components/ui'

export function Budget() {
  const { vertical, event } = useEvent()
  const categories = BUDGETS[vertical]
  const tbd = TBD_ITEMS[vertical]

  const [dismissed, setDismissed] = useState<string[]>([])
  const [added, setAdded] = useState<string[]>([])

  const totalPlanned = categories.reduce((s, c) => s + c.planned, 0)
  const totalActual = categories.reduce((s, c) => s + c.actual, 0)
  const addedTotal = tbd
    .filter((t) => added.includes(t.id))
    .reduce((s, t) => s + Math.round((t.lowEstimate + t.highEstimate) / 2), 0)

  const visibleTbd = tbd.filter((t) => !dismissed.includes(t.id))

  return (
    <>
      <PageHeader
        title="Budget"
        subtitle={`${event.name} · ${currency(event.budget)} total budget`}
      />

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Planned
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {currency(totalPlanned)}
          </div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Actual spent
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {currency(totalActual)}
          </div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-400">
            Projected with TBDs
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {currency(totalActual + addedTotal)}
          </div>
          {addedTotal > 0 && (
            <div className="mt-0.5 text-xs text-emerald-600">
              +{currency(addedTotal)} from added TBD items
            </div>
          )}
        </Card>
      </div>

      {/* Categories table */}
      <Card className="mt-4 overflow-hidden p-0">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Categories — actual vs. planned
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {categories.map((c) => {
            const pct = Math.min(
              100,
              Math.round((c.actual / c.planned) * 100) || 0,
            )
            const over = c.actual > c.planned
            return (
              <div key={c.id} className="px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-900">{c.name}</span>
                  <span className="text-slate-500">
                    <span
                      className={over ? 'text-red-600 font-semibold' : 'text-slate-900 font-semibold'}
                    >
                      {currency(c.actual)}
                    </span>{' '}
                    / {currency(c.planned)}
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${over ? 'bg-danger' : 'bg-brand-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* TBD placeholders */}
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          <h2 className="text-sm font-semibold text-slate-900">
            AI-suggested costs you haven’t budgeted
          </h2>
          <Badge tone="amber">{visibleTbd.length} flagged</Badge>
        </div>

        {visibleTbd.length === 0 ? (
          <Card className="text-sm text-slate-500">
            All AI-suggested costs have been reviewed. Nice work.
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleTbd.map((t) => {
              const isAdded = added.includes(t.id)
              return (
                <div
                  key={t.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/60 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {t.label}
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-amber-700">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {currency(t.lowEstimate)}–{currency(t.highEstimate)}
                      </div>
                    </div>
                    {isAdded && <Badge tone="green">Added</Badge>}
                  </div>
                  <p className="mt-2 text-xs text-slate-600">{t.reason}</p>
                  {!isAdded && (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setAdded((a) => [...a, t.id])}
                        className="inline-flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add to Budget
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDismissed((d) => [...d, t.id])
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        <X className="h-3.5 w-3.5" /> Dismiss
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
