/**
 * @migration MetricCard
 * @replaces Mantine Paper + Mantine RingProgress + Mantine Text
 * @changes
 *   - Mantine Paper → div with bg-card, border, rounded
 *   - Mantine RingProgress → CSS ring or shadcn Progress (depending on context)
 *   - Mantine Text → Tailwind text utilities
 * @tokens
 *   - bg-card, border-border
 *   - text-foreground, text-muted-foreground
 */

import { cn } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: string | number
  sublabel?: string
  color?: string
  className?: string
}

export function MetricCard({
  label,
  value,
  sublabel,
  color,
  className,
}: MetricCardProps) {
  return (
    <div className={cn('bg-card border border-border rounded-xl p-4', className)}>
      <div className="flex items-center gap-2 mb-1">
        {color && (
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: color }}
          />
        )}
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
      <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
      {sublabel && (
        <p className="text-[0.625rem] text-muted-foreground mt-0.5">{sublabel}</p>
      )}
    </div>
  )
}
