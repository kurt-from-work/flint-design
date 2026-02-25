/**
 * @migration PageHeader
 * @replaces Mantine Group + Mantine Title + custom header layouts
 * @changes
 *   - Mantine Group → flex div with justify-between
 *   - Mantine Title → h1/h2 with Tailwind text utilities + GT Super font
 *   - Mantine Breadcrumbs → shadcn Breadcrumb (see Breadcrumb component docs)
 *   - Mantine ActionIcon → Button variant="ghost" size="icon"
 * @tokens
 *   - text-foreground for headings
 *   - font-display for GT Super Display headings (--font-gt-super)
 *   - border-b border-border for bottom separator
 */

import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode
  className?: string
  /** If true, renders title in display font (GT Super) */
  displayFont?: boolean
}

export function PageHeader({
  title,
  description,
  children,
  className,
  displayFont = false,
}: PageHeaderProps) {
  return (
    <div className={cn('px-6 py-5 md:px-8', className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1
            className={cn(
              'text-2xl font-bold text-foreground tracking-tight',
              displayFont && 'font-display'
            )}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {children && (
          <div className="flex items-center gap-2 flex-shrink-0">{children}</div>
        )}
      </div>
    </div>
  )
}
