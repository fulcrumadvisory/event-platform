import { useState } from 'react'
import { Package, Sparkles, Truck, ShoppingCart, Tag, MapPin } from 'lucide-react'
import { useEvent } from '../EventContext'
import { INVENTORY, STATUS_LABELS, DISPOSITION_LABELS, type InventoryStatus, type InventoryItem } from '../data/inventory'
import { Card, PageHeader, Badge, currency } from '../components/ui'

type Tab = 'all' | 'need_to_buy' | 'ordered' | 'packed' | 'resell' | 'logistics'

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'need_to_buy', label: 'Need to Buy' },
  { id: 'ordered', label: 'Ordered' },
  { id: 'packed', label: 'Packed' },
  { id: 'resell', label: 'Resale' },
  { id: 'logistics', label: "Who's Bringing What" },
]

function statusTone(s: InventoryStatus): 'red' | 'amber' | 'green' | 'blue' | 'slate' | 'brand' {
  if (s === 'need_to_buy' || s === 'missing' || s === 'damaged') return 'red'
  if (s === 'ordered' || s === 'backordered' || s === 'watching_price') return 'amber'
  if (s === 'packed' || s === 'loaded' || s === 'at_venue' || s === 'setup_complete') return 'green'
  if (s === 'delivered' || s === 'stored') return 'blue'
  if (s === 'resold' || s === 'donated' || s === 'returned') return 'slate'
  return 'slate'
}

function dispositionTone(d: string): 'green' | 'amber' | 'slate' | 'brand' | 'red' | 'blue' {
  if (d === 'resell') return 'green'
  if (d === 'donate') return 'amber'
  if (d === 'keep' || d === 'reuse') return 'brand'
  if (d === 'return_rental' || d === 'return_to_store') return 'blue'
  return 'slate'
}

function ItemRow({ item }: { item: InventoryItem }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <tr
        className="cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={() => setOpen((o) => !o)}
      >
        <td className="px-4 py-3 text-sm font-medium text-slate-900">{item.name}</td>
        <td className="hidden sm:table-cell px-4 py-3 text-xs text-slate-500">{item.category}</td>
        <td className="px-4 py-3">
          <Badge tone={statusTone(item.status)}>{STATUS_LABELS[item.status]}</Badge>
        </td>
        <td className="hidden md:table-cell px-4 py-3">
          <Badge tone={dispositionTone(item.disposition)}>
            {DISPOSITION_LABELS[item.disposition]}
          </Badge>
        </td>
        <td className="hidden lg:table-cell px-4 py-3 text-sm text-slate-600">{item.responsible}</td>
        <td className="hidden lg:table-cell px-4 py-3 text-xs text-slate-500">{item.currentLocation}</td>
        <td className="px-4 py-3 text-sm text-slate-700 text-right font-medium">
          {item.purchasePrice > 0 ? currency(item.purchasePrice) : '—'}
        </td>
      </tr>
      {open && (
        <tr className="bg-slate-50">
          <td colSpan={7} className="px-4 pb-4 pt-0">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2 text-xs text-slate-600">
              <div>
                <div className="font-semibold text-slate-700 mb-1">Quantities</div>
                <div>Needed: {item.quantityNeeded}</div>
                <div>Owned: {item.quantityOwned}</div>
                <div>Ordered: {item.quantityOrdered}</div>
                <div>Packed: {item.quantityPacked}</div>
              </div>
              <div>
                <div className="font-semibold text-slate-700 mb-1">Responsibility</div>
                <div>Owner: {item.owner}</div>
                <div>Responsible: {item.responsible}</div>
                <div>Transport: {item.transportedBy}</div>
              </div>
              <div>
                <div className="font-semibold text-slate-700 mb-1">Location</div>
                <div>Current: {item.currentLocation}</div>
                <div>Destination: {item.eventDestination}</div>
                {item.ownershipType === 'borrowed' && (
                  <div className="mt-1 text-amber-600 font-medium">Borrowed item</div>
                )}
                {item.ownershipType === 'rented' && (
                  <div className="mt-1 text-blue-600 font-medium">Rental item</div>
                )}
              </div>
              <div>
                <div className="font-semibold text-slate-700 mb-1">Cost / Resale</div>
                {item.purchasePrice > 0 && <div>Cost: {currency(item.purchasePrice)}</div>}
                {item.estimatedResaleValue > 0 && (
                  <div className="text-emerald-600">Est. resale: {currency(item.estimatedResaleValue)}</div>
                )}
                {item.estimatedResaleValue > 0 && item.purchasePrice > 0 && (
                  <div className="text-slate-500">
                    Net cost: {currency(item.purchasePrice - item.estimatedResaleValue)}
                  </div>
                )}
                {item.notes && (
                  <div className="mt-1 text-slate-500 italic">{item.notes}</div>
                )}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

function LogisticsRow({ item }: { item: InventoryItem }) {
  return (
    <tr className="hover:bg-slate-50">
      <td className="px-4 py-3 text-sm font-medium text-slate-900">{item.name}</td>
      <td className="hidden sm:table-cell px-4 py-3 text-sm text-slate-600">{item.quantityNeeded}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{item.responsible}</td>
      <td className="hidden md:table-cell px-4 py-3 text-sm text-slate-600">{item.transportedBy}</td>
      <td className="hidden lg:table-cell px-4 py-3 text-sm text-slate-600">{item.eventDestination}</td>
      <td className="px-4 py-3">
        <Badge tone={statusTone(item.status)}>{STATUS_LABELS[item.status]}</Badge>
      </td>
    </tr>
  )
}

export function Inventory() {
  const { vertical, event } = useEvent()
  const [tab, setTab] = useState<Tab>('all')
  const items = INVENTORY[vertical]

  const filtered = (() => {
    if (tab === 'all') return items
    if (tab === 'need_to_buy') return items.filter((i) => i.status === 'need_to_buy')
    if (tab === 'ordered') return items.filter((i) => i.status === 'ordered' || i.status === 'backordered')
    if (tab === 'packed') return items.filter((i) => i.status === 'packed' || i.status === 'loaded' || i.status === 'at_venue')
    if (tab === 'resell') return items.filter((i) => i.disposition === 'resell')
    return items
  })()

  const totalCost = items.reduce((s, i) => s + i.purchasePrice, 0)
  const totalResale = items.filter((i) => i.disposition === 'resell').reduce((s, i) => s + i.estimatedResaleValue, 0)
  const needToBuy = items.filter((i) => i.status === 'need_to_buy').length
  const ordered = items.filter((i) => i.status === 'ordered' || i.status === 'backordered').length
  const packed = items.filter((i) => i.status === 'packed' || i.status === 'loaded').length
  const resellCount = items.filter((i) => i.disposition === 'resell').length

  return (
    <>
      <PageHeader
        title="Inventory"
        subtitle={`${event.name} · ${items.length} items tracked`}
      />

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Need to Buy</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{needToBuy}</div>
              {needToBuy > 0 && <div className="text-xs text-red-500 mt-0.5">Action required</div>}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Ordered</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{ordered}</div>
              <div className="text-xs text-slate-500 mt-0.5">Awaiting delivery</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Packed / Ready</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{packed}</div>
              <div className="text-xs text-slate-500 mt-0.5">of {items.length} total</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Est. Resale</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{currency(totalResale)}</div>
              <div className="text-xs text-slate-500 mt-0.5">
                {resellCount} items · net ~{currency(totalCost - totalResale)}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={[
              'shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
              tab === t.id
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* AI nudge for resell tab */}
      {tab === 'resell' && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <div className="flex items-start gap-2">
            <Sparkles className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
            <div className="text-sm text-slate-700">
              <span className="font-semibold">AI Resale Insight:</span> {resellCount} items are marked for resale with estimated recovery of{' '}
              <span className="font-semibold text-emerald-700">{currency(totalResale)}</span>.
              {' '}Lanterns, candle holders, serving trays, and cake stands typically sell well locally.
              After the event, photograph items before breaking down and post to Facebook Marketplace within 2 weeks.
            </div>
          </div>
        </div>
      )}

      {/* Logistics view */}
      {tab === 'logistics' ? (
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-slate-900">Who's Bringing What</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3">Item</th>
                  <th className="hidden sm:table-cell px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Responsible</th>
                  <th className="hidden md:table-cell px-4 py-3">Vehicle / Transport</th>
                  <th className="hidden lg:table-cell px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <LogisticsRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3">Item</th>
                  <th className="hidden sm:table-cell px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="hidden md:table-cell px-4 py-3">After Event</th>
                  <th className="hidden lg:table-cell px-4 py-3">Responsible</th>
                  <th className="hidden lg:table-cell px-4 py-3">Location</th>
                  <th className="px-4 py-3 text-right">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-400">
                      No items in this view.
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => <ItemRow key={item.id} item={item} />)
                )}
              </tbody>
            </table>
          </div>
          {filtered.length > 0 && (
            <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
              {tab === 'all' && (
                <> · Total cost {currency(totalCost)}</>
              )}
              {' '}— click any row to expand details
            </div>
          )}
        </Card>
      )}
    </>
  )
}
