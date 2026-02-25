'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Sidebar } from './sidebar'
import { MobileNav } from './mobile-nav'
import { SearchModal } from '../modals/search-modal'
import { AddClassModal } from '../modals/add-class-modal'
import { SparkyPanel } from '../sparky/sparky-panel'
import { NotificationsDropdown } from '../notifications/notifications-dropdown'
import { RoleProvider } from '../role-context'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [addClassOpen, setAddClassOpen] = useState(false)
  const [sparkyPanelOpen, setSparkyPanelOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  // Sidebar: default expanded on homepage, collapsed elsewhere. User can override.
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [userOverride, setUserOverride] = useState<boolean | null>(null)

  useEffect(() => {
    setMounted(true)
    const savedOverride = localStorage.getItem('flint-sidebar-override')
    if (savedOverride !== null) {
      setUserOverride(savedOverride === 'true')
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    const isHomePage = pathname === '/'
    if (userOverride !== null) {
      setSidebarCollapsed(userOverride)
    } else {
      setSidebarCollapsed(!isHomePage)
    }
  }, [pathname, mounted, userOverride])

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

  const toggleSidebar = () => {
    const newState = !sidebarCollapsed
    setSidebarCollapsed(newState)
    setUserOverride(newState)
    localStorage.setItem('flint-sidebar-override', String(newState))
  }

  return (
    <RoleProvider>
      <div className="flex h-screen overflow-hidden">
        {/* Skip link (WCAG) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        {/* Mobile overlay when sidebar is open */}
        {!sidebarCollapsed && (
          <div
            className="hidden max-md:block fixed inset-0 bg-black/30 z-[999]"
            onClick={toggleSidebar}
          />
        )}

        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
          onSearchClick={() => setSearchOpen(true)}
          onAddClassClick={() => setAddClassOpen(true)}
          onNotificationsClick={() => setNotificationsOpen(!notificationsOpen)}
        />

        <main
          id="main-content"
          className={cn(
            'flex-1 overflow-y-auto bg-background relative transition-[margin-right] duration-250 ease-in-out',
            sparkyPanelOpen && 'lg:mr-[400px]',
            // Add bottom padding on mobile for bottom nav
            'max-md:pb-20'
          )}
        >
          {children}
        </main>

        {/* Mobile bottom nav */}
        <MobileNav />

        {/* Modals */}
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <AddClassModal isOpen={addClassOpen} onClose={() => setAddClassOpen(false)} />

        {/* Notifications */}
        <NotificationsDropdown
          isOpen={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Sparky Panel */}
        <SparkyPanel
          isOpen={sparkyPanelOpen}
          onClose={() => setSparkyPanelOpen(false)}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Sparky FAB */}
        <button
          className={cn(
            'fixed bottom-6 right-4 w-14 h-14 rounded-full border-none bg-sparky cursor-pointer shadow-lg flex items-center justify-center overflow-hidden transition-transform duration-150 ease-in-out z-[1000]',
            'hover:scale-[1.04] hover:-translate-y-0.5',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            sparkyPanelOpen && 'hidden',
            // On mobile, position above bottom nav
            'max-md:bottom-20'
          )}
          onClick={() => setSparkyPanelOpen(true)}
          aria-label="Chat with Sparky"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sparky.png" alt="" className="w-11 h-11 rounded-full object-cover" />
        </button>
      </div>
    </RoleProvider>
  )
}
