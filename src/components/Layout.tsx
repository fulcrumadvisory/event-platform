import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEvent } from '../EventContext'
import { Sidebar, BottomTabs } from './Sidebar'
import { RoleSwitcher } from './RoleSwitcher'
import { EventSwitcher } from './EventSwitcher'

export function Layout({ children }: { children: ReactNode }) {
  const { event } = useEvent()

  return (
    <div className="min-h-svh bg-slate-50">
      <Sidebar />

      <div className="md:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="md:hidden text-base font-bold text-slate-900"
              >
                EventOS
              </Link>
              <h1 className="hidden truncate text-base font-semibold text-slate-900 sm:block">
                {event.name}
              </h1>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block">
              {event.dateLabel} · {event.venue}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <EventSwitcher />
            <RoleSwitcher />
          </div>
        </header>

        {/* Mobile event banner */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-500 sm:hidden">
          <Sparkles className="h-3.5 w-3.5 text-brand-500" />
          <span className="truncate">
            {event.name} · {event.dateLabel}
          </span>
        </div>

        <main className="px-4 pb-24 pt-6 sm:px-6 md:pb-10 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      <BottomTabs />
    </div>
  )
}
