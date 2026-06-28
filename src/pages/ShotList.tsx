import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Check,
  AlertTriangle,
  Camera,
  Mic,
  Clock,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { SHOT_GROUPS } from '../data/photos'
import { Card, PageHeader, Badge, Avatar } from '../components/ui'

function WeddingShotList() {
  const [open, setOpen] = useState<string[]>([SHOT_GROUPS[0].id])
  const [done, setDone] = useState<string[]>([])

  const toggle = (id: string) =>
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  return (
    <>
      <PageHeader
        title="Shot List"
        subtitle="Photo groups for Golden Hour Studio. Check off groups as they’re captured."
      />
      <div className="space-y-3">
        {SHOT_GROUPS.map((group) => {
          const expanded = open.includes(group.id)
          const isDone = done.includes(group.id)
          const missing = group.members.filter((m) => !m.hasHeadshot)
          return (
            <Card key={group.id} className="p-0">
              <button
                type="button"
                onClick={() => toggle(group.id)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left"
              >
                {expanded ? (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-slate-400" />
                )}
                <Camera className="h-5 w-5 text-brand-500" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {group.name}
                    </span>
                    <Badge tone="slate">{group.members.length} people</Badge>
                    {missing.length > 0 && (
                      <Badge tone="red">
                        <AlertTriangle className="h-3 w-3" />
                        {missing.length} missing headshot
                        {missing.length > 1 ? 's' : ''}
                      </Badge>
                    )}
                    {isDone && <Badge tone="green">Captured</Badge>}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {group.description}
                  </p>
                </div>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation()
                    setDone((d) =>
                      d.includes(group.id)
                        ? d.filter((x) => x !== group.id)
                        : [...d, group.id],
                    )
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.stopPropagation()
                      setDone((d) =>
                        d.includes(group.id)
                          ? d.filter((x) => x !== group.id)
                          : [...d, group.id],
                      )
                    }
                  }}
                  className={[
                    'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition',
                    isDone
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-slate-300 text-slate-300 hover:border-emerald-400 hover:text-emerald-400',
                  ].join(' ')}
                  aria-label="Mark group captured"
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>

              {expanded && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <div className="flex flex-wrap gap-3">
                    {group.members.map((m) => (
                      <div
                        key={m.id}
                        className="flex flex-col items-center gap-1"
                        style={{ width: 72 }}
                      >
                        <div className="relative">
                          <Avatar
                            name={m.name}
                            color={m.avatarColor}
                            size="lg"
                            dim={!m.hasHeadshot}
                          />
                          {!m.hasHeadshot && (
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white">
                              <AlertTriangle className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </div>
                        <span className="text-center text-[11px] leading-tight text-slate-600">
                          {m.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </>
  )
}

const SPEAKERS = [
  { id: 's1', name: 'Karen Mitchell', role: 'CEO — Opening Keynote', slot: '9:00 AM', av: 'Lav mic, confidence monitor', color: '#6C47FF', confirmed: true },
  { id: 's2', name: 'Dr. Aria Voss', role: 'Guest Keynote — AI & Strategy', slot: '10:30 AM', av: 'Handheld mic, clicker, demo laptop', color: '#10B981', confirmed: false },
  { id: 's3', name: 'David Osei', role: 'CFO — Financial Outlook', slot: '1:30 PM', av: 'Podium mic, slide advancer', color: '#F59E0B', confirmed: true },
  { id: 's4', name: 'Panel: Eng Leadership', role: 'Breakout Panel (4 speakers)', slot: '3:00 PM', av: '4× lav mics, stage stools', color: '#3B82F6', confirmed: true },
]

function SpeakerManagement() {
  return (
    <>
      <PageHeader
        title="Speaker Management"
        subtitle="Keynotes, panels and their A/V requirements for the summit."
      />
      <div className="space-y-3">
        {SPEAKERS.map((s) => (
          <Card key={s.id} className="flex items-center gap-4">
            <Avatar name={s.name} color={s.color} size="lg" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-900">{s.name}</span>
                {s.confirmed ? (
                  <Badge tone="green">Confirmed</Badge>
                ) : (
                  <Badge tone="amber">Travel pending</Badge>
                )}
              </div>
              <div className="text-xs text-slate-500">{s.role}</div>
              <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {s.slot}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mic className="h-3.5 w-3.5 text-slate-400" />
                  {s.av}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}

export function ShotList() {
  const { vertical } = useEvent()
  return vertical === 'wedding' ? <WeddingShotList /> : <SpeakerManagement />
}
