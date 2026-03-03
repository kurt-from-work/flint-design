'use client'

import { useState, useRef, useEffect } from 'react'
import { IconSchool, IconUser, IconShieldCheck, IconCheck, IconChevronUp, IconHeart } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import type { Role, UserType } from '@/common/types'

const roleConfig: Record<Role, { label: string; icon: typeof IconUser; color: string; pillColor: string }> = {
  teacher: { label: 'Teacher', icon: IconSchool, color: 'text-primary', pillColor: 'bg-primary text-white' },
  admin: { label: 'Admin', icon: IconShieldCheck, color: 'text-foreground', pillColor: 'bg-foreground text-background' },
  student: { label: 'Student', icon: IconUser, color: 'text-status-green', pillColor: 'bg-status-green text-white' },
  parent: { label: 'Parent', icon: IconHeart, color: 'text-ui-orange', pillColor: 'bg-ui-orange text-white' },
}

const ROLES: Role[] = ['teacher', 'admin', 'student', 'parent']

export function PersonaSwitcher() {
  const { role, setRole, userType, setUserType } = useRole()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const config = roleConfig[role]
  const Icon = config.icon

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClick)
      return () => document.removeEventListener('mousedown', handleClick)
    }
  }, [open])

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('keydown', handleKey)
      return () => document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const handleSelectRole = (r: Role) => {
    setRole(r)
    setOpen(false)
  }

  return (
    <div ref={menuRef} className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      {/* Dropdown menu — renders above the pill */}
      {open && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-card border border-border rounded-xl shadow-overlay py-1 animate-fade-up">
          {/* Persona heading */}
          <div className="px-3 pt-2 pb-1.5">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Persona</p>
          </div>

          {/* Role options */}
          {ROLES.map((r) => {
            const rc = roleConfig[r]
            const RoleIcon = rc.icon
            const isActive = r === role

            return (
              <button
                key={r}
                onClick={() => handleSelectRole(r)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary transition-colors text-left',
                  isActive && 'bg-secondary/70'
                )}
              >
                <RoleIcon className={cn('size-4 flex-shrink-0', rc.color)} stroke={1.75} />
                <span className="flex-1 font-medium">{rc.label}</span>
                {isActive && <IconCheck className="size-3.5 text-muted-foreground flex-shrink-0" stroke={2} />}
              </button>
            )
          })}

          {/* Divider */}
          <div className="h-px bg-border my-1.5" />

          {/* User type heading */}
          <div className="px-3 pt-1 pb-1.5">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">User State</p>
          </div>

          {/* User type radios */}
          {([
            { value: 'returning' as UserType, label: 'Returning user', desc: 'Full mock data' },
            { value: 'new' as UserType, label: 'New user', desc: 'Empty state' },
          ]).map((opt) => (
            <button
              key={opt.value}
              onClick={() => setUserType(opt.value)}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary transition-colors text-left"
            >
              <span
                className={cn(
                  'w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors',
                  userType === opt.value
                    ? 'border-foreground'
                    : 'border-muted-foreground/40'
                )}
              >
                {userType === opt.value && (
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                )}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-medium block">{opt.label}</span>
                <span className="text-xs text-muted-foreground block leading-tight">{opt.desc}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Pill trigger */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`Current role: ${config.label}. Click to switch persona.`}
        className={cn(
          'flex items-center gap-2 px-4 py-2.5 rounded-full shadow-overlay border-none cursor-pointer transition-all duration-200',
          open ? 'scale-95' : 'hover:scale-105',
          config.pillColor
        )}
      >
        <Icon className="size-4" stroke={1.75} />
        <span className="text-xs font-semibold">{config.label}</span>
        <IconChevronUp className={cn('size-3 opacity-70 transition-transform duration-150', open ? 'rotate-180' : '')} stroke={2} />
      </button>
    </div>
  )
}
