import { useState } from 'react'
import {
  Mail,
  Utensils,
  Signpost,
  Gift,
  Package,
  Star,
  ExternalLink,
  Check,
} from 'lucide-react'
import { useEvent } from '../EventContext'
import { Card, PageHeader, Badge, currency } from '../components/ui'

interface Product {
  id: string
  name: string
  category: string
  icon: typeof Mail
  price: number
  affiliate: boolean
  rating: number
  color: string
}

const WEDDING_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Letterpress Invitation Suite', category: 'Invitations', icon: Mail, price: 320, affiliate: true, rating: 4.8, color: '#6C47FF' },
  { id: 'p2', name: 'Foil Menu Cards (set of 160)', category: 'Menus', icon: Utensils, price: 145, affiliate: false, rating: 4.6, color: '#10B981' },
  { id: 'p3', name: 'Acrylic Welcome Sign', category: 'Signs', icon: Signpost, price: 89, affiliate: true, rating: 4.9, color: '#F59E0B' },
  { id: 'p4', name: 'Guest Favor Boxes (set of 160)', category: 'Favors', icon: Gift, price: 210, affiliate: false, rating: 4.5, color: '#EC4899' },
  { id: 'p5', name: 'Seating Chart Display', category: 'Signs', icon: Signpost, price: 120, affiliate: true, rating: 4.7, color: '#3B82F6' },
  { id: 'p6', name: 'Thank-You Card Set', category: 'Stationery', icon: Mail, price: 65, affiliate: false, rating: 4.4, color: '#14B8A6' },
]

const CORP_PRODUCTS: Product[] = [
  { id: 'cp1', name: 'Branded Name Badges (set of 100)', category: 'Registration', icon: Mail, price: 180, affiliate: true, rating: 4.7, color: '#6C47FF' },
  { id: 'cp2', name: 'Printed Agenda Booklets', category: 'Programs', icon: Utensils, price: 240, affiliate: false, rating: 4.6, color: '#10B981' },
  { id: 'cp3', name: 'Directional Stage Signage', category: 'Signs', icon: Signpost, price: 310, affiliate: true, rating: 4.8, color: '#F59E0B' },
  { id: 'cp4', name: 'Attendee Welcome Kits', category: 'Swag', icon: Gift, price: 1450, affiliate: false, rating: 4.5, color: '#EC4899' },
  { id: 'cp5', name: 'Sponsor Backdrop / Step-Repeat', category: 'Signs', icon: Signpost, price: 520, affiliate: true, rating: 4.9, color: '#3B82F6' },
  { id: 'cp6', name: 'Speaker Gift Sets', category: 'Swag', icon: Gift, price: 380, affiliate: false, rating: 4.6, color: '#14B8A6' },
]

const WEDDING_BUNDLES = [
  { id: 'b1', name: 'Classic Stationery Bundle', items: 'Invitations · menus · place cards · thank-yous', price: 540, save: 95 },
  { id: 'b2', name: 'Day-Of Signage Kit', items: 'Welcome sign · seating chart · table numbers', price: 260, save: 49 },
]

const CORP_BUNDLES = [
  { id: 'cb1', name: 'Registration & Wayfinding Kit', items: 'Badges · directional signs · check-in counter', price: 720, save: 110 },
  { id: 'cb2', name: 'Sponsor Activation Bundle', items: 'Step-repeat · table signs · branded booth kit', price: 980, save: 140 },
]

export function Marketplace() {
  const { vertical } = useEvent()
  const products =
    vertical === 'wedding' ? WEDDING_PRODUCTS : CORP_PRODUCTS
  const bundles = vertical === 'wedding' ? WEDDING_BUNDLES : CORP_BUNDLES
  const [cart, setCart] = useState<string[]>([])

  return (
    <>
      <PageHeader
        title="Marketplace"
        subtitle="Curated templates and products. Affiliate items support the platform at no extra cost to you."
      />

      {/* Bundles */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {bundles.map((b) => (
          <Card
            key={b.id}
            className="flex items-center justify-between bg-brand-50/60 ring-1 ring-inset ring-brand-100"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-slate-900">{b.name}</div>
                <div className="text-xs text-slate-500">{b.items}</div>
                <div className="mt-1">
                  <Badge tone="green">Save {currency(b.save)}</Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-slate-900">
                {currency(b.price)}
              </div>
              <div className="text-xs text-slate-400">bundle</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Product grid */}
      <h2 className="mb-3 text-sm font-semibold text-slate-900">
        Templates & products
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const inCart = cart.includes(p.id)
          return (
            <Card key={p.id} className="flex flex-col">
              <div className="flex aspect-[4/3] items-center justify-center rounded-lg" style={{ backgroundColor: `${p.color}14` }}>
                <p.icon className="h-10 w-10" style={{ color: p.color }} />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs text-slate-400">{p.category}</div>
                  <div className="text-sm font-semibold text-slate-900">
                    {p.name}
                  </div>
                </div>
                {p.affiliate && <Badge tone="brand">Affiliate</Badge>}
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {p.rating.toFixed(1)}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-lg font-bold text-slate-900">
                  {currency(p.price)}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCart((c) =>
                      c.includes(p.id)
                        ? c.filter((x) => x !== p.id)
                        : [...c, p.id],
                    )
                  }
                  className={[
                    'inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold',
                    inCart
                      ? 'bg-emerald-500 text-white'
                      : 'bg-brand-500 text-white hover:bg-brand-600',
                  ].join(' ')}
                >
                  {inCart ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Added
                    </>
                  ) : p.affiliate ? (
                    <>
                      <ExternalLink className="h-3.5 w-3.5" /> Shop
                    </>
                  ) : (
                    'Add'
                  )}
                </button>
              </div>
            </Card>
          )
        })}
      </div>
    </>
  )
}
