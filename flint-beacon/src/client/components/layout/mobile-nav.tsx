'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, LayoutGrid, Table2, BarChart3, MoreHorizontal, CalendarDays, Megaphone, BookOpen, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRole } from '../role-context'

const primaryNavItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/activities', icon: LayoutGrid, label: 'Activities' },
  { href: '/gradebook', icon: Table2, label: 'Gradebook' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics' },
]

const studentNavItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/activities', icon: LayoutGrid, label: 'My Work' },
  { href: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { href: '/bulletin-board', icon: Megaphone, label: 'Board' },
]

const moreNavItems = [
  { href: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { href: '/bulletin-board', icon: Megaphone, label: 'Bulletin Board' },
  { href: '/libraries', icon: BookOpen, label: 'Libraries' },
  { href: '/brainstorms', icon: LayoutGrid, label: 'Brainstorms' },
  { href: '/settings', icon: MoreHorizontal, label: 'Settings' },
]

/**
 * Bottom tab bar shown on mobile (<768px).
 * Teacher/Admin: 4 primary tabs + "More" overflow.
 * Student: 4 tabs only (Home, My Work, Calendar, Board), no More.
 */
export function MobileNav() {
  const pathname = usePathname()
  const { isStudent } = useRole()
  const [moreOpen, setMoreOpen] = useState(false)

  const navItems = isStudent ? studentNavItems : primaryNavItems

  const isMoreActive = !isStudent && moreNavItems.some((item) =>
    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
  )

  return (
    <>
      {/* More menu overlay — teacher/admin only */}
      {!isStudent && moreOpen && (
        <div className="hidden max-md:block fixed inset-0 z-[950]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMoreOpen(false)}
          />
          {/* Menu panel */}
          <div className="absolute bottom-16 left-2 right-2 bg-card border border-border rounded-2xl shadow-xl p-2 z-[951] safe-area-inset-bottom">
            <div className="flex items-center justify-between px-3 py-2 mb-1">
              <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">More</span>
              <button
                onClick={() => setMoreOpen(false)}
                className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors bg-transparent border-none cursor-pointer"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>
            {moreNavItems.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors',
                    active
                      ? 'text-primary bg-primary/5'
                      : 'text-foreground hover:bg-secondary'
                  )}
                >
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Bottom tab bar */}
      <nav
        aria-label="Mobile navigation"
        className="hidden max-md:flex fixed bottom-0 left-0 right-0 bg-card border-t border-border z-[900] h-16 items-center justify-around px-2 safe-area-inset-bottom"
      >
        {navItems.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-lg text-[11px] font-medium no-underline transition-colors',
                active
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="size-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}

        {/* More button — teacher/admin only */}
        {!isStudent && (
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className={cn(
              'flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-lg text-[11px] font-medium bg-transparent border-none cursor-pointer transition-colors',
              isMoreActive || moreOpen
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label="More navigation options"
            aria-expanded={moreOpen}
          >
            <MoreHorizontal className="size-5" />
            <span>More</span>
          </button>
        )}
      </nav>
    </>
  )
}
