import type { EventVertical } from './events'

export interface BudgetCategory {
  id: string
  name: string
  planned: number
  actual: number
}

export interface TbdItem {
  id: string
  label: string
  lowEstimate: number
  highEstimate: number
  reason: string
}

export const WEDDING_BUDGET: BudgetCategory[] = [
  { id: 'b1', name: 'Venue & Rentals', planned: 18000, actual: 18000 },
  { id: 'b2', name: 'Catering & Bar', planned: 12000, actual: 11400 },
  { id: 'b3', name: 'Photography & Video', planned: 5500, actual: 5200 },
  { id: 'b4', name: 'Florals & Décor', planned: 4000, actual: 0 },
  { id: 'b5', name: 'Entertainment', planned: 2500, actual: 2400 },
  { id: 'b6', name: 'Attire & Beauty', planned: 3000, actual: 1600 },
  { id: 'b7', name: 'Stationery', planned: 1200, actual: 950 },
  { id: 'b8', name: 'Transportation', planned: 1300, actual: 0 },
]

export const CORPORATE_BUDGET: BudgetCategory[] = [
  { id: 'cb1', name: 'Venue', planned: 24000, actual: 24000 },
  { id: 'cb2', name: 'A/V', planned: 14500, actual: 0 },
  { id: 'cb3', name: 'Catering', planned: 10000, actual: 9800 },
  { id: 'cb4', name: 'Marketing', planned: 4500, actual: 4200 },
  { id: 'cb5', name: 'Travel', planned: 6500, actual: 0 },
  { id: 'cb6', name: 'Speakers', planned: 7500, actual: 0 },
  { id: 'cb7', name: 'Technology', planned: 3000, actual: 2800 },
  { id: 'cb8', name: 'Contingency', planned: 3000, actual: 0 },
]

export const BUDGETS: Record<EventVertical, BudgetCategory[]> = {
  wedding: WEDDING_BUDGET,
  corporate: CORPORATE_BUDGET,
}

export const WEDDING_TBD: TbdItem[] = [
  { id: 't1', label: 'Rain tent', lowEstimate: 1800, highEstimate: 3200, reason: 'Outdoor ceremony with June weather risk — no contingency structure budgeted.' },
  { id: 't2', label: 'Vendor meals', lowEstimate: 600, highEstimate: 900, reason: '8 vendors on site for a full day typically require hot meals per contract.' },
  { id: 't3', label: 'Gratuities', lowEstimate: 1200, highEstimate: 2000, reason: 'Industry standard 15–20% across catering, transport and beauty teams.' },
  { id: 't4', label: 'Overtime', lowEstimate: 400, highEstimate: 800, reason: 'DJ and photographer contracts end at 10pm — receptions often run later.' },
  { id: 't5', label: 'Marriage license', lowEstimate: 35, highEstimate: 150, reason: 'Required in all states; fee and waiting period vary by county.' },
]

export const CORPORATE_TBD: TbdItem[] = [
  { id: 'ct1', label: 'Event cancellation insurance', lowEstimate: 900, highEstimate: 1800, reason: 'No coverage quoted yet for a $62K spend with non-refundable deposits.' },
  { id: 'ct2', label: 'A/V overtime', lowEstimate: 600, highEstimate: 1200, reason: 'Agenda runs past 6pm; union A/V crews bill overtime after 8 hours.' },
  { id: 'ct3', label: 'Speaker travel', lowEstimate: 1500, highEstimate: 2500, reason: 'Keynote flights and lodging not yet captured in the Travel line.' },
  { id: 'ct4', label: 'On-site Wi-Fi upgrade', lowEstimate: 800, highEstimate: 1400, reason: '85 attendees streaming live demos exceed standard venue bandwidth.' },
  { id: 'ct5', label: 'Attendee gifts / swag', lowEstimate: 1000, highEstimate: 1700, reason: 'Branded welcome kits typical for leadership summits at this scale.' },
]

export const TBD_ITEMS: Record<EventVertical, TbdItem[]> = {
  wedding: WEDDING_TBD,
  corporate: CORPORATE_TBD,
}
