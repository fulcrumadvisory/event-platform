import type { EventVertical } from './events'

export type TaskStatus = 'done' | 'in_progress' | 'upcoming' | 'overdue'

export interface Task {
  id: string
  title: string
  owner: string
  due: string
  dueLabel: string
  status: TaskStatus
  milestone: boolean
}

export const WEDDING_TASKS: Task[] = [
  { id: 'tk1', title: 'Sign venue contract & pay deposit', owner: 'Planner', due: '2026-03-01', dueLabel: 'Mar 1, 2026', status: 'done', milestone: true },
  { id: 'tk2', title: 'Book photographer', owner: 'Couple', due: '2026-05-15', dueLabel: 'May 15, 2026', status: 'done', milestone: true },
  { id: 'tk3', title: 'Finalize catering contract', owner: 'Planner', due: '2026-07-10', dueLabel: 'Jul 10, 2026', status: 'in_progress', milestone: true },
  { id: 'tk4', title: 'Send save-the-dates', owner: 'Couple', due: '2026-07-20', dueLabel: 'Jul 20, 2026', status: 'upcoming', milestone: false },
  { id: 'tk5', title: 'Book florist', owner: 'Planner', due: '2026-08-01', dueLabel: 'Aug 1, 2026', status: 'upcoming', milestone: true },
  { id: 'tk6', title: 'Order invitations', owner: 'Couple', due: '2026-09-15', dueLabel: 'Sep 15, 2026', status: 'upcoming', milestone: false },
  { id: 'tk7', title: 'Confirm rain contingency plan', owner: 'Planner', due: '2027-04-01', dueLabel: 'Apr 1, 2027', status: 'upcoming', milestone: true },
  { id: 'tk8', title: 'Final headcount to caterer', owner: 'Couple', due: '2027-06-01', dueLabel: 'Jun 1, 2027', status: 'upcoming', milestone: true },
]

export const CORPORATE_TASKS: Task[] = [
  { id: 'ck1', title: 'Confirm venue & room block', owner: 'Event Mgr', due: '2026-04-01', dueLabel: 'Apr 1, 2026', status: 'done', milestone: true },
  { id: 'ck2', title: 'Lock keynote speaker', owner: 'Event Mgr', due: '2026-06-15', dueLabel: 'Jun 15, 2026', status: 'in_progress', milestone: true },
  { id: 'ck3', title: 'Countersign A/V contract', owner: 'Event Mgr', due: '2026-07-01', dueLabel: 'Jul 1, 2026', status: 'upcoming', milestone: true },
  { id: 'ck4', title: 'Open attendee registration', owner: 'Marketing', due: '2026-07-15', dueLabel: 'Jul 15, 2026', status: 'upcoming', milestone: false },
  { id: 'ck5', title: 'Finalize agenda & breakouts', owner: 'Event Mgr', due: '2026-08-10', dueLabel: 'Aug 10, 2026', status: 'upcoming', milestone: true },
  { id: 'ck6', title: 'Ship attendee welcome kits', owner: 'Operations', due: '2026-09-01', dueLabel: 'Sep 1, 2026', status: 'upcoming', milestone: false },
  { id: 'ck7', title: 'Run A/V tech rehearsal', owner: 'A/V Vendor', due: '2026-09-17', dueLabel: 'Sep 17, 2026', status: 'upcoming', milestone: true },
]

export const TASKS: Record<EventVertical, Task[]> = {
  wedding: WEDDING_TASKS,
  corporate: CORPORATE_TASKS,
}

export interface AiTip {
  id: string
  title: string
  body: string
  severity: 'info' | 'warn' | 'risk'
}

export const WEDDING_TIPS: AiTip[] = [
  { id: 'wt1', title: 'Rain tent not budgeted', body: 'Outdoor June ceremonies average $1,800–3,200 for a contingency tent. Reserve it before peak-season inventory sells out.', severity: 'warn' },
  { id: 'wt2', title: 'Force majeure clause missing', body: 'Your venue contract has no force majeure language. Ask Riverside Manor to add a weather/closure provision before final payment.', severity: 'risk' },
  { id: 'wt3', title: 'Florist still unbooked at 65% spend', body: 'Florals run ~$4,000 at your guest count. Booking now locks 2026 pricing and your preferred designer.', severity: 'info' },
]

export const CORPORATE_TIPS: AiTip[] = [
  { id: 'cct1', title: 'A/V contract uncountersigned', body: 'StageCraft A/V is unconfirmed 12 weeks out. Securing them protects your $14,500 line and the keynote production plan.', severity: 'warn' },
  { id: 'cct2', title: 'No cancellation insurance', body: 'A $62K event with non-refundable deposits should carry cancellation coverage — typically $900–1,800.', severity: 'risk' },
  { id: 'cct3', title: 'Speaker travel not captured', body: 'Keynote flights and lodging (~$1,500–2,500) are missing from the Travel line. Add them to avoid a budget surprise.', severity: 'info' },
]

export const AI_TIPS: Record<EventVertical, AiTip[]> = {
  wedding: WEDDING_TIPS,
  corporate: CORPORATE_TIPS,
}
