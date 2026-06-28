import { CheckCircle2, Clock, CircleDashed, Flag } from 'lucide-react'
import { useEvent } from '../EventContext'
import { TASKS, type TaskStatus } from '../data/tasks'
import { Card, PageHeader, Badge } from '../components/ui'

const STATUS: Record<
  TaskStatus,
  { tone: 'green' | 'amber' | 'slate' | 'red'; label: string }
> = {
  done: { tone: 'green', label: 'Done' },
  in_progress: { tone: 'amber', label: 'In progress' },
  upcoming: { tone: 'slate', label: 'Upcoming' },
  overdue: { tone: 'red', label: 'Overdue' },
}

function StatusDot({ status }: { status: TaskStatus }) {
  if (status === 'done')
    return <CheckCircle2 className="h-5 w-5 text-emerald-500" />
  if (status === 'in_progress')
    return <Clock className="h-5 w-5 text-amber-500" />
  return <CircleDashed className="h-5 w-5 text-slate-300" />
}

export function Timeline() {
  const { vertical } = useEvent()
  const tasks = TASKS[vertical]
  const isAgenda = vertical === 'corporate'

  return (
    <>
      <PageHeader
        title={isAgenda ? 'Agenda & Workback' : 'Timeline'}
        subtitle="AI-generated workback schedule from booking to day-of."
      />

      <Card className="p-0">
        <ol className="relative">
          {tasks.map((t, i) => (
            <li
              key={t.id}
              className="relative flex gap-4 px-5 py-4 last:rounded-b-xl"
            >
              {/* connector line */}
              {i < tasks.length - 1 && (
                <span className="absolute left-[2.05rem] top-12 h-[calc(100%-1.5rem)] w-px bg-slate-200" />
              )}
              <div className="z-10 mt-0.5">
                <StatusDot status={t.status} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {t.title}
                  </span>
                  {t.milestone && (
                    <span className="inline-flex items-center gap-1 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                      <Flag className="h-3 w-3" /> Milestone
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  Owner: {t.owner} · Due {t.dueLabel}
                </div>
              </div>
              <Badge tone={STATUS[t.status].tone}>
                {STATUS[t.status].label}
              </Badge>
            </li>
          ))}
        </ol>
      </Card>
    </>
  )
}
