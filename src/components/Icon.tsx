import {
  LayoutDashboard,
  Wallet,
  Users,
  Store,
  CalendarClock,
  FileText,
  ShieldCheck,
  CreditCard,
  ShoppingBag,
  Camera,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  Wallet,
  Users,
  Store,
  CalendarClock,
  FileText,
  ShieldCheck,
  CreditCard,
  ShoppingBag,
  Camera,
}

export function Icon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Cmp = ICONS[name] ?? LayoutDashboard
  return <Cmp className={className} />
}
