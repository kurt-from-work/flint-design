'use client'

import Link from 'next/link'
import { IconArrowRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface EmptyStateAction {
  label: string
  href: string
  variant?: 'default' | 'outline' | 'secondary'
}

interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
  actions?: EmptyStateAction[]
  className?: string
  /** Compact mode for inline empty states within tabs/sections */
  compact?: boolean
}

/**
 * Reusable empty state component for new-user experiences and zero-data states.
 * Follows Flint design system: dashed border, semantic tokens, no shadows.
 */
export function EmptyState({ icon, title, description, actions, className, compact }: EmptyStateProps) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center text-center border border-dashed border-border rounded-xl',
      compact ? 'py-8 px-6' : 'py-12 px-8',
      className
    )}>
      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className={cn(
        'font-semibold text-foreground mb-2',
        compact ? 'text-sm' : 'text-base'
      )}>
        {title}
      </h3>
      <p className={cn(
        'text-muted-foreground max-w-md mb-6',
        compact ? 'text-xs' : 'text-sm'
      )}>
        {description}
      </p>
      {actions && actions.length > 0 && (
        <div className="flex items-center gap-3">
          {actions.map((action) => (
            <Button key={action.label} variant={action.variant ?? 'default'} size="sm" asChild>
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

interface OnboardingCardProps {
  icon: React.ReactNode
  title: string
  description: string
  href: string
  className?: string
}

/**
 * Onboarding action card for new-user home pages.
 * Rendered as a clickable card with arrow CTA.
 */
export function OnboardingCard({ icon, title, description, href, className }: OnboardingCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group flex items-center gap-4 rounded-xl border border-border p-4',
        'hover:border-border-hover transition-[border-color] duration-normal ease-default',
        'no-underline',
        className
      )}
    >
      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-foreground mb-0.5">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
      </div>
      <IconArrowRight
        className="size-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
        stroke={1.75}
      />
    </Link>
  )
}
