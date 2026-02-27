'use client'

import type { ReactNode } from 'react'
import type { Role } from '@/common/types'
import { useRole } from './role-context'

interface RoleGateProps {
  /** Which role(s) to show this content for */
  allow: Role | Role[]
  /** Content shown when role matches */
  children: ReactNode
  /** Optional fallback when role doesn't match */
  fallback?: ReactNode
}

/**
 * Conditionally render children based on current role.
 *
 * Usage:
 *   <RoleGate allow="admin">Admin-only content</RoleGate>
 *   <RoleGate allow={['teacher', 'admin']}>Shared content</RoleGate>
 */
export function RoleGate({ allow, children, fallback = null }: RoleGateProps) {
  const { role } = useRole()
  const allowed = Array.isArray(allow) ? allow.includes(role) : allow === role
  return allowed ? <>{children}</> : <>{fallback}</>
}
