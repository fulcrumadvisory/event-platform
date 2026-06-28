import type { EventVertical } from './events'

export type ContractStatus = 'signed' | 'pending' | 'not_booked' | 'review'
export type PaymentStatus = 'paid' | 'partial' | 'unpaid' | 'na'

export interface Vendor {
  id: string
  name: string
  category: string
  contact: string
  email: string
  phone: string
  contract: ContractStatus
  payment: PaymentStatus
  total: number
  paid: number
  avatarColor: string
}

export const WEDDING_VENDORS: Vendor[] = [
  { id: 'v1', name: 'Riverside Manor', category: 'Venue', contact: 'Diane Hartwell', email: 'events@riversidemanor.com', phone: '(845) 555-0142', contract: 'signed', payment: 'partial', total: 18000, paid: 9000, avatarColor: '#6C47FF' },
  { id: 'v2', name: 'Golden Hour Studio', category: 'Photography', contact: 'Marco Vidal', email: 'marco@goldenhour.studio', phone: '(212) 555-0188', contract: 'signed', payment: 'partial', total: 5200, paid: 2600, avatarColor: '#10B981' },
  { id: 'v3', name: 'Hudson Table Catering', category: 'Catering', contact: 'Renee Boudreau', email: 'renee@hudsontable.com', phone: '(845) 555-0233', contract: 'pending', payment: 'unpaid', total: 11400, paid: 0, avatarColor: '#F59E0B' },
  { id: 'v4', name: 'Willow & Vine Florals', category: 'Florist', contact: 'Tessa Lane', email: 'hello@willowvine.co', phone: '(917) 555-0119', contract: 'not_booked', payment: 'na', total: 3800, paid: 0, avatarColor: '#EC4899' },
  { id: 'v5', name: 'Beat Drop DJ Co.', category: 'Entertainment', contact: 'Andre Cole', email: 'andre@beatdrop.dj', phone: '(646) 555-0177', contract: 'signed', payment: 'partial', total: 2400, paid: 1200, avatarColor: '#3B82F6' },
  { id: 'v6', name: 'Sweet Crumb Bakery', category: 'Cake & Desserts', contact: 'Yvette Park', email: 'orders@sweetcrumb.com', phone: '(718) 555-0150', contract: 'review', payment: 'unpaid', total: 1450, paid: 0, avatarColor: '#14B8A6' },
  { id: 'v7', name: 'Lux Transit', category: 'Transportation', contact: 'Frank DeLuca', email: 'book@luxtransit.com', phone: '(845) 555-0290', contract: 'not_booked', payment: 'na', total: 2200, paid: 0, avatarColor: '#8B5CF6' },
  { id: 'v8', name: 'Glow Beauty Team', category: 'Hair & Makeup', contact: 'Simone Wright', email: 'simone@glowbeauty.team', phone: '(212) 555-0144', contract: 'signed', payment: 'unpaid', total: 1600, paid: 0, avatarColor: '#0EA5E9' },
]

export const CORPORATE_VENDORS: Vendor[] = [
  { id: 'c1', name: 'Marriott Marquis Events', category: 'Venue', contact: 'Gloria Sands', email: 'events@marquis-nyc.com', phone: '(212) 555-0300', contract: 'signed', payment: 'partial', total: 24000, paid: 12000, avatarColor: '#6C47FF' },
  { id: 'c2', name: 'StageCraft A/V', category: 'A/V Production', contact: 'Hugo Bennett', email: 'hugo@stagecraft-av.com', phone: '(212) 555-0312', contract: 'pending', payment: 'unpaid', total: 14500, paid: 0, avatarColor: '#10B981' },
  { id: 'c3', name: 'Metro Catering Group', category: 'Catering', contact: 'Paulette Nguyen', email: 'p.nguyen@metrocater.com', phone: '(917) 555-0341', contract: 'signed', payment: 'partial', total: 9800, paid: 4900, avatarColor: '#F59E0B' },
  { id: 'c4', name: 'BrightDeck Design', category: 'Marketing & Branding', contact: 'Iris Calloway', email: 'iris@brightdeck.co', phone: '(646) 555-0358', contract: 'signed', payment: 'paid', total: 4200, paid: 4200, avatarColor: '#EC4899' },
  { id: 'c5', name: 'Apex Travel Mgmt', category: 'Travel & Lodging', contact: 'Derek Shah', email: 'derek@apextravel.com', phone: '(800) 555-0190', contract: 'review', payment: 'unpaid', total: 6300, paid: 0, avatarColor: '#3B82F6' },
  { id: 'c6', name: 'KeynotePro Talent', category: 'Speaker Bureau', contact: 'Monica Tran', email: 'monica@keynotepro.com', phone: '(310) 555-0212', contract: 'pending', payment: 'unpaid', total: 7500, paid: 0, avatarColor: '#8B5CF6' },
  { id: 'c7', name: 'Streamline Tech', category: 'Event App & Tech', contact: 'Ben Carter', email: 'ben@streamline.tech', phone: '(415) 555-0277', contract: 'signed', payment: 'paid', total: 2800, paid: 2800, avatarColor: '#14B8A6' },
  { id: 'c8', name: 'Civic Security Partners', category: 'Security', contact: 'Rosa Mendez', email: 'rosa@civicsecure.com', phone: '(212) 555-0399', contract: 'not_booked', payment: 'na', total: 3100, paid: 0, avatarColor: '#0EA5E9' },
]

export const VENDORS: Record<EventVertical, Vendor[]> = {
  wedding: WEDDING_VENDORS,
  corporate: CORPORATE_VENDORS,
}
