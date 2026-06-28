import { useMemo, useState } from 'react'
import {
  UserPlus,
  Beef,
  Fish,
  Drumstick,
  Salad,
  Leaf,
  Baby,
  Minus,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { GUESTS, type Guest, type Meal, type RsvpStatus } from '../data/guests'
import { Card, PageHeader, Badge, Avatar } from '../components/ui'

const MEAL_ICON: Record<Meal, typeof Beef> = {
  beef: Beef,
  fish: Fish,
  chicken: Drumstick,
  vegetarian: Salad,
  vegan: Leaf,
  kids: Baby,
  none: Minus,
}

const MEAL_LABEL: Record<Meal, string> = {
  beef: 'Beef',
  fish: 'Fish',
  chicken: 'Chicken',
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  kids: 'Kids',
  none: '—',
}

const RSVP_TONE: Record<RsvpStatus, 'green' | 'amber' | 'red'> = {
  confirmed: 'green',
  pending: 'amber',
  declined: 'red',
}

export function Guests() {
  const { vertical } = useEvent()
  const base = GUESTS[vertical]
  const [extra, setExtra] = useState<Guest[]>([])
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [filter, setFilter] = useState<'all' | RsvpStatus>('all')

  const all = useMemo(() => [...extra, ...base], [extra, base])
  const rows = filter === 'all' ? all : all.filter((g) => g.rsvp === filter)

  const counts = {
    confirmed: all.filter((g) => g.rsvp === 'confirmed').length,
    pending: all.filter((g) => g.rsvp === 'pending').length,
    declined: all.filter((g) => g.rsvp === 'declined').length,
  }

  const isAttendee = vertical === 'corporate'
  const title = isAttendee ? 'Attendees' : 'Guests'

  const addGuest = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setExtra((prev) => [
      {
        id: `new-${Date.now()}`,
        name: name.trim(),
        email: email.trim() || '—',
        party: 'New',
        group: 'Recently added',
        rsvp: 'pending',
        meal: 'none',
        plusOne: false,
        avatarColor: '#6C47FF',
      },
      ...prev,
    ])
    setName('')
    setEmail('')
    setShowForm(false)
  }

  return (
    <>
      <PageHeader
        title={title}
        subtitle={`${all.length} ${isAttendee ? 'invited' : 'on the list'} · ${counts.confirmed} confirmed`}
        action={
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
          >
            <UserPlus className="h-4 w-4" /> Add {isAttendee ? 'attendee' : 'guest'}
          </button>
        }
      />

      {/* RSVP filter chips */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'confirmed', 'pending', 'declined'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={[
              'rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset',
              filter === f
                ? 'bg-brand-500 text-white ring-brand-500'
                : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-50',
            ].join(' ')}
          >
            {f === 'all'
              ? `All (${all.length})`
              : `${f} (${counts[f]})`}
          </button>
        ))}
      </div>

      {showForm && (
        <Card className="mb-4">
          <form
            onSubmit={addGuest}
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label
                htmlFor="g-name"
                className="block text-xs font-medium text-slate-500"
              >
                Full name
              </label>
              <input
                id="g-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jamie Rivera"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="g-email"
                className="block text-xs font-medium text-slate-500"
              >
                Email
              </label>
              <input
                id="g-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jamie@email.com"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Add
            </button>
          </form>
        </Card>
      )}

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">
                  {isAttendee ? 'Team' : 'Party'}
                </th>
                <th className="px-5 py-3 font-medium">RSVP</th>
                <th className="px-5 py-3 font-medium">Meal</th>
                <th className="hidden px-5 py-3 font-medium md:table-cell">
                  {isAttendee ? 'Seat' : 'Table'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((g) => {
                const MealIcon = MEAL_ICON[g.meal]
                return (
                  <tr key={g.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={g.name} color={g.avatarColor} size="sm" />
                        <div>
                          <div className="font-medium text-slate-900">
                            {g.name}
                            {g.plusOne && (
                              <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                                +1
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400">
                            {g.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">
                      {g.group}
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={RSVP_TONE[g.rsvp]}>
                        <span className="capitalize">{g.rsvp}</span>
                      </Badge>
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center gap-1.5 text-slate-600">
                        <MealIcon className="h-4 w-4 text-slate-400" />
                        {MEAL_LABEL[g.meal]}
                      </span>
                    </td>
                    <td className="hidden px-5 py-3 text-slate-600 md:table-cell">
                      {g.table ?? '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}
