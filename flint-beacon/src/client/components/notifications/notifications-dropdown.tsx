'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Settings } from 'lucide-react'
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
  read: boolean
}

const notifications: NotificationItem[] = [
  {
    id: '1',
    avatars: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'],
    boldText: 'Paris Geller',
    text: 'and 4 more students completed the Periodic Table Trends Quiz.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    avatars: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=32&h=32&fit=crop&crop=face'],
    boldText: 'Olivia Washington',
    text: 'submitted the Acid-Base Titration Lab report.',
    time: '3 hours ago',
    read: false,
  },
  {
    id: '3',
    avatars: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face', 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=32&h=32&fit=crop&crop=face'],
    boldText: 'Emma Fitzgerald',
    text: 'and 2 more students started brainstorms in AP Chemistry.',
    time: '5 hours ago',
    read: true,
  },
  {
    id: '4',
    avatars: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'],
    boldText: 'Hanlin Charleston',
    text: 'posted a new announcement: Spring Science Fair details.',
    time: '6 hours ago',
    read: true,
  },
  {
    id: '5',
    avatars: ['https://images.unsplash.com/photo-1502767089025-6572583495f9?w=32&h=32&fit=crop&crop=face', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=32&h=32&fit=crop&crop=face'],
    boldText: 'Mia Thompson',
    text: 'and 5 more students completed the Genetics Punnett Square Quiz.',
    time: 'Yesterday',
    read: true,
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
      if (e.key === 'Escape') onClose()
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
      role="region"
      aria-label="Notifications"
      className={cn(
        'fixed top-[140px] w-[360px] max-h-[420px] bg-card border border-border rounded-xl shadow-lg z-[1000] flex flex-col overflow-hidden',
        sidebarCollapsed ? 'left-[70px]' : 'left-[230px]',
        'max-md:left-4 max-md:right-4 max-md:w-auto'
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.5px]">
          Past week
        </span>
        <div className="flex items-center gap-2">
          <button className="text-xs font-medium text-muted-foreground bg-transparent border-none cursor-pointer transition-colors hover:text-foreground">
            Mark all read
          </button>
          <Link href="/settings" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Notification settings">
            <Settings className="size-3.5" />
          </Link>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto" role="list" aria-label="Notification list">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            role="listitem"
            className={cn(
              'flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-secondary',
              !notification.read && 'bg-secondary/30'
            )}
          >
            {/* Unread indicator */}
            <div className="flex items-start pt-2.5">
              <div className={cn(
                'w-1.5 h-1.5 rounded-full flex-shrink-0',
                !notification.read ? 'bg-primary' : 'bg-transparent'
              )} />
            </div>

            {/* Avatar stack */}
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

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-foreground leading-[1.4]">
                <strong className="font-semibold">{notification.boldText}</strong> {notification.text}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{notification.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-2.5 flex-shrink-0">
        <Link href="/settings" className="block text-center text-xs font-medium text-primary no-underline hover:underline">
          View all notifications
        </Link>
      </div>
    </div>
  )
}
