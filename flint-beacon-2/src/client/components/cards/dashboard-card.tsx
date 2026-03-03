/**
 * @migration DashboardCard
 * @replaces Mantine Paper + Mantine Text + Mantine Group for analytics dashboard
 * @changes
 *   - Mantine Paper → div with bg-card, border, rounded
 *   - Mantine Text → h3/p with Tailwind text utilities
 *   - Mantine Group → flex div
 * @tokens
 *   - bg-card, border-border for card surface
 *   - text-foreground for values, text-muted-foreground for labels
 */

import { cn } from '@/lib/utils'

interface DashboardCardProps {
  title: string
  value: string | number
  description?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label: string
  }
  className?: string
}

export function DashboardCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        'bg-card border border-border rounded-xl p-5',
        className
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </p>
        {icon && (
          <div className="text-muted-foreground">{icon}</div>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground tracking-tight">
        {value}
      </p>
      {description && (
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      )}
      {trend && (
        <div className="flex items-center gap-1 mt-2">
          <span
            className={cn(
              'text-xs font-medium',
              trend.value >= 0 ? 'text-status-green' : 'text-status-red'
            )}
          >
            {trend.value >= 0 ? '+' : ''}
            {trend.value}%
          </span>
          <span className="text-xs text-muted-foreground">{trend.label}</span>
        </div>
      )}
    </div>
  )
}
