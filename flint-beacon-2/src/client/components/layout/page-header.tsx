/**
 * v2 PageHeader — Title, breadcrumbs, description, action slot
 */

import Link from 'next/link'
import { IconChevronRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  description?: string
  breadcrumbs?: Breadcrumb[]
  /** Right-side action slot (buttons, dropdowns, etc.) */
  children?: React.ReactNode
  className?: string
  /** If true, renders title in display font (GT Super) */
  displayFont?: boolean
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  children,
  className,
  displayFont = false,
}: PageHeaderProps) {
  return (
    <header className={cn('px-6 pt-6 pb-4 md:px-8 md:pt-8', className)}>
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center gap-1 text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-1">
                {i > 0 && (
                  <IconChevronRight className="size-3.5" aria-hidden="true" stroke={1.75} />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-foreground transition-colors no-underline text-muted-foreground"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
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
          <div className="flex items-center gap-2 flex-shrink-0 self-start sm:self-auto">{children}</div>
        )}
      </div>
    </header>
  )
}
