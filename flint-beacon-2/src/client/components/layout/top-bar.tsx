/**
 * v3 TopBar — Breadcrumbs (left) + Search / Notifications / Sparky (right)
 */

'use client'

import { usePathname } from 'next/navigation'
import { IconHome, IconBolt, IconSearch, IconBell } from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'

interface BreadcrumbSegment {
  label: string
  icon?: TablerIcon
}

function buildBreadcrumbs(pathname: string): BreadcrumbSegment[] {
  if (pathname === '/') {
    return [{ label: 'Home', icon: IconHome }]
  }

  const segments = pathname.split('/').filter(Boolean)

  if (segments[0] === 'activities') {
    const crumbs: BreadcrumbSegment[] = [{ label: 'Activities', icon: IconBolt }]
    if (segments.length >= 3) {
      const sub = segments[2]
      if (sub === 'overview') crumbs.push({ label: 'Overview' })
      else if (sub === 'settings') crumbs.push({ label: 'Settings' })
      else crumbs.push({ label: sub.charAt(0).toUpperCase() + sub.slice(1).replace(/-/g, ' ') })
    }
    return crumbs
  }

  return [{ label: segments[0].charAt(0).toUpperCase() + segments[0].slice(1).replace(/-/g, ' ') }]
}

interface TopBarProps {
  onSearchClick?: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
}

export function TopBar({ onSearchClick, onNotificationsClick, notificationCount = 0 }: TopBarProps) {
  const pathname = usePathname()
  const crumbs = buildBreadcrumbs(pathname)
  const RootIcon = crumbs[0]?.icon

  return (
    <header className="hidden md:flex items-center justify-between h-11 pl-[26px] pr-4 bg-background flex-shrink-0">
      {/* ── Left: breadcrumbs ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm min-w-0">
        {crumbs.map((crumb, i) => {
          const Icon = i === 0 ? RootIcon : undefined
          const isLast = i === crumbs.length - 1

          return (
            <span key={i} className="flex items-center gap-1 min-w-0">
              {i > 0 && (
                <span className="text-muted-foreground mx-0.5 select-none" aria-hidden>
                  &gt;
                </span>
              )}
              {Icon && <Icon className="size-4 flex-shrink-0 text-muted-foreground" stroke={1.75} />}
              <span
                className={
                  isLast
                    ? 'font-medium text-foreground truncate'
                    : 'text-muted-foreground truncate'
                }
              >
                {crumb.label}
              </span>
            </span>
          )
        })}
      </nav>

      {/* ── Right: Search + Notifications + Sparky ── */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {/* Search */}
        <button
          onClick={onSearchClick}
          aria-label="Search"
          className="w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <IconSearch className="size-[18px]" stroke={1.75} />
        </button>

        {/* Notifications */}
        <button
          onClick={onNotificationsClick}
          aria-label="Notifications"
          className="relative w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <IconBell className="size-[18px]" stroke={1.75} />
          {notificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
          )}
        </button>

      </div>
    </header>
  )
}
