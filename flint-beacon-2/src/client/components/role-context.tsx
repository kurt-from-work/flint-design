'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { Role, UserProfile, UserType } from '@/common/types'
import { teacherUser, studentUser, adminUser, parentUser } from '@/common/constants'

interface RoleContextValue {
  role: Role
  user: UserProfile
  userType: UserType
  toggleRole: () => void
  setRole: (role: Role) => void
  setUserType: (type: UserType) => void
  isAdmin: boolean
  isTeacher: boolean
  isStudent: boolean
  isParent: boolean
  isNewUser: boolean
}

const RoleContext = createContext<RoleContextValue | null>(null)

const ROLE_ORDER: Role[] = ['teacher', 'admin', 'student', 'parent']

const userByRole: Record<Role, UserProfile> = {
  teacher: teacherUser,
  admin: adminUser,
  student: studentUser,
  parent: parentUser,
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>('teacher')
  const [userType, setUserTypeState] = useState<UserType>('returning')

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem('flint-role')
    if (savedRole && ROLE_ORDER.includes(savedRole as Role)) {
      setRoleState(savedRole as Role)
    }
    const savedUserType = localStorage.getItem('flint-user-type')
    if (savedUserType === 'new' || savedUserType === 'returning') {
      setUserTypeState(savedUserType)
    }
  }, [])

  const setRole = useCallback((newRole: Role) => {
    setRoleState(newRole)
    localStorage.setItem('flint-role', newRole)
  }, [])

  const setUserType = useCallback((type: UserType) => {
    setUserTypeState(type)
    localStorage.setItem('flint-user-type', type)
  }, [])

  const toggleRole = useCallback(() => {
    setRoleState((prev) => {
      const nextIdx = (ROLE_ORDER.indexOf(prev) + 1) % ROLE_ORDER.length
      const next = ROLE_ORDER[nextIdx]
      localStorage.setItem('flint-role', next)
      return next
    })
  }, [])

  const user: UserProfile = { ...userByRole[role], role }

  return (
    <RoleContext.Provider
      value={{
        role,
        user,
        userType,
        toggleRole,
        setRole,
        setUserType,
        isAdmin: role === 'admin',
        isTeacher: role === 'teacher',
        isStudent: role === 'student',
        isParent: role === 'parent',
        isNewUser: userType === 'new',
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
