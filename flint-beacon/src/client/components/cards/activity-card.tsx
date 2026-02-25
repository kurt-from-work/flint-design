'use client'

import Link from 'next/link'
import { Table2, FileText, BookMarked, Calculator, MessageCircle, Beaker, Triangle, LayoutGrid } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Activity } from '@/common/types'

interface ActivityCardProps {
  activity: Activity
  compact?: boolean
  className?: string
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  table: Table2,
  file: FileText,
  bookmarked: BookMarked,
  calculator: Calculator,
  message: MessageCircle,
  flask: Beaker,
  triangle: Triangle,
  default: LayoutGrid,
}

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  draft: { label: 'Draft', variant: 'outline' },
  active: { label: 'Active', variant: 'default' },
  completed: { label: 'Completed', variant: 'secondary' },
  archived: { label: 'Archived', variant: 'outline' },
}

export function ActivityCard({ activity, compact = false, className }: ActivityCardProps) {
  const Icon = iconMap[activity.icon || 'default'] || iconMap.default
  const statusCfg = statusConfig[activity.status]

  if (compact) {
    return (
      <Link
        href={`/activities/${activity.id}`}
        className={cn(
          'flex items-center gap-3 p-2.5 px-3 rounded-lg cursor-pointer transition-all hover:bg-secondary no-underline',
          className
        )}
      >
        <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-learning-peach/30 text-ui-orange-900 flex-shrink-0">
          <Icon className="size-[18px]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-foreground truncate">{activity.title}</div>
          <div className="text-xs text-muted-foreground">
            {activity.subject} · {activity.sessionCount} sessions
          </div>
        </div>
        {activity.needsAttention && activity.needsAttention > 0 && (
          <span className="text-[11px] font-semibold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">
            {activity.needsAttention}
          </span>
        )}
      </Link>
    )
  }

  return (
    <Card className={cn('p-0 gap-0 overflow-hidden transition-all hover:border-muted-foreground hover:shadow-md', className)}>
      <Link href={`/activities/${activity.id}`} className="block p-5 no-underline">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-learning-peach/30 text-ui-orange-900">
            <Icon className="size-5" />
          </div>
          <Badge variant={statusCfg.variant}>{statusCfg.label}</Badge>
        </div>
        <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{activity.title}</h3>
        {activity.subject && (
          <p className="text-xs text-muted-foreground mb-3">{activity.subject}</p>
        )}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>{activity.sessionCount} sessions</span>
          {activity.averageScore !== undefined && (
            <span>Avg: {activity.averageScore}%</span>
          )}
          {activity.needsAttention && activity.needsAttention > 0 && (
            <span className="text-destructive font-medium">{activity.needsAttention} need attention</span>
          )}
        </div>
      </Link>
    </Card>
  )
}
