export interface ShotMember {
  id: string
  name: string
  hasHeadshot: boolean
  avatarColor: string
}

export interface ShotGroup {
  id: string
  name: string
  description: string
  members: ShotMember[]
}

const C = [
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
  '#F97316',
  '#06B6D4',
]

function member(i: number, name: string, hasHeadshot = true): ShotMember {
  return { id: `m${i}-${name.replace(/\s/g, '')}`, name, hasHeadshot, avatarColor: C[i % C.length] }
}

export const SHOT_GROUPS: ShotGroup[] = [
  {
    id: 'sg1',
    name: 'Couple + Immediate Family',
    description: 'Formal portraits with parents and siblings on both sides.',
    members: [
      member(0, 'Taylor'),
      member(1, 'Morgan'),
      member(2, 'Eleanor Taylor'),
      member(3, 'Robert Taylor'),
      member(4, 'Priya Morgan'),
      member(5, 'James Morgan'),
      member(6, 'Casey Taylor'),
      member(7, 'Ravi Morgan'),
    ],
  },
  {
    id: 'sg2',
    name: 'Wedding Party',
    description: 'Bridesmaids, groomsmen and the full party together.',
    members: [
      member(0, 'Sophia Chen'),
      member(1, 'Marcus Webb'),
      member(2, 'Aisha Okafor'),
      member(3, 'Daniel Reyes'),
      member(4, 'Grace Kim'),
      member(5, 'Nathan Brooks'),
      member(6, 'Isabella Rossi'),
      member(7, 'Liam O’Brien'),
      member(8, 'Maya Patel'),
      member(9, 'Owen Clarke'),
    ],
  },
  {
    id: 'sg3',
    name: 'Extended Family',
    description: 'Grandparents, aunts, uncles and cousins from both families.',
    members: [
      member(0, 'George Whitman'),
      member(1, 'Helen Whitman'),
      member(2, 'Arun Morgan'),
      member(3, 'Lila Morgan'),
      member(4, 'Frank Taylor'),
      member(5, 'Dot Taylor'),
      member(6, 'Cousin Jess', false),
      member(7, 'Cousin Theo'),
      member(8, 'Aunt Carol'),
      member(9, 'Uncle Pete'),
      member(10, 'Niam Morgan', false),
      member(11, 'Sara Whitman'),
    ],
  },
  {
    id: 'sg4',
    name: 'Special Friend Groups',
    description: 'College crew, work friends and childhood besties.',
    members: [
      member(0, 'Hannah Goldberg'),
      member(1, 'Daniel Reyes'),
      member(2, 'Grace Kim'),
      member(3, 'Nathan Brooks'),
      member(4, 'Liam O’Brien'),
      member(5, 'Sophia Chen'),
    ],
  },
]
