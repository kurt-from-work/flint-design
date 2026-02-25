/**
 * @migration TopBar
 * @replaces Mantine Header breadcrumb bar + custom top-bar layout
 * @changes
 *   - Mantine Header → <header> with Tailwind flex layout
 *   - Mantine Breadcrumbs → custom breadcrumb built from pathname segments
 *   - Mantine ActionIcon (back) → Button variant="ghost" size="icon" with ChevronLeft
 *   - "Hey Sparky!" button → Button variant="outline" with Sparky avatar image
 *   - Hidden on /settings and /chats routes (those pages own their own top nav)
 * @tokens
 *   - bg-background → header surface
 *   - border-b border-border → bottom separator
 *   - text-foreground / text-muted-foreground → breadcrumb text
 */

'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import {
  IconHome,
  IconBolt,
  IconChartBar,
  IconLibrary,
  IconGlobe,
  IconUsers,
  IconDots,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { HeySparkyDropdown } from '@/client/components/overlays/hey-sparky-dropdown'

/* ── Route → breadcrumb config ── */

interface BreadcrumbSegment {
  label: string
  icon?: TablerIcon
}

/**
 * Builds an ordered breadcrumb list from the current pathname.
 * Dynamic segments (e.g. [id]) are consumed but not rendered as labels;
 * instead the next meaningful segment becomes the crumb label.
 */
function buildBreadcrumbs(pathname: string): BreadcrumbSegment[] {
  // Root
  if (pathname === '/') {
    return [{ label: 'Home', icon: IconHome }]
  }

  const segments = pathname.split('/').filter(Boolean)

  // ── Activities ──
  if (segments[0] === 'activities') {
    const crumbs: BreadcrumbSegment[] = [{ label: 'My activities', icon: IconBolt }]

    // /activities/[id]/overview or /activities/[id]/settings
    if (segments.length >= 3) {
      const sub = segments[2]
      if (sub === 'overview') crumbs.push({ label: 'Overview' })
      else if (sub === 'settings') crumbs.push({ label: 'Settings' })
      else crumbs.push({ label: capitalize(sub) })
    }

    return crumbs
  }

  // ── Analytics ──
  if (segments[0] === 'analytics') {
    return [{ label: 'Analytics', icon: IconChartBar }]
  }

  // ── School library ──
  if (segments[0] === 'library') {
    return [{ label: 'School library', icon: IconLibrary }]
  }

  // ── Public library ──
  if (segments[0] === 'public' && segments[1] === 'library') {
    return [{ label: 'Public library', icon: IconGlobe }]
  }

  // ── Groups ──
  if (segments[0] === 'groups') {
    const crumbs: BreadcrumbSegment[] = [{ label: 'Groups', icon: IconUsers }]

    // /groups/[id] — the dynamic id is not a useful label, but the page
    // component can override via context. For now we show "Groups" only.
    return crumbs
  }

  // Fallback: capitalise the first segment
  return [{ label: capitalize(segments[0]) }]
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ')
}

/* ── TopBar component ── */

export function TopBar() {
  const pathname = usePathname()

  // Settings and Chats routes have their own breadcrumbs / top nav
  const isSettingsRoute = pathname.startsWith('/settings')
  const isChatsRoute = pathname.startsWith('/chats')

  if (isSettingsRoute || isChatsRoute) {
    return null
  }

  const crumbs = buildBreadcrumbs(pathname)
  const RootIcon = crumbs[0]?.icon

  return (
    <header className="hidden md:flex items-center justify-between h-11 pl-[26px] pr-4 border-b border-border bg-background flex-shrink-0">
      {/* ── Left: breadcrumbs ── */}
      <div className="flex items-center gap-1 min-w-0">
        {/* Breadcrumb trail */}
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
      </div>

      {/* ── Right: action area + Hey Sparky! ── */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <HeySparkyDropdown>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs font-medium"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
              alt=""
              width={16}
              height={16}
              className="rounded-full"
              unoptimized
            />
            &quot;Hey Sparky!&quot;
          </Button>
        </HeySparkyDropdown>
      </div>
    </header>
  )
}
