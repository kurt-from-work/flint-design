'use client'

import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { MetricData } from '@/common/types'

interface MetricCardProps {
  metric: MetricData
  className?: string
}

export function MetricCard({ metric, className }: MetricCardProps) {
  const { label, value, change, trend, unit } = metric

  const trendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    stable: Minus,
  }

  const trendColor = {
    up: 'text-ui-green',
    down: 'text-destructive',
    stable: 'text-muted-foreground',
  }

  const TrendIcon = trend ? trendIcon[trend] : null

  return (
    <Card className={cn('p-5 gap-3', className)}>
      <div className="text-[13px] font-medium text-muted-foreground">{label}</div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-semibold text-foreground tracking-tight">
          {value}{unit}
        </span>
        {change !== undefined && trend && TrendIcon && (
          <span className={cn('flex items-center gap-0.5 text-xs font-medium mb-0.5', trendColor[trend])}>
            <TrendIcon className="size-3.5" />
            <span>{change > 0 ? '+' : ''}{change}{unit}</span>
          </span>
        )}
      </div>
    </Card>
  )
}
