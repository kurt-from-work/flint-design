'use client'

import Link from 'next/link'
import { IconAlertTriangle, IconBulb, IconConfetti, IconArrowRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import type { InsightData } from '@/common/types'

interface InsightCardProps {
  insight: InsightData
  className?: string
}

const typeConfig = {
  'needs-attention': {
    icon: IconAlertTriangle,
    bgClass: 'bg-card border border-border',
    iconClass: 'text-destructive bg-destructive/10',
    badgeClass: 'bg-destructive/10 text-destructive',
    badgeLabel: 'Needs attention',
  },
  opportunity: {
    icon: IconBulb,
    bgClass: 'bg-card border border-border',
    iconClass: 'text-ui-blue bg-ui-blue/10',
    badgeClass: 'bg-ui-blue/10 text-ui-blue',
    badgeLabel: 'Opportunity',
  },
  celebration: {
    icon: IconConfetti,
    bgClass: 'bg-card border border-border',
    iconClass: 'text-ui-green bg-ui-green/10',
    badgeClass: 'bg-ui-green/10 text-ui-green',
    badgeLabel: 'Celebration',
  },
}

export function InsightCard({ insight, className }: InsightCardProps) {
  const config = typeConfig[insight.type]
  const Icon = config.icon

  const content = (
    <div className={cn(
      'rounded-xl border p-4 transition-all group',
      insight.actionHref
        ? 'cursor-pointer hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]'
        : '',
      config.bgClass,
      className
    )}>
      <div className="flex gap-3">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', config.iconClass)}>
          <Icon className="size-[18px]" stroke={1.75} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded', config.badgeClass)}>
              {config.badgeLabel}
            </span>
            {insight.priority === 'high' && (
              <span className="text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-ui-orange/10 text-ui-orange">
                High priority
              </span>
            )}
          </div>
          <h3 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h3>
          <p className="text-[13px] text-muted-foreground leading-relaxed mb-2">{insight.description}</p>
          {insight.actionLabel && (
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary group-hover:underline">
              {insight.actionLabel}
              <IconArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" stroke={1.75} />
            </span>
          )}
        </div>
      </div>
    </div>
  )

  if (insight.actionHref) {
    return (
      <Link href={insight.actionHref} className="no-underline">
        {content}
      </Link>
    )
  }

  return content
}
