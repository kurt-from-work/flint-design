'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface NotificationsDropdownProps {
  isOpen: boolean
  onClose: () => void
  sidebarCollapsed: boolean
}

interface NotificationItem {
  id: string
  avatars: string[]
  text: string
  boldText: string
  time: string
  workspaceIcon?: string
}

const notifications: NotificationItem[] = [
  {
    id: '1',
    avatars: ['https://i.pravatar.cc/32?img=1', 'https://i.pravatar.cc/32?img=2'],
    boldText: 'Lulu Gao',
    text: 'and 2 more members created brainstorms.',
    time: '5 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png',
  },
  {
    id: '2',
    avatars: ['https://i.pravatar.cc/32?img=3'],
    boldText: 'Friendly AI',
    text: 'and 10 more activities have been created in Ocean School.',
    time: '6 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png',
  },
  {
    id: '3',
    avatars: ['https://i.pravatar.cc/32?img=4', 'https://i.pravatar.cc/32?img=5'],
    boldText: 'Omer Rabin',
    text: 'and 7 more members created brainstorms.',
    time: '7 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png',
  },
  {
    id: '4',
    avatars: ['https://i.pravatar.cc/32?img=6'],
    boldText: 'Ancient Civilizations',
    text: 'and 4 more groups have been created in Ocean School.',
    time: '8 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png',
  },
  {
    id: '5',
    avatars: ['https://i.pravatar.cc/32?img=7', 'https://i.pravatar.cc/32?img=8'],
    boldText: 'Sarah Kim',
    text: 'and 3 more members completed activities.',
    time: 'Yesterday',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png',
  },
]

export function NotificationsDropdown({ isOpen, onClose, sidebarCollapsed }: NotificationsDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      ref={dropdownRef}
      className={cn(
        'fixed top-[140px] w-[360px] max-h-[400px] bg-card border border-border rounded-xl shadow-lg z-[1000] flex flex-col overflow-hidden',
        sidebarCollapsed ? 'left-[70px]' : 'left-[230px]',
        'max-md:left-4 max-md:right-4 max-md:w-auto'
      )}
    >
      <div className="px-4 py-3 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-[0.5px]">
        Past week
      </div>
      <div className="flex-1 overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-accent"
          >
            <div className="flex flex-shrink-0">
              {notification.avatars.map((avatar, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={avatar}
                  alt=""
                  className={cn('w-8 h-8 rounded-full border-2 border-card', i > 0 && '-ml-2')}
                />
              ))}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-foreground leading-[1.4]">
                <strong className="font-semibold">{notification.boldText}</strong> {notification.text}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{notification.time}</div>
            </div>
            {notification.workspaceIcon && (
              <div className="flex-shrink-0 w-5 h-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={notification.workspaceIcon} alt="" className="w-full h-full rounded" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
