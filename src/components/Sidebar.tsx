import { NavLink } from 'react-router-dom'
import { CalendarHeart } from 'lucide-react'
import { useEvent } from '../EventContext'
import { navLabel, visibleNav } from '../data/nav'
import { Icon } from './Icon'

export function Sidebar() {
  const { role, vertical } = useEvent()
  const items = visibleNav(role, vertical)

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-white border-r border-slate-200">
      <div className="flex items-center gap-2 px-6 h-16 border-b border-slate-200">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
          <CalendarHeart className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold text-slate-900">EventOS</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
              ].join(' ')
            }
          >
            <Icon name={item.icon} className="h-5 w-5 shrink-0" />
            {navLabel(item, vertical)}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-slate-200">
        <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">Phase 0 prototype</span>
          <p className="mt-1">All data is mocked for demonstration.</p>
        </div>
      </div>
    </aside>
  )
}

export function BottomTabs() {
  const { role, vertical } = useEvent()
  const items = visibleNav(role, vertical).slice(0, 5)

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200">
      <div className="flex justify-around">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium',
                isActive ? 'text-brand-600' : 'text-slate-500',
              ].join(' ')
            }
          >
            <Icon name={item.icon} className="h-5 w-5" />
            {navLabel(item, vertical)}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
