/**
 * @migration AppShell
 * @replaces Mantine AppShell + Mantine Navbar + Mantine Header
 * @changes
 *   - Mantine AppShell → flex layout with sidebar + top bar + main content
 *   - Mantine AppShell.Navbar → custom Sidebar component (expandable/collapsible)
 *   - Mantine AppShell.Header → TopBar with breadcrumb + "Hey Sparky!" button
 *   - Mantine AppShell.Main → <main> with flex-1
 *   - Toggle button straddles the sidebar/content dividing line (matches production)
 *   - Settings & Chats routes swap sidebar for section-specific nav
 * @tokens
 *   - bg-background → main content background (light/dark aware)
 *   - bg-sidebar → sidebar surface token
 */

'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { IconMenu2, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { Sidebar } from './sidebar'
import { SettingsSidebar } from './settings-sidebar'
import { ChatsSidebar } from './chats-sidebar'
import { TopBar } from './top-bar'
import { SearchModal } from '@/client/components/overlays/search-modal'
import { NotificationsPanel } from '@/client/components/overlays/notifications-panel'
import { PersonaSwitcher } from '@/client/components/persona-switcher'
import { FlintLogo } from '@/client/components/icons/flint-logo'
import { cn } from '@/lib/utils'
import { SIDEBAR_WIDTH, workspace } from '@/common/constants'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Cmd/Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Determine which sidebar to show based on route
  const isSettingsRoute = pathname.startsWith('/settings')
  const isChatsRoute = pathname.startsWith('/chats')

  // Only the main sidebar supports collapse
  const showToggle = !isSettingsRoute && !isChatsRoute

  const sidebarContent = isSettingsRoute ? (
    <SettingsSidebar />
  ) : isChatsRoute ? (
    <ChatsSidebar />
  ) : (
    <Sidebar
      onSearchClick={() => setSearchOpen(true)}
      onNotificationsClick={() => setNotificationsOpen(!notificationsOpen)}
      collapsed={sidebarCollapsed}
    />
  )

  const currentWidth = showToggle
    ? (sidebarCollapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded)
    : SIDEBAR_WIDTH.expanded

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Skip link (WCAG 2.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/30 z-[999]"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Desktop sidebar + toggle wrapper */}
      <div className="hidden md:block flex-shrink-0 relative">
        {sidebarContent}

        {/* Panel toggle button — straddles the sidebar border */}
        {showToggle && (
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="absolute z-[1] w-[30px] h-[30px] rounded-lg flex items-center justify-center bg-card border border-sidebar-border cursor-pointer transition-[left] duration-200 ease-in-out hover:bg-secondary"
            style={{
              top: 7,
              left: currentWidth - 15,
            }}
          >
            {sidebarCollapsed ? (
              <IconChevronRight className="size-5 text-muted-foreground" stroke={1.75} />
            ) : (
              <IconChevronLeft className="size-5 text-muted-foreground" stroke={1.75} />
            )}
          </button>
        )}
      </div>

      {/* Mobile sidebar (slides in from left) */}
      <div
        className={cn(
          'md:hidden fixed inset-y-0 left-0 z-[1000] transition-transform duration-200 ease-in-out',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {sidebarContent}
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar (hamburger + school icon | Flint logo) */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-sidebar flex-shrink-0">
          {/* Left: hamburger + school icon */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-9 h-9 rounded-lg flex items-center justify-center border-none bg-transparent text-foreground cursor-pointer hover:bg-black/[0.06] dark:hover:bg-white/10"
              aria-label="Open menu"
            >
              <IconMenu2 className="size-5" stroke={1.75} />
            </button>
            <div
              className="w-6 h-6 rounded-md flex-shrink-0"
              style={{ backgroundColor: workspace.color }}
              aria-label={workspace.name}
            />
          </div>
          {/* Right: Flint spark mark */}
          <FlintLogo size={20} className="text-foreground" />
        </div>

        {/* Desktop top bar */}
        <TopBar />

        {/* Page content */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto bg-background"
        >
          {children}
        </main>
      </div>

      {/* Search modal (⌘K) */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Notifications panel */}
      <NotificationsPanel isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} sidebarWidth={currentWidth} />

      {/* Persona switcher (floating bottom-right) */}
      <PersonaSwitcher />
    </div>
  )
}
