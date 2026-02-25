'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { Role, UserProfile } from '@/common/types'
import { currentUser, studentUser, adminUser } from '@/common/constants'

interface RoleContextValue {
  role: Role
  user: UserProfile
  toggleRole: () => void
  setRole: (role: Role) => void
  isAdmin: boolean
  isTeacher: boolean
  isStudent: boolean
}

const RoleContext = createContext<RoleContextValue | null>(null)

const ROLE_ORDER: Role[] = ['teacher', 'admin', 'student']

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>('teacher')

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('flint-role')
    if (saved === 'admin' || saved === 'teacher' || saved === 'student') {
      setRoleState(saved)
    }
  }, [])

  const setRole = useCallback((newRole: Role) => {
    setRoleState(newRole)
    localStorage.setItem('flint-role', newRole)
  }, [])

  const toggleRole = useCallback(() => {
    setRoleState((prev) => {
      const nextIdx = (ROLE_ORDER.indexOf(prev) + 1) % ROLE_ORDER.length
      const next = ROLE_ORDER[nextIdx]
      localStorage.setItem('flint-role', next)
      return next
    })
  }, [])

  // Swap identity based on role
  const user: UserProfile = role === 'student'
    ? { ...studentUser, role }
    : role === 'admin'
    ? { ...adminUser, role }
    : { ...currentUser, role }

  return (
    <RoleContext.Provider
      value={{
        role,
        user,
        toggleRole,
        setRole,
        isAdmin: role === 'admin',
        isTeacher: role === 'teacher',
        isStudent: role === 'student',
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used within a RoleProvider')
  return ctx
}
