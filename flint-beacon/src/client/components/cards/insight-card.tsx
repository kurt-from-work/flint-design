'use client'

import Link from 'next/link'
import { AlertTriangle, Lightbulb, PartyPopper, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { InsightData } from '@/common/types'

interface InsightCardProps {
  insight: InsightData
  className?: string
}

const typeConfig = {
  'needs-attention': {
    icon: AlertTriangle,
    bgClass: 'bg-card border border-border border-l-2 border-l-destructive',
    iconClass: 'text-destructive bg-destructive/15',
    badgeClass: 'bg-destructive/10 text-destructive',
    badgeLabel: 'Needs attention',
  },
  opportunity: {
    icon: Lightbulb,
    bgClass: 'bg-card border border-border border-l-2 border-l-ui-orange',
    iconClass: 'text-ui-orange bg-ui-orange/15',
    badgeClass: 'bg-ui-orange/10 text-ui-orange',
    badgeLabel: 'Opportunity',
  },
  celebration: {
    icon: PartyPopper,
    bgClass: 'bg-card border border-border border-l-2 border-l-ui-green',
    iconClass: 'text-ui-green bg-ui-green/15',
    badgeClass: 'bg-ui-green/10 text-ui-green',
    badgeLabel: 'Celebration',
  },
}

export function InsightCard({ insight, className }: InsightCardProps) {
  const config = typeConfig[insight.type]
  const Icon = config.icon

  return (
    <div className={cn(
      'rounded-xl border p-4 transition-all hover:shadow-sm',
      config.bgClass,
      className
    )}>
      <div className="flex gap-3">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', config.iconClass)}>
          <Icon className="size-[18px]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded', config.badgeClass)}>
              {config.badgeLabel}
            </span>
            {insight.priority === 'high' && (
              <span className="text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-destructive/10 text-destructive">
                High priority
              </span>
            )}
          </div>
          <h3 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h3>
          <p className="text-[13px] text-muted-foreground leading-relaxed mb-2">{insight.description}</p>
          {insight.actionLabel && insight.actionHref && (
            <Link
              href={insight.actionHref}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-primary no-underline hover:underline"
            >
              {insight.actionLabel}
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
