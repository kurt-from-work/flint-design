'use client'

import { useEffect, useRef } from 'react'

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
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png'
  },
  {
    id: '2',
    avatars: ['https://i.pravatar.cc/32?img=3'],
    boldText: 'Friendly AI',
    text: 'and 10 more activities have been created in Ocean School.',
    time: '6 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png'
  },
  {
    id: '3',
    avatars: ['https://i.pravatar.cc/32?img=4', 'https://i.pravatar.cc/32?img=5'],
    boldText: 'Omer Rabin',
    text: 'and 7 more members created brainstorms.',
    time: '7 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png'
  },
  {
    id: '4',
    avatars: ['https://i.pravatar.cc/32?img=6'],
    boldText: 'Ancient Civilizations',
    text: 'and 4 more groups have been created in Ocean School.',
    time: '8 hours ago',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png'
  },
  {
    id: '5',
    avatars: ['https://i.pravatar.cc/32?img=7', 'https://i.pravatar.cc/32?img=8'],
    boldText: 'Sarah Kim',
    text: 'and 3 more members completed activities.',
    time: 'Yesterday',
    workspaceIcon: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png'
  }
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
      className={`notifications-dropdown ${sidebarCollapsed ? 'collapsed' : ''}`}
    >
      <div className="notifications-header">Past week</div>
      <div className="notifications-list">
        {notifications.map((notification) => (
          <div key={notification.id} className="notification-item">
            <div className="notification-avatars">
              {notification.avatars.map((avatar, i) => (
                <img key={i} src={avatar} alt="" />
              ))}
            </div>
            <div className="notification-content">
              <div className="notification-text">
                <strong>{notification.boldText}</strong> {notification.text}
              </div>
              <div className="notification-time">{notification.time}</div>
            </div>
            {notification.workspaceIcon && (
              <div className="notification-workspace">
                <img src={notification.workspaceIcon} alt="" />
              </div>
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        .notifications-dropdown {
          position: fixed;
          top: 140px;
          left: 230px;
          width: 360px;
          max-height: 400px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .notifications-dropdown.collapsed {
          left: 70px;
        }

        .notifications-header {
          padding: var(--space-3) var(--space-4);
          border-bottom: 1px solid var(--border-light);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .notifications-list {
          flex: 1;
          overflow-y: auto;
        }

        .notification-item {
          display: flex;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          cursor: pointer;
          transition: background 50ms ease;
        }

        .notification-item:hover {
          background: var(--hover-bg);
        }

        .notification-avatars {
          display: flex;
          flex-shrink: 0;
        }

        .notification-avatars img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid var(--paper);
          margin-left: -8px;
        }

        .notification-avatars img:first-child {
          margin-left: 0;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-text {
          font-size: 13px;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .notification-text strong {
          font-weight: 600;
        }

        .notification-time {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: var(--space-1);
        }

        .notification-workspace {
          flex-shrink: 0;
          width: 20px;
          height: 20px;
        }

        .notification-workspace img {
          width: 100%;
          height: 100%;
          border-radius: 4px;
        }

        @media (max-width: 768px) {
          .notifications-dropdown {
            left: 16px;
            right: 16px;
            width: auto;
          }
        }
      `}</style>
    </div>
  )
}
