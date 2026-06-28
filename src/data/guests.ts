import type { EventVertical } from './events'

export type RsvpStatus = 'confirmed' | 'pending' | 'declined'
export type Meal = 'chicken' | 'beef' | 'fish' | 'vegetarian' | 'vegan' | 'kids' | 'none'

export interface Guest {
  id: string
  name: string
  email: string
  party: string
  group: string
  rsvp: RsvpStatus
  meal: Meal
  plusOne: boolean
  avatarColor: string
  table?: string
}

const COLORS = [
  '#6C47FF',
  '#10B981',
  '#F59E0B',
  '#3B82F6',
  '#EC4899',
  '#14B8A6',
  '#8B5CF6',
  '#EF4444',
  '#0EA5E9',
  '#84CC16',
]

export function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export const WEDDING_GUESTS: Guest[] = [
  { id: 'g1', name: 'Eleanor Taylor', email: 'eleanor.t@email.com', party: 'Taylor Family', group: 'Immediate Family', rsvp: 'confirmed', meal: 'fish', plusOne: false, avatarColor: COLORS[0], table: 'Head Table' },
  { id: 'g2', name: 'Robert Taylor', email: 'robert.t@email.com', party: 'Taylor Family', group: 'Immediate Family', rsvp: 'confirmed', meal: 'beef', plusOne: false, avatarColor: COLORS[1], table: 'Head Table' },
  { id: 'g3', name: 'Priya Morgan', email: 'priya.m@email.com', party: 'Morgan Family', group: 'Immediate Family', rsvp: 'confirmed', meal: 'vegetarian', plusOne: false, avatarColor: COLORS[2], table: 'Head Table' },
  { id: 'g4', name: 'James Morgan', email: 'james.m@email.com', party: 'Morgan Family', group: 'Immediate Family', rsvp: 'confirmed', meal: 'chicken', plusOne: false, avatarColor: COLORS[3], table: 'Head Table' },
  { id: 'g5', name: 'Sophia Chen', email: 'sophia.c@email.com', party: 'Wedding Party', group: 'Wedding Party', rsvp: 'confirmed', meal: 'fish', plusOne: true, avatarColor: COLORS[4], table: 'Table 1' },
  { id: 'g6', name: 'Marcus Webb', email: 'marcus.w@email.com', party: 'Wedding Party', group: 'Wedding Party', rsvp: 'confirmed', meal: 'beef', plusOne: false, avatarColor: COLORS[5], table: 'Table 1' },
  { id: 'g7', name: 'Aisha Okafor', email: 'aisha.o@email.com', party: 'Wedding Party', group: 'Wedding Party', rsvp: 'pending', meal: 'none', plusOne: true, avatarColor: COLORS[6], table: 'Table 1' },
  { id: 'g8', name: 'Daniel Reyes', email: 'daniel.r@email.com', party: 'Friends', group: 'College Friends', rsvp: 'confirmed', meal: 'vegan', plusOne: true, avatarColor: COLORS[7], table: 'Table 2' },
  { id: 'g9', name: 'Hannah Goldberg', email: 'hannah.g@email.com', party: 'Friends', group: 'College Friends', rsvp: 'declined', meal: 'none', plusOne: false, avatarColor: COLORS[8], table: '—' },
  { id: 'g10', name: 'Liam O’Brien', email: 'liam.o@email.com', party: 'Friends', group: 'College Friends', rsvp: 'confirmed', meal: 'chicken', plusOne: true, avatarColor: COLORS[9], table: 'Table 2' },
  { id: 'g11', name: 'Grace Kim', email: 'grace.k@email.com', party: 'Work', group: 'Work Friends', rsvp: 'pending', meal: 'none', plusOne: false, avatarColor: COLORS[0], table: 'Table 3' },
  { id: 'g12', name: 'Nathan Brooks', email: 'nathan.b@email.com', party: 'Work', group: 'Work Friends', rsvp: 'confirmed', meal: 'beef', plusOne: false, avatarColor: COLORS[1], table: 'Table 3' },
  { id: 'g13', name: 'Isabella Rossi', email: 'isabella.r@email.com', party: 'Extended Family', group: 'Extended Family', rsvp: 'confirmed', meal: 'fish', plusOne: true, avatarColor: COLORS[2], table: 'Table 4' },
  { id: 'g14', name: 'George Whitman', email: 'george.w@email.com', party: 'Extended Family', group: 'Extended Family', rsvp: 'pending', meal: 'none', plusOne: false, avatarColor: COLORS[3], table: 'Table 4' },
  { id: 'g15', name: 'Maya Patel', email: 'maya.p@email.com', party: 'Extended Family', group: 'Extended Family', rsvp: 'confirmed', meal: 'kids', plusOne: false, avatarColor: COLORS[4], table: 'Table 4' },
]

export const CORPORATE_GUESTS: Guest[] = [
  { id: 'a1', name: 'Karen Mitchell', email: 'k.mitchell@acme.com', party: 'Executive', group: 'C-Suite', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[0], table: 'VIP' },
  { id: 'a2', name: 'David Osei', email: 'd.osei@acme.com', party: 'Executive', group: 'C-Suite', rsvp: 'confirmed', meal: 'vegetarian', plusOne: false, avatarColor: COLORS[1], table: 'VIP' },
  { id: 'a3', name: 'Lena Fischer', email: 'l.fischer@acme.com', party: 'Sales', group: 'Sales Leadership', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[2], table: 'Table A' },
  { id: 'a4', name: 'Tom Nakamura', email: 't.nakamura@acme.com', party: 'Sales', group: 'Sales Leadership', rsvp: 'pending', meal: 'none', plusOne: false, avatarColor: COLORS[3], table: 'Table A' },
  { id: 'a5', name: 'Rachel Adams', email: 'r.adams@acme.com', party: 'Engineering', group: 'Eng Leadership', rsvp: 'confirmed', meal: 'vegan', plusOne: false, avatarColor: COLORS[4], table: 'Table B' },
  { id: 'a6', name: 'Sam Olsen', email: 's.olsen@acme.com', party: 'Engineering', group: 'Eng Leadership', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[5], table: 'Table B' },
  { id: 'a7', name: 'Nadia Haddad', email: 'n.haddad@acme.com', party: 'Marketing', group: 'Marketing', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[6], table: 'Table C' },
  { id: 'a8', name: 'Chris Boyle', email: 'c.boyle@acme.com', party: 'Marketing', group: 'Marketing', rsvp: 'declined', meal: 'none', plusOne: false, avatarColor: COLORS[7], table: '—' },
  { id: 'a9', name: 'Yuki Tanaka', email: 'y.tanaka@acme.com', party: 'Product', group: 'Product', rsvp: 'confirmed', meal: 'fish', plusOne: false, avatarColor: COLORS[8], table: 'Table D' },
  { id: 'a10', name: 'Omar Farouk', email: 'o.farouk@acme.com', party: 'Product', group: 'Product', rsvp: 'pending', meal: 'none', plusOne: false, avatarColor: COLORS[9], table: 'Table D' },
  { id: 'a11', name: 'Beth Carlson', email: 'b.carlson@acme.com', party: 'Operations', group: 'Operations', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[0], table: 'Table E' },
  { id: 'a12', name: 'Victor Hugo', email: 'v.hugo@acme.com', party: 'Operations', group: 'Operations', rsvp: 'confirmed', meal: 'vegetarian', plusOne: false, avatarColor: COLORS[1], table: 'Table E' },
  { id: 'a13', name: 'Amara Diallo', email: 'a.diallo@acme.com', party: 'Finance', group: 'Finance', rsvp: 'confirmed', meal: 'none', plusOne: false, avatarColor: COLORS[2], table: 'Table F' },
  { id: 'a14', name: 'Paul Greer', email: 'p.greer@acme.com', party: 'Finance', group: 'Finance', rsvp: 'pending', meal: 'none', plusOne: false, avatarColor: COLORS[3], table: 'Table F' },
  { id: 'a15', name: 'Mei Lin', email: 'm.lin@acme.com', party: 'People', group: 'People Ops', rsvp: 'confirmed', meal: 'vegan', plusOne: false, avatarColor: COLORS[4], table: 'Table G' },
]

export const GUESTS: Record<EventVertical, Guest[]> = {
  wedding: WEDDING_GUESTS,
  corporate: CORPORATE_GUESTS,
}
