'use client'

import { IconSchool, IconUser, IconShieldCheck } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import type { Role } from '@/common/types'

const roleConfig: Record<Role, { label: string; icon: typeof IconUser; color: string }> = {
  teacher: { label: 'Teacher', icon: IconSchool, color: 'bg-ui-blue text-white' },
  admin: { label: 'Admin', icon: IconShieldCheck, color: 'bg-ui-magenta text-white' },
  student: { label: 'Student', icon: IconUser, color: 'bg-ui-green text-white' },
}

export function PersonaSwitcher() {
  const { role, toggleRole } = useRole()
  const config = roleConfig[role]
  const Icon = config.icon

  return (
    <button
      onClick={toggleRole}
      aria-label={`Current role: ${config.label}. Click to switch.`}
      className={cn(
        'fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg border-none cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-xl',
        config.color
      )}
    >
      <Icon className="size-4" stroke={1.75} />
      <span className="text-xs font-semibold">{config.label}</span>
    </button>
  )
}
