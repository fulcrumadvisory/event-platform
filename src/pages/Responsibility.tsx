import { useState } from 'react'
import { CheckCircle2, Clock, AlertTriangle, Pause, Sparkles, Users } from 'lucide-react'
import { useEvent } from '../EventContext'
import { TASKS, WORKLOADS, STATUS_LABEL, type TaskStatus, type ResponsibilityTask } from '../data/responsibility'
import { Card, PageHeader, Badge } from '../components/ui'

type Tab = 'overview' | 'overdue' | 'waiting' | 'all' | 'workload'

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'waiting', label: 'Waiting / Blocked' },
  { id: 'all', label: 'All Tasks' },
  { id: 'workload', label: 'Workload' },
]

function statusTone(s: TaskStatus): 'red' | 'amber' | 'green' | 'blue' | 'slate' | 'brand' {
  if (s === 'overdue' || s === 'blocked') return 'red'
  if (s === 'waiting') return 'amber'
  if (s === 'in_progress') return 'brand'
  if (s === 'complete') return 'green'
  return 'slate'
}

function priorityTone(p: string): 'red' | 'amber' | 'slate' {
  if (p === 'high') return 'red'
  if (p === 'medium') return 'amber'
  return 'slate'
}

function TaskCard({ task }: { task: ResponsibilityTask }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-900">{task.title}</span>
            <Badge tone={priorityTone(task.priority)}>{task.priority}</Badge>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span>Owner: <span className="font-medium text-slate-700">{task.owner}</span></span>
            <span>Responsible: <span className="font-medium text-slate-700">{task.responsible}</span></span>
            <span>Due: <span className="font-medium text-slate-700">{task.dueDate}</span></span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
              {task.category}
            </span>
          </div>
          {task.waitingOn && (
            <div className="mt-1.5 flex items-center gap-1 text-xs text-amber-700">
              <Pause className="h-3.5 w-3.5 shrink-0" />
              Waiting on: {task.waitingOn}
            </div>
          )}
          {task.dependencies && !task.waitingOn && (
            <div className="mt-1.5 text-xs text-slate-500">
              Depends on: {task.dependencies}
            </div>
          )}
        </div>
        <Badge tone={statusTone(task.status)}>{STATUS_LABEL[task.status]}</Badge>
      </div>
    </div>
  )
}

function SectionHeader({
  icon,
  title,
  count,
  accent,
}: {
  icon: React.ReactNode
  title: string
  count: number
  accent: string
}) {
  return (
    <div className={`flex items-center gap-2 mb-3 pb-2 border-b ${accent}`}>
      {icon}
      <h2 className="text-sm font-bold text-slate-900">{title}</h2>
      <span className="ml-1 text-xs font-semibold text-slate-500">{count}</span>
    </div>
  )
}

export function Responsibility() {
  const { vertical, event } = useEvent()
  const [tab, setTab] = useState<Tab>('overview')
  const tasks = TASKS[vertical]
  const workload = WORKLOADS[vertical]

  const overdue = tasks.filter((t) => t.status === 'overdue')
  const inProgress = tasks.filter((t) => t.status === 'in_progress')
  const waiting = tasks.filter((t) => t.status === 'waiting' || t.status === 'blocked')
  const notStarted = tasks.filter((t) => t.status === 'not_started')
  const complete = tasks.filter((t) => t.status === 'complete')

  const showTasks = (() => {
    if (tab === 'overdue') return overdue
    if (tab === 'waiting') return waiting
    if (tab === 'all') return tasks
    return []
  })()

  return (
    <>
      <PageHeader
        title="Responsibility"
        subtitle={`${event.name} · ${tasks.length} tasks tracked`}
      />

      {/* Summary stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Overdue</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{overdue.length}</div>
              {overdue.length > 0 && <div className="text-xs text-red-500 mt-0.5">Needs attention</div>}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">In Progress</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{inProgress.length}</div>
              <div className="text-xs text-slate-500 mt-0.5">Active now</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
              <Pause className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Waiting / Blocked</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{waiting.length}</div>
              <div className="text-xs text-slate-500 mt-0.5">Waiting on others</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Complete</div>
              <div className="mt-0.5 text-2xl font-bold text-slate-900">{complete.length}</div>
              <div className="text-xs text-slate-500 mt-0.5">of {tasks.length} total</div>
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
            {t.id === 'overdue' && overdue.length > 0 && (
              <span className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold">
                {overdue.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {tab === 'overview' && (
        <div className="space-y-6">
          {/* AI nudge */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
              <div className="text-sm text-slate-700">
                <span className="font-semibold">AI Accountability:</span>{' '}
                {overdue.length > 0 && `${overdue.length} task${overdue.length > 1 ? 's are' : ' is'} overdue. `}
                {waiting.length > 0 && `${waiting.length} task${waiting.length > 1 ? 's are' : ' is'} blocked waiting on others. `}
                {notStarted.length > 0 && `${notStarted.length} task${notStarted.length > 1 ? 's have' : ' has'} not been started.`}
              </div>
            </div>
          </div>

          {/* Overdue */}
          {overdue.length > 0 && (
            <div>
              <SectionHeader
                icon={<AlertTriangle className="h-4 w-4 text-red-500" />}
                title="Overdue"
                count={overdue.length}
                accent="border-red-200"
              />
              <div className="space-y-2">
                {overdue.map((t) => <TaskCard key={t.id} task={t} />)}
              </div>
            </div>
          )}

          {/* In Progress */}
          {inProgress.length > 0 && (
            <div>
              <SectionHeader
                icon={<Clock className="h-4 w-4 text-brand-500" />}
                title="In Progress"
                count={inProgress.length}
                accent="border-brand-200"
              />
              <div className="space-y-2">
                {inProgress.map((t) => <TaskCard key={t.id} task={t} />)}
              </div>
            </div>
          )}

          {/* Waiting */}
          {waiting.length > 0 && (
            <div>
              <SectionHeader
                icon={<Pause className="h-4 w-4 text-amber-500" />}
                title="Waiting on Others"
                count={waiting.length}
                accent="border-amber-200"
              />
              <div className="space-y-2">
                {waiting.map((t) => <TaskCard key={t.id} task={t} />)}
              </div>
            </div>
          )}

          {/* Not Started */}
          {notStarted.length > 0 && (
            <div>
              <SectionHeader
                icon={<Clock className="h-4 w-4 text-slate-400" />}
                title="Not Started"
                count={notStarted.length}
                accent="border-slate-200"
              />
              <div className="space-y-2">
                {notStarted.map((t) => <TaskCard key={t.id} task={t} />)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filtered list tabs */}
      {(tab === 'overdue' || tab === 'waiting' || tab === 'all') && (
        <div className="space-y-2">
          {showTasks.length === 0 ? (
            <Card className="text-sm text-slate-500">No tasks in this view.</Card>
          ) : (
            showTasks.map((t) => <TaskCard key={t.id} task={t} />)
          )}
        </div>
      )}

      {/* Workload tab */}
      {tab === 'workload' && (
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-brand-500" />
            <h2 className="text-sm font-semibold text-slate-900">Workload by Person</h2>
          </div>
          <Card className="p-0 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3">Person</th>
                  <th className="px-4 py-3 text-center">Open Tasks</th>
                  <th className="px-4 py-3 text-center">Overdue</th>
                  <th className="px-4 py-3 text-center">Inventory Items</th>
                  <th className="px-4 py-3">Load</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {workload.map((person) => {
                  const loadPct = Math.min(100, Math.round((person.open / 15) * 100))
                  return (
                    <tr key={person.name} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: person.color }}
                          >
                            {person.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                          </span>
                          <span className="text-sm font-medium text-slate-900">{person.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm font-semibold text-slate-900">{person.open}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {person.overdue > 0 ? (
                          <Badge tone="red">{person.overdue}</Badge>
                        ) : (
                          <span className="text-sm text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm text-slate-600">{person.inventory}</span>
                      </td>
                      <td className="px-4 py-3 w-40">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${loadPct}%`, backgroundColor: person.color }}
                          />
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">{person.open} open items</div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </>
  )
}
