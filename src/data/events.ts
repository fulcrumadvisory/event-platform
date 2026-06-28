export type EventVertical = 'wedding' | 'corporate'

export type WeddingRole =
  | 'owner'
  | 'planner'
  | 'parent'
  | 'guest'
  | 'photographer'
  | 'caterer'

export type CorporateRole =
  | 'manager'
  | 'employee'
  | 'speaker'
  | 'vendor'

export type Role = WeddingRole | CorporateRole

export interface RoleDef {
  id: Role
  label: string
  vertical: EventVertical
  description: string
}

export const WEDDING_ROLES: RoleDef[] = [
  { id: 'owner', label: 'Couple / Owner', vertical: 'wedding', description: 'Full access to every workspace' },
  { id: 'planner', label: 'Planner', vertical: 'wedding', description: 'Manages vendors, timeline & budget' },
  { id: 'parent', label: 'Parent', vertical: 'wedding', description: 'Contributes to budget & guest list' },
  { id: 'guest', label: 'Guest', vertical: 'wedding', description: 'Schedule, maps & RSVP only' },
  { id: 'photographer', label: 'Photographer', vertical: 'wedding', description: 'Shot list & day-of timeline' },
  { id: 'caterer', label: 'Caterer', vertical: 'wedding', description: 'Guest counts, timeline & contacts' },
]

export const CORPORATE_ROLES: RoleDef[] = [
  { id: 'manager', label: 'Event Manager', vertical: 'corporate', description: 'Full access to every workspace' },
  { id: 'employee', label: 'Employee', vertical: 'corporate', description: 'Agenda, maps & registration' },
  { id: 'speaker', label: 'Speaker', vertical: 'corporate', description: 'Agenda & A/V requirements' },
  { id: 'vendor', label: 'Vendor', vertical: 'corporate', description: 'Contracts, payments & contacts' },
]

export interface EventInfo {
  id: string
  vertical: EventVertical
  name: string
  tagline: string
  date: string // ISO
  dateLabel: string
  venue: string
  location: string
  headcountLabel: string
  headcount: number
  budget: number
  budgetSpent: number
  rsvpConfirmed: number
  rsvpInvited: number
  riskNotes: string[]
  outdoor: boolean
}

export const WEDDING_EVENT: EventInfo = {
  id: 'taylor-morgan',
  vertical: 'wedding',
  name: 'Taylor & Morgan Wedding',
  tagline: 'A riverside celebration',
  date: '2027-06-14',
  dateLabel: 'June 14, 2027',
  venue: 'Riverside Manor',
  location: 'Riverside Manor · Hudson Valley, NY',
  headcountLabel: '152 guests',
  headcount: 152,
  budget: 47500,
  budgetSpent: 31200,
  rsvpConfirmed: 89,
  rsvpInvited: 152,
  outdoor: true,
  riskNotes: [
    'Outdoor ceremony in June — rain contingency not yet budgeted',
    'DJ and photographer contracts end at 10pm — overtime risk',
    'Venue force majeure clause appears absent in contract',
  ],
}

export const CORPORATE_EVENT: EventInfo = {
  id: 'acme-q3-summit',
  vertical: 'corporate',
  name: 'Acme Q3 Leadership Summit',
  tagline: 'Three days of strategy & alignment',
  date: '2026-09-18',
  dateLabel: 'Sep 18, 2026',
  venue: 'Marriott Marquis',
  location: 'Marriott Marquis · Times Square, NYC',
  headcountLabel: '85 attendees',
  headcount: 85,
  budget: 62000,
  budgetSpent: 38400,
  rsvpConfirmed: 71,
  rsvpInvited: 85,
  outdoor: false,
  riskNotes: [
    'A/V vendor contract not yet countersigned',
    'Keynote speaker travel still unconfirmed',
    'Event cancellation insurance not yet quoted',
  ],
}

export const EVENTS: Record<EventVertical, EventInfo> = {
  wedding: WEDDING_EVENT,
  corporate: CORPORATE_EVENT,
}

/** Whole days from today (2026-06-28 baseline) until the event date. */
export function daysUntil(iso: string): number {
  const target = new Date(iso + 'T00:00:00')
  const now = new Date()
  const ms = target.getTime() - now.getTime()
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)))
}
