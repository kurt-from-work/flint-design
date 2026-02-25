import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContentAreaProps {
  children: ReactNode
  /** Remove max-width constraint (for full-bleed content like gradebook) */
  fullWidth?: boolean
  /** Additional classNames */
  className?: string
}

/**
 * Standard content wrapper with consistent padding and max-width.
 * Use fullWidth for pages that need edge-to-edge content (gradebook table, etc.).
 */
export function ContentArea({ children, fullWidth = false, className }: ContentAreaProps) {
  return (
    <div className={cn(
      'px-6 pb-8 md:px-8',
      !fullWidth && 'max-w-[1200px]',
      className
    )}>
      {children}
    </div>
  )
}
