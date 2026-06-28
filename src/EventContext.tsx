import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  CORPORATE_ROLES,
  EVENTS,
  WEDDING_ROLES,
  type EventInfo,
  type EventVertical,
  type Role,
  type RoleDef,
} from './data/events'

interface EventContextValue {
  vertical: EventVertical
  event: EventInfo
  role: Role
  roles: RoleDef[]
  roleDef: RoleDef
  setVertical: (v: EventVertical) => void
  setRole: (r: Role) => void
}

const EventContext = createContext<EventContextValue | null>(null)

const DEFAULT_ROLE: Record<EventVertical, Role> = {
  wedding: 'owner',
  corporate: 'manager',
}

export function EventProvider({ children }: { children: ReactNode }) {
  const [vertical, setVerticalState] = useState<EventVertical>('wedding')
  const [role, setRole] = useState<Role>('owner')

  const setVertical = (v: EventVertical) => {
    setVerticalState(v)
    // reset to the owner-equivalent role when switching verticals
    setRole(DEFAULT_ROLE[v])
  }

  const value = useMemo<EventContextValue>(() => {
    const roles = vertical === 'wedding' ? WEDDING_ROLES : CORPORATE_ROLES
    const roleDef = roles.find((r) => r.id === role) ?? roles[0]
    return {
      vertical,
      event: EVENTS[vertical],
      role,
      roles,
      roleDef,
      setVertical,
      setRole,
    }
  }, [vertical, role])

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>
}

export function useEvent(): EventContextValue {
  const ctx = useContext(EventContext)
  if (!ctx) throw new Error('useEvent must be used within EventProvider')
  return ctx
}
