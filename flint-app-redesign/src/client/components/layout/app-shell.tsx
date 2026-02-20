'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Sidebar } from './sidebar'
import { useTheme } from 'next-themes'
import { SearchModal } from '../modals/search-modal'
import { AddClassModal } from '../modals/add-class-modal'
import { SparkyPanel } from '../sparky/sparky-panel'
import { NotificationsDropdown } from '../notifications/notifications-dropdown'
import { Moon, Sun, LayoutGrid, Clock } from 'lucide-react'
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
  const { theme, setTheme } = useTheme()

  // Sidebar collapsed state: default open on homepage, closed on other pages
  // User can manually override; we track manual override in localStorage
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [userOverride, setUserOverride] = useState<boolean | null>(null)

  useEffect(() => {
    setMounted(true)
    const savedOverride = localStorage.getItem('flint-sidebar-override')
    if (savedOverride !== null) {
      setUserOverride(savedOverride === 'true')
    }
  }, [])

  // Set sidebar state based on route + user override
  useEffect(() => {
    if (!mounted) return

    const isHomePage = pathname === '/'
    // Settings page has its own layout, so sidebar is hidden there
    const isSettingsPage = pathname.startsWith('/settings')

    if (isSettingsPage) {
      // Settings page doesn't show main sidebar
      setSidebarCollapsed(true)
      return
    }

    if (userOverride !== null) {
      // If user has manually toggled, respect that
      setSidebarCollapsed(userOverride)
    } else {
      // Default: open on homepage, closed everywhere else
      setSidebarCollapsed(!isHomePage)
    }
  }, [pathname, mounted, userOverride])

  // Keyboard shortcut for search (Cmd/Ctrl + K)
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

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const toggleSidebar = () => {
    const newState = !sidebarCollapsed
    setSidebarCollapsed(newState)
    setUserOverride(newState)
    localStorage.setItem('flint-sidebar-override', String(newState))
  }

  // Settings page renders its own layout (no main sidebar)
  const isSettingsPage = pathname.startsWith('/settings')

  if (isSettingsPage) {
    return (
      <div className="flex h-screen overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-background relative">
          {children}
        </main>

        {/* Modals */}
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

        {/* Sparky Floating Button */}
        <button
          className={cn(
            'fixed bottom-[60px] right-4 w-14 h-14 rounded-full border-none bg-[#F2C94C] cursor-pointer shadow-lg flex items-center justify-center overflow-hidden transition-transform duration-150 ease-in-out z-[1000]',
            'hover:scale-[1.04] hover:-translate-y-0.5',
            sparkyPanelOpen && 'hidden'
          )}
          onClick={() => setSparkyPanelOpen(true)}
          title="Chat with Sparky"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sparky.png" alt="Sparky" className="w-11 h-11 rounded-full object-cover" />
        </button>

        {/* Sparky Panel */}
        <SparkyPanel
          isOpen={sparkyPanelOpen}
          onClose={() => setSparkyPanelOpen(false)}
          sidebarCollapsed={true}
        />

        {/* Footer Controls */}
        {mounted && (
          <div className="fixed bottom-6 right-24 flex gap-1 bg-card border border-border rounded-xl p-1 shadow-md z-[100]">
            <button
              className={cn(
                'w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100',
                'hover:bg-accent hover:text-foreground',
                theme === 'dark' && 'bg-foreground text-background'
              )}
              onClick={toggleTheme}
              title="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
            </button>
            <button
              className="w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100 hover:bg-accent hover:text-foreground"
              title="Design system"
            >
              <LayoutGrid className="size-[18px]" />
            </button>
            <button
              className="w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100 hover:bg-accent hover:text-foreground"
              title="Recent activity"
            >
              <Clock className="size-[18px]" />
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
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
        className={cn(
          'flex-1 overflow-y-auto bg-background relative transition-[margin-right] duration-250 ease-in-out',
          sparkyPanelOpen && 'mr-[400px] max-lg:mr-0'
        )}
      >
        {children}
      </main>

      {/* Modals */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <AddClassModal isOpen={addClassOpen} onClose={() => setAddClassOpen(false)} />

      {/* Notifications Dropdown */}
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

      {/* Sparky Floating Button */}
      <button
        className={cn(
          'fixed bottom-[60px] right-4 w-14 h-14 rounded-full border-none bg-[#F2C94C] cursor-pointer shadow-lg flex items-center justify-center overflow-hidden transition-transform duration-150 ease-in-out z-[1000]',
          'hover:scale-[1.04] hover:-translate-y-0.5',
          sparkyPanelOpen && 'hidden'
        )}
        onClick={() => setSparkyPanelOpen(true)}
        title="Chat with Sparky"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/sparky.png" alt="Sparky" className="w-11 h-11 rounded-full object-cover" />
      </button>

      {/* Footer Controls */}
      {mounted && (
        <div className="fixed bottom-6 right-24 flex gap-1 bg-card border border-border rounded-xl p-1 shadow-md z-[100]">
          <button
            className={cn(
              'w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100',
              'hover:bg-accent hover:text-foreground',
              theme === 'dark' && 'bg-foreground text-background'
            )}
            onClick={toggleTheme}
            title="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
          <button
            className="w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100 hover:bg-accent hover:text-foreground"
            title="Design system"
          >
            <LayoutGrid className="size-[18px]" />
          </button>
          <button
            className="w-9 h-9 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all duration-100 hover:bg-accent hover:text-foreground"
            title="Recent activity"
          >
            <Clock className="size-[18px]" />
          </button>
        </div>
      )}
    </div>
  )
}
