import type { EventVertical } from './events'

export type InventoryStatus =
  | 'need_to_buy'
  | 'watching_price'
  | 'ordered'
  | 'backordered'
  | 'delivered'
  | 'stored'
  | 'packed'
  | 'loaded'
  | 'at_venue'
  | 'setup_complete'
  | 'returned'
  | 'resold'
  | 'donated'
  | 'missing'
  | 'damaged'

export type OwnershipType =
  | 'purchased'
  | 'rented'
  | 'borrowed'
  | 'gifted'
  | 'venue_provided'
  | 'planner_provided'

export type Disposition =
  | 'keep'
  | 'resell'
  | 'donate'
  | 'return_rental'
  | 'return_to_store'
  | 'give_to_family'
  | 'reuse'
  | 'undecided'
  | 'dispose'

export interface InventoryItem {
  id: string
  name: string
  category: string
  quantityNeeded: number
  quantityOwned: number
  quantityOrdered: number
  quantityDelivered: number
  quantityPacked: number
  status: InventoryStatus
  ownershipType: OwnershipType
  disposition: Disposition
  currentLocation: string
  eventDestination: string
  owner: string
  responsible: string
  transportedBy: string
  purchasePrice: number
  estimatedResaleValue: number
  notes?: string
}

export const STATUS_LABELS: Record<InventoryStatus, string> = {
  need_to_buy: 'Need to Buy',
  watching_price: 'Watching Price',
  ordered: 'Ordered',
  backordered: 'Backordered',
  delivered: 'Delivered',
  stored: 'Stored',
  packed: 'Packed',
  loaded: 'Loaded',
  at_venue: 'At Venue',
  setup_complete: 'Setup Complete',
  returned: 'Returned',
  resold: 'Resold',
  donated: 'Donated',
  missing: 'Missing',
  damaged: 'Damaged',
}

export const DISPOSITION_LABELS: Record<Disposition, string> = {
  keep: 'Keep',
  resell: 'Resell',
  donate: 'Donate',
  return_rental: 'Return (Rental)',
  return_to_store: 'Return to Store',
  give_to_family: 'Give to Family',
  reuse: 'Reuse',
  undecided: 'Undecided',
  dispose: 'Dispose',
}

export const WEDDING_INVENTORY: InventoryItem[] = [
  {
    id: 'i1', name: 'Lanterns (set of 12)', category: 'Décor',
    quantityNeeded: 12, quantityOwned: 12, quantityOrdered: 0, quantityDelivered: 12, quantityPacked: 12,
    status: 'packed', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: 'Home Garage', eventDestination: 'Reception Tables',
    owner: 'Morgan', responsible: 'Mom', transportedBy: "Dad (Truck)",
    purchasePrice: 84, estimatedResaleValue: 55, notes: 'Bubble wrap each lantern',
  },
  {
    id: 'i2', name: 'Table Runners (18)', category: 'Décor',
    quantityNeeded: 18, quantityOwned: 18, quantityOrdered: 0, quantityDelivered: 18, quantityPacked: 0,
    status: 'stored', ownershipType: 'purchased', disposition: 'donate',
    currentLocation: 'Home Garage', eventDestination: 'Guest Tables',
    owner: 'Morgan', responsible: 'Planner', transportedBy: 'Planner Van',
    purchasePrice: 54, estimatedResaleValue: 0,
  },
  {
    id: 'i3', name: 'Arch — Geometric White', category: 'Décor',
    quantityNeeded: 1, quantityOwned: 1, quantityOrdered: 0, quantityDelivered: 1, quantityPacked: 0,
    status: 'stored', ownershipType: 'rented', disposition: 'return_rental',
    currentLocation: 'Planner Storage', eventDestination: 'Ceremony Entrance',
    owner: 'Morgan', responsible: 'Planner', transportedBy: 'Planner Van',
    purchasePrice: 0, estimatedResaleValue: 0, notes: 'Return to vendor within 48 hrs of event',
  },
  {
    id: 'i4', name: 'Candle Holders (30)', category: 'Décor',
    quantityNeeded: 30, quantityOwned: 30, quantityOrdered: 0, quantityDelivered: 30, quantityPacked: 30,
    status: 'packed', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: 'Storage Box 2', eventDestination: 'Guest Tables',
    owner: 'Morgan', responsible: 'Bridesmaid Team', transportedBy: 'Maid of Honor (SUV)',
    purchasePrice: 90, estimatedResaleValue: 60,
  },
  {
    id: 'i5', name: 'Backdrop — White Florals', category: 'Décor',
    quantityNeeded: 1, quantityOwned: 0, quantityOrdered: 1, quantityDelivered: 0, quantityPacked: 0,
    status: 'ordered', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: 'In Transit', eventDestination: 'Sweetheart Table',
    owner: 'Morgan', responsible: 'Morgan', transportedBy: 'TBD',
    purchasePrice: 145, estimatedResaleValue: 90, notes: 'ETA Jun 30 — check tracking',
  },
  {
    id: 'i6', name: 'Vases (12)', category: 'Décor',
    quantityNeeded: 12, quantityOwned: 6, quantityOrdered: 6, quantityDelivered: 0, quantityPacked: 0,
    status: 'ordered', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: 'Home / In Transit', eventDestination: 'Ceremony + Reception',
    owner: 'Morgan', responsible: 'Morgan', transportedBy: 'TBD',
    purchasePrice: 72, estimatedResaleValue: 0,
  },
  {
    id: 'i7', name: 'Guest Book', category: 'Guest Experience',
    quantityNeeded: 1, quantityOwned: 1, quantityOrdered: 0, quantityDelivered: 1, quantityPacked: 1,
    status: 'packed', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: 'Maid of Honor Bag', eventDestination: 'Welcome Table',
    owner: 'Morgan', responsible: 'Maid of Honor', transportedBy: 'Maid of Honor (SUV)',
    purchasePrice: 28, estimatedResaleValue: 0,
  },
  {
    id: 'i8', name: 'Card Box', category: 'Guest Experience',
    quantityNeeded: 1, quantityOwned: 1, quantityOrdered: 0, quantityDelivered: 1, quantityPacked: 1,
    status: 'packed', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: 'Maid of Honor Bag', eventDestination: 'Gift Table',
    owner: 'Taylor', responsible: 'Maid of Honor', transportedBy: 'Maid of Honor (SUV)',
    purchasePrice: 32, estimatedResaleValue: 0,
  },
  {
    id: 'i9', name: 'Welcome Bags (152)', category: 'Guest Experience',
    quantityNeeded: 152, quantityOwned: 0, quantityOrdered: 0, quantityDelivered: 0, quantityPacked: 0,
    status: 'need_to_buy', ownershipType: 'purchased', disposition: 'dispose',
    currentLocation: '—', eventDestination: 'Hotel Drop',
    owner: 'Morgan', responsible: 'Bridesmaid Team', transportedBy: 'TBD',
    purchasePrice: 456, estimatedResaleValue: 0, notes: 'Need contents finalized first',
  },
  {
    id: 'i10', name: 'Table Numbers (20)', category: 'Guest Experience',
    quantityNeeded: 20, quantityOwned: 20, quantityOrdered: 0, quantityDelivered: 20, quantityPacked: 20,
    status: 'packed', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: 'Storage Box 1', eventDestination: 'Guest Tables',
    owner: 'Morgan', responsible: 'Planner', transportedBy: 'Planner Van',
    purchasePrice: 40, estimatedResaleValue: 25,
  },
  {
    id: 'i11', name: 'Serving Trays (6)', category: 'Serving',
    quantityNeeded: 6, quantityOwned: 6, quantityOrdered: 0, quantityDelivered: 6, quantityPacked: 6,
    status: 'packed', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: "Mom's House", eventDestination: 'Venue Kitchen',
    owner: 'Taylor', responsible: 'Mom', transportedBy: "Dad (SUV)",
    purchasePrice: 120, estimatedResaleValue: 85, notes: 'Packed in padded tote',
  },
  {
    id: 'i12', name: 'Cake Stand', category: 'Serving',
    quantityNeeded: 1, quantityOwned: 1, quantityOrdered: 0, quantityDelivered: 1, quantityPacked: 1,
    status: 'packed', ownershipType: 'purchased', disposition: 'resell',
    currentLocation: "Mom's House", eventDestination: 'Dessert Table',
    owner: 'Morgan', responsible: 'Mom', transportedBy: "Dad (SUV)",
    purchasePrice: 48, estimatedResaleValue: 30,
  },
  {
    id: 'i13', name: 'Beverage Dispensers (3)', category: 'Serving',
    quantityNeeded: 3, quantityOwned: 3, quantityOrdered: 0, quantityDelivered: 3, quantityPacked: 0,
    status: 'stored', ownershipType: 'borrowed', disposition: 'return_rental',
    currentLocation: "Aunt Linda's Garage", eventDestination: 'Bar Area',
    owner: 'Taylor', responsible: "Aunt Linda", transportedBy: 'TBD',
    purchasePrice: 0, estimatedResaleValue: 0, notes: "Borrowed — return day after wedding",
  },
  {
    id: 'i14', name: 'Extension Cords (4)', category: 'Operational',
    quantityNeeded: 4, quantityOwned: 4, quantityOrdered: 0, quantityDelivered: 4, quantityPacked: 4,
    status: 'packed', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: 'Tool Box', eventDestination: 'DJ Booth',
    owner: 'Taylor', responsible: 'Best Man', transportedBy: 'Best Man (Truck)',
    purchasePrice: 36, estimatedResaleValue: 0,
  },
  {
    id: 'i15', name: 'Emergency Kit', category: 'Operational',
    quantityNeeded: 1, quantityOwned: 0, quantityOrdered: 0, quantityDelivered: 0, quantityPacked: 0,
    status: 'need_to_buy', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: '—', eventDestination: 'Bridal Suite',
    owner: 'Morgan', responsible: 'Planner', transportedBy: 'Planner',
    purchasePrice: 45, estimatedResaleValue: 0, notes: 'Safety pins, stain remover, pain meds, etc.',
  },
  {
    id: 'i16', name: 'Aisle Petals (8 bags)', category: 'Ceremony',
    quantityNeeded: 8, quantityOwned: 0, quantityOrdered: 8, quantityDelivered: 0, quantityPacked: 0,
    status: 'ordered', ownershipType: 'purchased', disposition: 'dispose',
    currentLocation: 'In Transit', eventDestination: 'Ceremony Aisle',
    owner: 'Morgan', responsible: 'Florist', transportedBy: 'Florist',
    purchasePrice: 48, estimatedResaleValue: 0,
  },
  {
    id: 'i17', name: 'Unity Candle Set', category: 'Ceremony',
    quantityNeeded: 1, quantityOwned: 1, quantityOrdered: 0, quantityDelivered: 1, quantityPacked: 0,
    status: 'delivered', ownershipType: 'purchased', disposition: 'keep',
    currentLocation: 'Guest Bedroom', eventDestination: 'Ceremony Table',
    owner: 'Morgan', responsible: 'Morgan', transportedBy: 'TBD',
    purchasePrice: 38, estimatedResaleValue: 0,
  },
]

export const CORPORATE_INVENTORY: InventoryItem[] = [
  {
    id: 'ci1', name: 'Branded Backdrop (10×8)', category: 'Signage',
    quantityNeeded: 1, quantityOwned: 0, quantityOrdered: 1, quantityDelivered: 0, quantityPacked: 0,
    status: 'ordered', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: 'In Transit', eventDestination: 'Stage / Photo Area',
    owner: 'Event Manager', responsible: 'Event Manager', transportedBy: 'Venue Load-In',
    purchasePrice: 340, estimatedResaleValue: 0,
  },
  {
    id: 'ci2', name: 'Welcome Signs (2)', category: 'Signage',
    quantityNeeded: 2, quantityOwned: 0, quantityOrdered: 0, quantityDelivered: 0, quantityPacked: 0,
    status: 'need_to_buy', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: '—', eventDestination: 'Entrance',
    owner: 'Event Manager', responsible: 'Marketing', transportedBy: 'TBD',
    purchasePrice: 180, estimatedResaleValue: 0,
  },
  {
    id: 'ci3', name: 'Name Badge Holders (100)', category: 'Registration',
    quantityNeeded: 100, quantityOwned: 100, quantityOrdered: 0, quantityDelivered: 100, quantityPacked: 0,
    status: 'stored', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: 'Office Supply Room', eventDestination: 'Registration Table',
    owner: 'Event Manager', responsible: 'Admin Team', transportedBy: 'Team Car',
    purchasePrice: 65, estimatedResaleValue: 0,
  },
  {
    id: 'ci4', name: 'Attendee Swag Kits (90)', category: 'Attendee Experience',
    quantityNeeded: 90, quantityOwned: 0, quantityOrdered: 0, quantityDelivered: 0, quantityPacked: 0,
    status: 'need_to_buy', ownershipType: 'purchased', disposition: 'dispose',
    currentLocation: '—', eventDestination: 'Registration Table',
    owner: 'Event Manager', responsible: 'Marketing', transportedBy: 'TBD',
    purchasePrice: 1350, estimatedResaleValue: 0, notes: 'Budget approval pending',
  },
  {
    id: 'ci5', name: 'Presenter Remotes (3)', category: 'A/V',
    quantityNeeded: 3, quantityOwned: 2, quantityOrdered: 1, quantityDelivered: 0, quantityPacked: 0,
    status: 'ordered', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: 'IT Closet', eventDestination: 'Stage',
    owner: 'Event Manager', responsible: 'IT Team', transportedBy: 'IT Team',
    purchasePrice: 120, estimatedResaleValue: 0,
  },
  {
    id: 'ci6', name: 'Table Tents (85)', category: 'Signage',
    quantityNeeded: 85, quantityOwned: 0, quantityOrdered: 85, quantityDelivered: 85, quantityPacked: 0,
    status: 'delivered', ownershipType: 'purchased', disposition: 'dispose',
    currentLocation: 'Mailroom', eventDestination: 'Meeting Room Tables',
    owner: 'Event Manager', responsible: 'Admin Team', transportedBy: 'Team Car',
    purchasePrice: 85, estimatedResaleValue: 0,
  },
  {
    id: 'ci7', name: 'Extension Cords (8)', category: 'Operational',
    quantityNeeded: 8, quantityOwned: 8, quantityOrdered: 0, quantityDelivered: 8, quantityPacked: 0,
    status: 'stored', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: 'AV Storage', eventDestination: 'Various',
    owner: 'Event Manager', responsible: 'IT Team', transportedBy: 'IT Team',
    purchasePrice: 72, estimatedResaleValue: 0,
  },
  {
    id: 'ci8', name: 'Branded Lanyards (100)', category: 'Registration',
    quantityNeeded: 100, quantityOwned: 100, quantityOrdered: 0, quantityDelivered: 100, quantityPacked: 0,
    status: 'stored', ownershipType: 'purchased', disposition: 'reuse',
    currentLocation: 'Office Supply Room', eventDestination: 'Registration Table',
    owner: 'Event Manager', responsible: 'Admin Team', transportedBy: 'Team Car',
    purchasePrice: 95, estimatedResaleValue: 0,
  },
]

export const INVENTORY: Record<EventVertical, InventoryItem[]> = {
  wedding: WEDDING_INVENTORY,
  corporate: CORPORATE_INVENTORY,
}
