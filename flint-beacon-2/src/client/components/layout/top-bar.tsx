/**
 * v3 TopBar — Breadcrumbs (left) + Search / Notifications (right)
 */

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconHome, IconSearch, IconBell } from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'

interface BreadcrumbSegment {
  label: string
  href?: string
  icon?: TablerIcon
}

/** Static route → display label map */
const ROUTE_LABELS: Record<string, string> = {
  activities: 'Activities',
  analytics: 'Analytics',
  brainstorms: 'Brainstorms',
  calendar: 'Calendar',
  chats: 'Brainstorms',
  classes: 'Classes',
  curriculum: 'Curriculum',
  gradebook: 'Gradebook',
  libraries: 'Libraries',
  messages: 'Messages',
  profile: 'Profile',
  settings: 'Settings',
  staff: 'Staff & Members',
  students: 'Students',
  'bulletin-board': 'Bulletin Board',
  new: 'New',
  overview: 'Overview',
  edit: 'Edit',
  share: 'Share',
  practice: 'Practice',
}

/** Title-case a slug: "ap-chemistry-11" → "AP Chemistry 11" */
function titleCase(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function buildBreadcrumbs(pathname: string): BreadcrumbSegment[] {
  // Home only — single crumb, no link needed
  if (pathname === '/') {
    return [{ label: 'Home', icon: IconHome }]
  }

  const segments = pathname.split('/').filter(Boolean)
  const crumbs: BreadcrumbSegment[] = [{ label: 'Home', href: '/', icon: IconHome }]

  let cumulativePath = ''
  segments.forEach((seg, i) => {
    cumulativePath += `/${seg}`
    const isLast = i === segments.length - 1
    const label = ROUTE_LABELS[seg] || titleCase(seg)

    crumbs.push({
      label,
      href: isLast ? undefined : cumulativePath,
    })
  })

  return crumbs
}

interface TopBarProps {
  onSearchClick?: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
}

export function TopBar({ onSearchClick, onNotificationsClick, notificationCount = 0 }: TopBarProps) {
  const pathname = usePathname()
  const crumbs = buildBreadcrumbs(pathname)

  return (
    <header className="hidden md:flex items-center justify-between h-11 pl-[26px] pr-4 bg-background flex-shrink-0">
      {/* ── Left: breadcrumbs ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm min-w-0">
        {crumbs.map((crumb, i) => {
          const Icon = crumb.icon
          const isLast = i === crumbs.length - 1

          return (
            <span key={i} className="flex items-center gap-1 min-w-0">
              {i > 0 && (
                <span className="text-muted-foreground mx-1 select-none" aria-hidden>
                  /
                </span>
              )}
              {Icon && <Icon className="size-4 flex-shrink-0 text-muted-foreground" stroke={1.75} />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-muted-foreground truncate no-underline hover:text-foreground transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-foreground truncate">
                  {crumb.label}
                </span>
              )}
            </span>
          )
        })}
      </nav>

      {/* ── Right: Search + Notifications ── */}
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
            <span className="absolute top-1 right-0.5 w-2 h-2 rounded-full bg-primary" />
          )}
        </button>

      </div>
    </header>
  )
}
