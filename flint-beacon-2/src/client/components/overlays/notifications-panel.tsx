/**
 * v3 NotificationsPanel — Anchored top-right below the top bar
 */

'use client'

// Simple relative time (replaces date-fns)
function timeAgo(date: Date): string {
  const ms = Date.now() - date.getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}
import { IconShare2, IconUserPlus, IconTrophy } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { mockNotifications } from '@/common/mock-data'

const iconMap: Record<string, React.ComponentType<{ className?: string; stroke?: number }>> = {
  Share2: IconShare2,
  UserPlus: IconUserPlus,
  Trophy: IconTrophy,
}

interface NotificationsPanelProps {
  isOpen: boolean
  onClose: () => void
  className?: string
}

export function NotificationsPanel({ isOpen, onClose, className }: NotificationsPanelProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-app-backdrop" onClick={onClose} />

      {/* Panel — anchored top-right below top bar */}
      <div
        className={cn(
          'fixed top-[52px] right-4 w-80 bg-card border border-border rounded-xl shadow-lg z-app-panel overflow-hidden',
          'max-md:!right-4 max-md:left-4 max-md:w-auto max-md:top-[60px]',
          className
        )}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
          <button
            onClick={onClose}
            className="text-xs text-muted-foreground hover:text-foreground bg-transparent border-none cursor-pointer"
          >
            Mark all read
          </button>
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          {mockNotifications.map((notif) => {
            const Icon = notif.icon ? iconMap[notif.icon] : null
            return (
              <button
                key={notif.id}
                className="w-full flex items-start gap-3 px-4 py-3 border-b border-border/50 bg-transparent border-x-0 border-t-0 cursor-pointer hover:bg-secondary/50 text-left transition-colors"
                onClick={onClose}
              >
                {Icon ? (
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="size-4 text-muted-foreground" stroke={1.75} />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground flex-shrink-0 mt-0.5">
                    ?
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-foreground leading-snug">
                    {notif.message}
                  </p>
                  <p className="text-[0.625rem] text-muted-foreground mt-1">
                    {timeAgo(new Date(notif.createdAt))}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}
