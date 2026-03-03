/**
 * v2 TopBar — Simplified breadcrumbs + Sparky icon button (right)
 */

'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { IconHome, IconBolt } from '@tabler/icons-react'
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
    const crumbs: BreadcrumbSegment[] = [{ label: 'My activities', icon: IconBolt }]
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
  onSparkyClick?: () => void
}

export function TopBar({ onSparkyClick }: TopBarProps) {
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

      {/* ── Right: Sparky icon ── */}
      <button
        onClick={onSparkyClick}
        aria-label="Open Sparky AI assistant"
        className="flex-shrink-0 w-7 h-7 rounded-full bg-transparent border-none cursor-pointer transition-opacity hover:opacity-80 p-0"
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
          alt="Sparky"
          width={28}
          height={28}
          className="rounded-full"
          unoptimized
        />
      </button>
    </header>
  )
}
