'use client'

import Link from 'next/link'
import { IconAlertTriangle, IconBulb, IconConfetti, IconArrowRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { GradientIcon } from '@/client/components/ui/gradient-icon'
import type { InsightData } from '@/common/types'

interface InsightCardProps {
  insight: InsightData
  className?: string
}

const typeConfig = {
  'needs-attention': {
    icon: IconAlertTriangle,
    bgClass: 'bg-status-red/[0.02] border border-border',
    gradientFrom: '#BE123C',
    gradientTo: '#E94060',
  },
  opportunity: {
    icon: IconBulb,
    bgClass: 'bg-status-blue/[0.02] border border-border',
    gradientFrom: '#5658F1',
    gradientTo: '#818CF8',
  },
  celebration: {
    icon: IconConfetti,
    bgClass: 'bg-status-green/[0.02] border border-border',
    gradientFrom: '#0D9488',
    gradientTo: '#5EEAD4',
  },
}

export function InsightCard({ insight, className }: InsightCardProps) {
  const config = typeConfig[insight.type]

  const content = (
    <div className={cn(
      'rounded-xl border p-4 group',
      insight.actionHref
        ? 'cursor-pointer hover:border-border-hover transition-[border-color] duration-normal ease-default'
        : 'transition-colors',
      config.bgClass,
      className
    )}>
      <div className="flex items-start gap-3">
        <GradientIcon
          icon={config.icon}
          from={config.gradientFrom}
          to={config.gradientTo}
          size={22}
          className="mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-2">{insight.description}</p>
          {insight.actionLabel && (
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
              {insight.actionLabel}
              <IconArrowRight className="size-3.5" stroke={1.75} />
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
