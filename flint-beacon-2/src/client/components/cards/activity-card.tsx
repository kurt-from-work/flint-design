/**
 * v2 ActivityCard — Creator + relative date, group/unlisted, session count
 */

'use client'

import Link from 'next/link'
import { IconMessages, IconNotes } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Activity } from '@/common/types'

function timeAgo(dateStr: string): string {
  const ms = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  const weeks = Math.floor(days / 7)
  if (weeks < 5) return `${weeks}w ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

interface ActivityCardProps {
  activity: Activity
  className?: string
}

export function ActivityCard({ activity, className }: ActivityCardProps) {
  return (
    <Link
      href={`/activities/${activity.id}/overview`}
      className={cn('block no-underline', className)}
    >
      <Card variant="interactive">
        {/* Emoji + Title row */}
        <div className="flex items-center gap-3">
          <span className="text-2xl flex-shrink-0 leading-none">{activity.emoji}</span>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-2">
              {activity.name}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-normal">
          {activity.description}
        </p>

        {/* Chat preview */}
        <div className="bg-secondary/50 rounded-lg px-3 py-2">
          <p className="text-xs text-muted-foreground line-clamp-2 italic leading-normal">
            {activity.chatPreview}
          </p>
        </div>

        {/* Footer: creator + date, group, sessions */}
        <div className="flex flex-col gap-1.5">
          {/* Creator + relative date */}
          <div className="flex items-center gap-2 min-w-0">
            {activity.creatorAvatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activity.creatorAvatar}
                alt={activity.creatorName}
                className="w-5 h-5 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[9px] font-semibold text-muted-foreground flex-shrink-0 border border-black/[0.03] dark:border-white/[0.03]">
                {activity.creatorName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
            )}
            <span className="text-xs text-muted-foreground truncate">
              {activity.creatorName}
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {timeAgo(activity.createdAt)}
            </span>
          </div>

          {/* Group / unlisted + multi-group + assignment label */}
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {activity.groupName ? (
              <span className="flex items-center gap-1 text-xs text-muted-foreground truncate">
                <span className="flex-shrink-0">{activity.groupEmoji}</span>
                {activity.groupName}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <IconNotes className="size-3.5 flex-shrink-0" stroke={1.75} />
                Unlisted
              </span>
            )}
            {activity.classIds && activity.classIds.length > 1 && (
              <Badge variant="outline" className="text-[0.625rem] px-1.5 py-0">
                +{activity.classIds.length - 1} group{activity.classIds.length > 2 ? 's' : ''}
              </Badge>
            )}
            {activity.assignmentLabel && (
              <Badge
                className={cn(
                  'text-[0.625rem] px-1.5 py-0 border-0',
                  activity.assignmentVariant === 'green'
                    ? 'bg-status-green/10 text-status-green'
                    : 'bg-status-blue/10 text-status-blue'
                )}
              >
                {activity.assignmentLabel}
              </Badge>
            )}
            {activity.dueDate && (
              <span className="text-[0.625rem] text-muted-foreground">
                Due {activity.dueDate}
              </span>
            )}
          </div>

          {/* Session count */}
          <div className="flex items-center gap-1.5">
            <IconMessages className="size-3.5 text-muted-foreground" stroke={1.75} />
            <span className="text-xs text-muted-foreground">
              {activity.sessionCount} sessions
            </span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
