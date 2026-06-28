import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Check, UserCircle2 } from 'lucide-react'
import { useEvent } from '../EventContext'
import type { Role } from '../data/events'

export function RoleSwitcher() {
  const { role, roles, roleDef, setRole } = useEvent()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const choose = (r: Role) => {
    setRole(r)
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <UserCircle2 className="h-4 w-4 text-brand-500" />
        <span className="hidden sm:inline">Viewing as</span>
        <span className="font-semibold text-slate-900">{roleDef.label}</span>
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
          role="listbox"
        >
          <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Switch role
          </p>
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => choose(r.id)}
              className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left hover:bg-slate-50"
              role="option"
              aria-selected={r.id === role}
            >
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">{r.label}</div>
                <div className="text-xs text-slate-500">{r.description}</div>
              </div>
              {r.id === role && <Check className="mt-0.5 h-4 w-4 text-brand-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
