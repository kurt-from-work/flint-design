/**
 * @migration ContentArea
 * @replaces Mantine Container + Mantine Paper for page content wrapping
 * @changes
 *   - Mantine Container → div with max-w-* and mx-auto
 *   - Mantine Paper → bg-card with rounded + border (when elevated)
 *   - Mantine Container fluid → max-w-full
 *   - Mantine Container size="xl" → max-w-screen-xl
 * @tokens
 *   - bg-background for full-width sections
 *   - bg-card + border for elevated card sections
 *   - Responsive padding: px-4 sm:px-6 lg:px-8
 */

import { cn } from '@/lib/utils'

interface ContentAreaProps {
  children: React.ReactNode
  className?: string
  /** If true, applies max-width constraint. Default true. */
  constrained?: boolean
  /** Max-width class. Default: max-w-screen-xl */
  maxWidth?: string
  /** Remove horizontal padding */
  noPadding?: boolean
}

export function ContentArea({
  children,
  className,
  constrained = true,
  maxWidth = 'max-w-screen-xl',
  noPadding = false,
}: ContentAreaProps) {
  return (
    <div
      className={cn(
        !noPadding && 'px-4 sm:px-6 lg:px-8',
        constrained && `mx-auto ${maxWidth}`,
        className
      )}
    >
      {children}
    </div>
  )
}
