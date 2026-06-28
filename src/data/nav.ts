import type { EventVertical, Role } from './events'

export interface NavItem {
  to: string
  /** Label for the wedding vertical. */
  weddingLabel: string
  /** Label for the corporate vertical. */
  corporateLabel: string
  icon: string // lucide icon name
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', weddingLabel: 'Dashboard', corporateLabel: 'Dashboard', icon: 'LayoutDashboard' },
  { to: '/budget', weddingLabel: 'Budget', corporateLabel: 'Budget', icon: 'Wallet' },
  { to: '/guests', weddingLabel: 'Guests', corporateLabel: 'Attendees', icon: 'Users' },
  { to: '/vendors', weddingLabel: 'Vendors', corporateLabel: 'Vendors', icon: 'Store' },
  { to: '/timeline', weddingLabel: 'Timeline', corporateLabel: 'Agenda', icon: 'CalendarClock' },
  { to: '/inventory', weddingLabel: 'Inventory', corporateLabel: 'Inventory', icon: 'Package' },
  { to: '/responsibility', weddingLabel: 'Responsibility', corporateLabel: 'Responsibility', icon: 'ClipboardCheck' },
  { to: '/contracts', weddingLabel: 'Contracts', corporateLabel: 'Contracts', icon: 'FileText' },
  { to: '/insurance', weddingLabel: 'Insurance', corporateLabel: 'Insurance', icon: 'ShieldCheck' },
  { to: '/payments', weddingLabel: 'Payments', corporateLabel: 'Payments', icon: 'CreditCard' },
  { to: '/marketplace', weddingLabel: 'Marketplace', corporateLabel: 'Marketplace', icon: 'ShoppingBag' },
  { to: '/shot-list', weddingLabel: 'Shot List', corporateLabel: 'Speakers', icon: 'Camera' },
]

/** Routes each role is allowed to see. Roles not listed see everything. */
const ROLE_VISIBILITY: Partial<Record<Role, string[]>> = {
  // Wedding
  guest: ['/timeline', '/guests'],
  photographer: ['/shot-list', '/timeline'],
  caterer: ['/guests', '/timeline', '/vendors'],
  parent: ['/dashboard', '/budget', '/guests', '/timeline'],
  // Corporate
  employee: ['/timeline', '/guests'],
  speaker: ['/timeline', '/shot-list'],
  vendor: ['/contracts', '/payments', '/vendors'],
}

export function visibleNav(role: Role, _vertical: EventVertical): NavItem[] {
  // Labels switch per vertical via navLabel(); the same routes are available in
  // both verticals (Shot List ↔ Speakers, Guests ↔ Attendees, etc.).
  const allowed = ROLE_VISIBILITY[role]
  return allowed ? NAV_ITEMS.filter((i) => allowed.includes(i.to)) : NAV_ITEMS
}

export function navLabel(item: NavItem, vertical: EventVertical): string {
  return vertical === 'wedding' ? item.weddingLabel : item.corporateLabel
}
