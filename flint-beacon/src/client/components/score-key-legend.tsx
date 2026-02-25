'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

const legendItems = [
  { color: 'bg-ui-green', label: '80-100%' },
  { color: 'bg-ui-orange', label: '60-79%' },
  { color: 'bg-destructive', label: 'Below 60%' },
]

interface ScoreKeyLegendProps {
  collapsible?: boolean
  className?: string
}

export function ScoreKeyLegend({ collapsible = true, className }: ScoreKeyLegendProps) {
  const [expanded, setExpanded] = useState(false)

  const dots = (
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      {legendItems.map((item) => (
        <span key={item.label} className="flex items-center gap-1">
          <span className={cn('w-2 h-2 rounded-full', item.color)} />
          {item.label}
        </span>
      ))}
    </div>
  )

  if (!collapsible) {
    return <div className={className}>{dots}</div>
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors bg-transparent border-none cursor-pointer p-0"
      >
        <Info className="w-3.5 h-3.5" />
        Score key
      </button>
      {expanded && dots}
    </div>
  )
}
