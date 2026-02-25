/**
 * @migration ActivityCard
 * @replaces Mantine Card + Mantine Badge + Mantine Group + Mantine Text + Mantine Avatar
 * @changes
 *   - Mantine Card → shadcn Card (remove shadow="sm" prop, use className for padding)
 *   - Mantine Badge → shadcn Badge (variant: filled→default, light→secondary)
 *   - Mantine Group → <div className="flex items-center gap-*"> (no Group primitive)
 *   - Mantine Text → <p> with Tailwind text utilities (no Text component needed)
 *   - Mantine Avatar → img or initials div with Tailwind rounding
 *   - Mantine Card p="md" → Tailwind p-5 (shadcn Card has no padding prop)
 * @tokens
 *   - bg-card replaces Mantine Paper bg (automatically dark-mode aware)
 *   - text-foreground replaces Mantine theme.colors.dark[7]
 *   - border-border replaces Mantine theme.colors.gray[3]
 */

'use client'

import Link from 'next/link'
import { IconMessage } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Activity } from '@/common/types'

interface ActivityCardProps {
  activity: Activity
  className?: string
}

const emojiBgColors = [
  'bg-learning-peach/60',
  'bg-learning-blue/60',
  'bg-learning-green/60',
  'bg-learning-mauve/60',
  'bg-learning-lavender/60',
  'bg-learning-buttercup/60',
]

function getEmojiColor(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash)
  return emojiBgColors[Math.abs(hash) % emojiBgColors.length]
}

export function ActivityCard({ activity, className }: ActivityCardProps) {
  const visibilityLabel = {
    open: 'Open',
    unlisted: 'Unlisted',
    private: 'Private',
  }

  return (
    <Link
      href={`/activities/${activity.id}/overview`}
      className={cn(
        'block bg-card border border-border rounded-xl p-5 transition-all duration-150 no-underline',
        'hover:bg-card hover:shadow-[0_1px_6px_rgba(0,0,0,0.03)] dark:hover:border-[rgba(255,255,255,0.18)]',
        className
      )}
    >
      {/* Emoji + Title row */}
      <div className="flex items-start gap-3 mb-3">
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xl', getEmojiColor(activity.id))}>
          {activity.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-2">
            {activity.name}
          </h3>
          {activity.groupName && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {activity.groupName}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
        {activity.description}
      </p>

      {/* Chat preview */}
      <div className="bg-secondary/50 rounded-lg px-3 py-2 mb-3">
        <div className="flex items-start gap-2">
          <IconMessage className="size-3.5 text-muted-foreground mt-0.5 flex-shrink-0" stroke={1.75} />
          <p className="text-xs text-muted-foreground line-clamp-2 italic">
            {activity.chatPreview}
          </p>
        </div>
      </div>

      {/* Footer: creator + metadata */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          {activity.creatorAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activity.creatorAvatar}
              alt={activity.creatorName}
              className="w-5 h-5 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[9px] font-semibold text-muted-foreground flex-shrink-0">
              {activity.creatorName
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
          )}
          <span className="text-xs text-muted-foreground truncate">
            {activity.creatorName}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            {visibilityLabel[activity.visibility]}
          </Badge>
          <span className="text-[10px] text-muted-foreground">
            {activity.sessionCount} sessions
          </span>
        </div>
      </div>
    </Link>
  )
}
