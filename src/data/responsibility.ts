import type { EventVertical } from './events'

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'waiting'
  | 'complete'
  | 'overdue'
  | 'blocked'

export type Priority = 'high' | 'medium' | 'low'

export interface ResponsibilityTask {
  id: string
  title: string
  description?: string
  owner: string
  responsible: string
  dueDate: string
  priority: Priority
  status: TaskStatus
  category: string
  waitingOn?: string
  dependencies?: string
}

export interface PersonWorkload {
  name: string
  color: string
  open: number
  overdue: number
  inventory: number
}

export const STATUS_LABEL: Record<TaskStatus, string> = {
  not_started: 'Not Started',
  in_progress: 'In Progress',
  waiting: 'Waiting',
  complete: 'Complete',
  overdue: 'Overdue',
  blocked: 'Blocked',
}

export const WEDDING_TASKS: ResponsibilityTask[] = [
  {
    id: 'rt1', title: 'Confirm florist — final flower count',
    owner: 'Morgan', responsible: 'Planner', dueDate: '2027-05-15',
    priority: 'high', status: 'overdue', category: 'Vendor',
    waitingOn: 'Final guest count from Morgan',
  },
  {
    id: 'rt2', title: 'Review and sign venue contract amendment',
    owner: 'Taylor & Morgan', responsible: 'Morgan', dueDate: '2027-04-01',
    priority: 'high', status: 'overdue', category: 'Contract',
  },
  {
    id: 'rt3', title: 'Pack welcome bags (152)',
    owner: 'Morgan', responsible: 'Bridesmaid Team', dueDate: '2027-06-10',
    priority: 'high', status: 'not_started', category: 'Logistics',
    dependencies: 'Welcome bag contents ordered and delivered',
  },
  {
    id: 'rt4', title: 'Finalize seating chart',
    owner: 'Morgan', responsible: 'Morgan', dueDate: '2027-06-01',
    priority: 'high', status: 'in_progress', category: 'Guest Management',
    dependencies: 'All RSVPs confirmed (63 still pending)',
  },
  {
    id: 'rt5', title: 'Confirm catering final headcount',
    owner: 'Taylor', responsible: 'Planner', dueDate: '2027-05-28',
    priority: 'high', status: 'waiting', category: 'Vendor',
    waitingOn: '63 RSVPs still pending',
  },
  {
    id: 'rt6', title: 'Book shuttle transport (ceremony → reception)',
    owner: 'Taylor', responsible: 'Taylor', dueDate: '2027-04-01',
    priority: 'medium', status: 'overdue', category: 'Transportation',
  },
  {
    id: 'rt7', title: 'Create run of show document',
    owner: 'Taylor & Morgan', responsible: 'Planner', dueDate: '2027-06-07',
    priority: 'high', status: 'not_started', category: 'Planning',
    dependencies: 'Final vendor list confirmed',
  },
  {
    id: 'rt8', title: 'Confirm DJ overtime policy in contract',
    owner: 'Taylor', responsible: 'Taylor', dueDate: '2027-04-15',
    priority: 'medium', status: 'waiting', category: 'Contract',
    waitingOn: 'DJ to respond to email (sent Apr 1)',
  },
  {
    id: 'rt9', title: 'Finalize wedding day emergency kit',
    owner: 'Morgan', responsible: 'Planner', dueDate: '2027-06-07',
    priority: 'high', status: 'not_started', category: 'Logistics',
  },
  {
    id: 'rt10', title: 'Return rented arch to vendor',
    owner: 'Planner', responsible: 'Planner', dueDate: '2027-06-16',
    priority: 'medium', status: 'not_started', category: 'Post-Event',
    dependencies: 'Event complete',
  },
  {
    id: 'rt11', title: "Return Aunt Linda's beverage dispensers",
    owner: 'Taylor', responsible: 'Taylor', dueDate: '2027-06-15',
    priority: 'medium', status: 'not_started', category: 'Post-Event',
    dependencies: 'Event complete',
  },
  {
    id: 'rt12', title: 'List lanterns for resale',
    owner: 'Morgan', responsible: 'Morgan', dueDate: '2027-06-21',
    priority: 'low', status: 'not_started', category: 'Post-Event',
    dependencies: 'Event complete; items photographed',
  },
  {
    id: 'rt13', title: 'Send thank-you notes to vendors',
    owner: 'Taylor & Morgan', responsible: 'Morgan', dueDate: '2027-07-14',
    priority: 'low', status: 'not_started', category: 'Post-Event',
    dependencies: 'Event complete',
  },
  {
    id: 'rt14', title: 'Schedule hair & makeup trial',
    owner: 'Morgan', responsible: 'Morgan', dueDate: '2027-03-01',
    priority: 'medium', status: 'complete', category: 'Vendor',
  },
]

export const CORPORATE_TASKS: ResponsibilityTask[] = [
  {
    id: 'ct1', title: 'Countersign A/V vendor contract',
    owner: 'Event Manager', responsible: 'Event Manager', dueDate: '2026-07-15',
    priority: 'high', status: 'overdue', category: 'Contract',
  },
  {
    id: 'ct2', title: 'Quote event cancellation insurance',
    owner: 'Event Manager', responsible: 'Finance Lead', dueDate: '2026-07-01',
    priority: 'high', status: 'overdue', category: 'Insurance',
  },
  {
    id: 'ct3', title: 'Confirm keynote speaker travel logistics',
    owner: 'Event Manager', responsible: 'Event Manager', dueDate: '2026-07-30',
    priority: 'high', status: 'in_progress', category: 'Speakers',
    waitingOn: 'Speaker to confirm flights',
  },
  {
    id: 'ct4', title: 'Finalize attendee swag kit — approve budget',
    owner: 'Event Manager', responsible: 'Marketing', dueDate: '2026-07-20',
    priority: 'medium', status: 'waiting', category: 'Procurement',
    waitingOn: 'Budget approval from VP',
  },
  {
    id: 'ct5', title: 'Coordinate venue A/V walkthrough',
    owner: 'Event Manager', responsible: 'IT Lead', dueDate: '2026-08-01',
    priority: 'high', status: 'not_started', category: 'A/V',
    dependencies: 'A/V contract countersigned',
  },
  {
    id: 'ct6', title: 'Set up attendee registration system',
    owner: 'Event Manager', responsible: 'IT Lead', dueDate: '2026-08-15',
    priority: 'medium', status: 'in_progress', category: 'Technology',
  },
  {
    id: 'ct7', title: 'Confirm dietary requirements with catering',
    owner: 'Event Manager', responsible: 'Admin Team', dueDate: '2026-09-08',
    priority: 'medium', status: 'waiting', category: 'Catering',
    waitingOn: 'Final attendee RSVPs (14 pending)',
  },
  {
    id: 'ct8', title: 'Distribute pre-event agenda to attendees',
    owner: 'Event Manager', responsible: 'Admin Team', dueDate: '2026-09-04',
    priority: 'medium', status: 'not_started', category: 'Communications',
    dependencies: 'Final agenda approved',
  },
  {
    id: 'ct9', title: 'Order branded lanyards — restock for 90+',
    owner: 'Event Manager', responsible: 'Admin Team', dueDate: '2026-07-31',
    priority: 'low', status: 'complete', category: 'Procurement',
  },
]

export const TASKS: Record<EventVertical, ResponsibilityTask[]> = {
  wedding: WEDDING_TASKS,
  corporate: CORPORATE_TASKS,
}

export const WEDDING_WORKLOAD: PersonWorkload[] = [
  { name: 'Planner', color: '#0891B2', open: 11, overdue: 1, inventory: 5 },
  { name: 'Morgan', color: '#7C3AED', open: 8, overdue: 2, inventory: 6 },
  { name: 'Taylor', color: '#0369A1', open: 5, overdue: 1, inventory: 3 },
  { name: 'Bridesmaid Team', color: '#BE185D', open: 3, overdue: 0, inventory: 4 },
  { name: 'Mom', color: '#15803D', open: 3, overdue: 0, inventory: 5 },
  { name: 'Dad', color: '#B45309', open: 2, overdue: 0, inventory: 3 },
]

export const CORPORATE_WORKLOAD: PersonWorkload[] = [
  { name: 'Event Manager', color: '#0369A1', open: 12, overdue: 2, inventory: 4 },
  { name: 'IT Lead', color: '#7C3AED', open: 5, overdue: 0, inventory: 3 },
  { name: 'Marketing', color: '#BE185D', open: 4, overdue: 0, inventory: 2 },
  { name: 'Admin Team', color: '#15803D', open: 6, overdue: 0, inventory: 5 },
  { name: 'Finance Lead', color: '#B45309', open: 2, overdue: 1, inventory: 0 },
]

export const WORKLOADS: Record<EventVertical, PersonWorkload[]> = {
  wedding: WEDDING_WORKLOAD,
  corporate: CORPORATE_WORKLOAD,
}
