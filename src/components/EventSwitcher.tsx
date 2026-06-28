import { Heart, Building2 } from 'lucide-react'
import { useEvent } from '../EventContext'

export function EventSwitcher() {
  const { vertical, setVertical } = useEvent()

  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
      <button
        type="button"
        onClick={() => setVertical('wedding')}
        className={[
          'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          vertical === 'wedding'
            ? 'bg-white text-brand-700 shadow-sm'
            : 'text-slate-500 hover:text-slate-700',
        ].join(' ')}
      >
        <Heart className="h-4 w-4" />
        <span className="hidden sm:inline">Wedding</span>
      </button>
      <button
        type="button"
        onClick={() => setVertical('corporate')}
        className={[
          'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          vertical === 'corporate'
            ? 'bg-white text-brand-700 shadow-sm'
            : 'text-slate-500 hover:text-slate-700',
        ].join(' ')}
      >
        <Building2 className="h-4 w-4" />
        <span className="hidden sm:inline">Corporate</span>
      </button>
    </div>
  )
}
