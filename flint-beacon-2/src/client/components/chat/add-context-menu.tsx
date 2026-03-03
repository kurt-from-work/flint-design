'use client'

import { useState } from 'react'
import {
  IconPlus,
  IconX,
  IconMessageCircle,
  IconBolt,
  IconChartBar,
  IconClipboardList,
  IconBook,
  IconBooks,
  IconWorld,
  IconUsers,
  IconUser,
  IconCalendar,
  IconSettings,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import {
  teacherNavItems,
  adminNavItems,
  studentNavItems,
  parentNavItems,
  mockClasses,
  studentClassIds,
  eliClassIds,
  parentChildren,
} from '@/common/constants'
import { mockMembers } from '@/common/mock-data'
import type { Role } from '@/common/types'

// ── Types ──

export interface ContextItem {
  id: string
  type: 'page' | 'class' | 'member'
  label: string
  icon?: string
  emoji?: string
  avatar?: string | null
  initials?: string
}

interface AddContextMenuProps {
  selected: ContextItem[]
  onSelect: (item: ContextItem) => void
  onRemove: (id: string) => void
}

// ── Icon map (same keys as sidebar) ──

const iconMap: Record<string, TablerIcon> = {
  MessageSquare: IconMessageCircle,
  Zap: IconBolt,
  ChartBar: IconChartBar,
  ClipboardList: IconClipboardList,
  BookOpen: IconBook,
  Book: IconBook,
  Library: IconBooks,
  Globe: IconWorld,
  Users: IconUsers,
  User: IconUser,
  Calendar: IconCalendar,
  Settings: IconSettings,
}

// ── Build context items per role ──

function getContextItems(role: Role): { pages: ContextItem[]; classes: ContextItem[]; members: ContextItem[] } {
  // Pages — filter out Home from each role's nav items
  const navMap: Record<Role, typeof teacherNavItems> = {
    teacher: teacherNavItems,
    admin: adminNavItems,
    student: studentNavItems,
    parent: parentNavItems,
  }
  const pages: ContextItem[] = navMap[role]
    .filter((item) => item.href !== '/')
    .map((item) => ({
      id: `page-${item.href}`,
      type: 'page' as const,
      label: item.label,
      icon: item.icon,
    }))

  // Classes — role-specific filtering
  let classes: ContextItem[] = []
  if (role === 'teacher') {
    classes = mockClasses
      .filter((c) => c.teacher === 'Max Medina')
      .map((c) => ({ id: `class-${c.id}`, type: 'class' as const, label: c.name, emoji: c.emoji }))
  } else if (role === 'admin') {
    classes = mockClasses.map((c) => ({
      id: `class-${c.id}`, type: 'class' as const, label: c.name, emoji: c.emoji,
    }))
  } else if (role === 'student') {
    classes = mockClasses
      .filter((c) => studentClassIds.includes(c.id))
      .map((c) => ({ id: `class-${c.id}`, type: 'class' as const, label: c.name, emoji: c.emoji }))
  } else if (role === 'parent') {
    const allChildClassIds = [...studentClassIds, ...eliClassIds]
    classes = mockClasses
      .filter((c) => allChildClassIds.includes(c.id))
      .map((c) => ({ id: `class-${c.id}`, type: 'class' as const, label: c.name, emoji: c.emoji }))
  }

  // Members — teacher + admin only
  let members: ContextItem[] = []
  if (role === 'teacher' || role === 'admin') {
    members = mockMembers.map((m) => ({
      id: `member-${m.id}`,
      type: 'member' as const,
      label: m.name,
      avatar: m.avatar,
      initials: m.name.split(' ').map((n) => n[0]).join('').slice(0, 2),
    }))
  }

  return { pages, classes, members }
}

// ── Context chip (removable pill) ──

export function ContextChip({ item, onRemove }: { item: ContextItem; onRemove: (id: string) => void }) {
  const Icon = item.icon ? iconMap[item.icon] : undefined

  return (
    <span className="inline-flex items-center gap-1 pl-1.5 pr-1 py-0.5 rounded-md text-xs font-medium bg-secondary text-foreground border border-border">
      {item.type === 'class' && item.emoji && (
        <span className="text-xs leading-none">{item.emoji}</span>
      )}
      {item.type === 'page' && Icon && (
        <Icon className="size-3" stroke={1.75} />
      )}
      {item.type === 'member' && (
        item.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.avatar} alt="" className="size-3.5 rounded-full object-cover" />
        ) : (
          <span className="size-3.5 rounded-full bg-muted-foreground/20 text-[8px] font-semibold flex items-center justify-center leading-none">
            {item.initials}
          </span>
        )
      )}
      <span className="truncate max-w-[120px]">{item.label}</span>
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(item.id) }}
        className="size-4 rounded flex items-center justify-center bg-transparent border-none cursor-pointer text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors p-0"
        aria-label={`Remove ${item.label}`}
      >
        <IconX className="size-3" stroke={2} />
      </button>
    </span>
  )
}

// ── Main dropdown ──

export function AddContextMenu({ selected, onSelect, onRemove }: AddContextMenuProps) {
  const { role } = useRole()
  const [open, setOpen] = useState(false)
  const { pages, classes, members } = getContextItems(role)
  const selectedIds = new Set(selected.map((s) => s.id))

  const handleSelect = (item: ContextItem) => {
    if (selectedIds.has(item.id)) {
      onRemove(item.id)
    } else {
      onSelect(item)
    }
  }

  const sections: { label: string; items: ContextItem[] }[] = [
    { label: 'Pages', items: pages },
    { label: 'Classes', items: classes },
    ...(members.length > 0 ? [{ label: 'Members', items: members }] : []),
  ]

  const hasItems = selected.length > 0

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border border-border text-xs font-medium transition-colors cursor-pointer',
            hasItems
              ? 'size-7 justify-center bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground p-0'
              : 'px-3 py-1 bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
          )}
          aria-label="Add context"
        >
          <IconPlus className="size-3.5" stroke={2} />
          {!hasItems && <span>Add context</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={6}
        className="w-[240px] p-0 overflow-hidden z-[1010]"
      >
        <div className="max-h-[270px] overflow-y-auto">
          {sections.map((section) => (
            <div key={section.label}>
              <div className="sticky top-0 z-10 bg-popover px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
                {section.label}
              </div>
              {section.items.map((item) => {
                const isSelected = selectedIds.has(item.id)
                const Icon = item.icon ? iconMap[item.icon] : undefined

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      'flex items-center gap-2.5 w-full px-3 h-9 text-sm text-left bg-transparent border-none cursor-pointer transition-colors',
                      isSelected
                        ? 'bg-secondary text-foreground'
                        : 'text-foreground hover:bg-secondary'
                    )}
                  >
                    {/* Icon / emoji / avatar */}
                    {item.type === 'page' && Icon && (
                      <Icon className="size-4 text-muted-foreground flex-shrink-0" stroke={1.75} />
                    )}
                    {item.type === 'class' && item.emoji && (
                      <span className="text-sm flex-shrink-0 w-4 text-center">{item.emoji}</span>
                    )}
                    {item.type === 'member' && (
                      item.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.avatar} alt="" className="size-5 rounded-full object-cover flex-shrink-0" />
                      ) : (
                        <span className="size-5 rounded-full bg-muted-foreground/20 text-[9px] font-semibold flex items-center justify-center flex-shrink-0 leading-none">
                          {item.initials}
                        </span>
                      )
                    )}

                    <span className="truncate">{item.label}</span>

                    {isSelected && (
                      <IconX className="size-3 text-muted-foreground ml-auto flex-shrink-0" stroke={2} />
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
