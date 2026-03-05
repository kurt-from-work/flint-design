/**
 * v3 AppShell — Sidebar (with built-in collapse toggle) + TopBar with actions
 *
 * Changes from v2:
 *   - Collapse toggle moved inside Sidebar header zone (no straddling button)
 *   - Search/Notifications/Sparky now in TopBar right side
 *   - Mobile top bar: Flint logo (orange) + hamburger left, search/bell/Sparky right
 */

'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { IconMenu2, IconSearch, IconBell, IconX } from '@tabler/icons-react'
import { Sidebar } from './sidebar'
import { TopBar } from './top-bar'
import { SearchModal } from '@/client/components/overlays/search-modal'
import { NotificationsPanel } from '@/client/components/overlays/notifications-panel'
import { PersonaSwitcher } from '@/client/components/persona-switcher'
import { SparkyPanel } from '@/client/components/sparky/sparky-panel'
import { FlintLogo } from '@/client/components/icons/flint-logo'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
}

/** Routes that render outside the shell (no sidebar / persona switcher). */
const STANDALONE_ROUTES = ['/tokens']

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sparkyPanelOpen, setSparkyPanelOpen] = useState(false)
  const [sparkyExpanded, setSparkyExpanded] = useState(false)
  const [pendingSparkyPrompt, setPendingSparkyPrompt] = useState<string | null>(null)
  const [pendingIsVideoRequest, setPendingIsVideoRequest] = useState(false)
  const [videoModalSrc, setVideoModalSrc] = useState<string | null>(null)

  // Close mobile menu + video modal on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setVideoModalSrc(null)
  }, [pathname])

  // Standalone pages bypass the shell entirely
  if (STANDALONE_ROUTES.some((r) => pathname === r || pathname.startsWith(r + '/'))) {
    return <>{children}</>
  }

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

  // Allow child pages to open Sparky via custom event (optionally with a prompt)
  useEffect(() => {
    const handleOpenSparky = (e: Event) => {
      setSparkyPanelOpen(true)
      const detail = (e as CustomEvent<{ prompt?: string; isVideoRequest?: boolean }>).detail
      if (detail?.prompt) {
        setPendingSparkyPrompt(detail.prompt)
      }
      if (detail?.isVideoRequest) {
        setPendingIsVideoRequest(true)
      }
    }
    window.addEventListener('open-sparky', handleOpenSparky)
    return () => window.removeEventListener('open-sparky', handleOpenSparky)
  }, [])

  // Listen for play-video events from Sparky panel
  useEffect(() => {
    const handlePlayVideo = (e: Event) => {
      const src = (e as CustomEvent<{ src: string }>).detail?.src
      if (src) setVideoModalSrc(src)
    }
    window.addEventListener('play-video', handlePlayVideo)
    return () => window.removeEventListener('play-video', handlePlayVideo)
  }, [])

  const sidebarContent = (
    <Sidebar
      collapsed={sidebarCollapsed}
      onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
    />
  )

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Skip link (WCAG 2.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-toast focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/30 z-app-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:block flex-shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile sidebar (slides in from left) */}
      <div
        className={cn(
          'md:hidden fixed inset-y-0 left-0 z-app-panel transition-transform duration-200 ease-in-out',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {sidebarContent}
      </div>

      {/* Main content area — shifted for Sparky panel on desktop (unless expanded) */}
      <div className={cn("flex-1 flex flex-col min-w-0 overflow-hidden transition-[margin] duration-250 ease-in-out", sparkyPanelOpen && !sparkyExpanded ? 'lg:mr-[400px]' : '')}>
        {/* Mobile top bar: hamburger + Flint logo (left) | search + bell + Sparky (right) */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-background flex-shrink-0">
          {/* Left: hamburger + Flint logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-9 h-9 rounded-lg flex items-center justify-center border-none bg-transparent text-foreground cursor-pointer hover:bg-secondary"
              aria-label="Open menu"
            >
              <IconMenu2 className="size-5" stroke={1.75} />
            </button>
            <FlintLogo size={20} className="text-primary" />
          </div>
          {/* Right: search + bell + Sparky */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <IconSearch className="size-[18px]" stroke={1.75} />
            </button>
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="Notifications"
              className="relative w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <IconBell className="size-[18px]" stroke={1.75} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <button
              onClick={() => setSparkyPanelOpen(true)}
              aria-label="Open Sparky AI assistant"
              className="flex-shrink-0 w-7 h-7 rounded-full bg-transparent border-none cursor-pointer transition-opacity hover:opacity-80 p-0 ml-0.5"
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
          </div>
        </div>

        {/* Desktop top bar */}
        <TopBar
          onSearchClick={() => setSearchOpen(true)}
          onNotificationsClick={() => setNotificationsOpen(!notificationsOpen)}
          notificationCount={3}
        />

        {/* Page content */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto bg-background"
        >
          {children}
        </main>
      </div>

      {/* Search modal (Cmd+K) */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Notifications panel */}
      <NotificationsPanel isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />

      {/* Video modal — covers main content area between sidebar and Sparky panel */}
      {videoModalSrc && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-background/95"
          style={{
            left: sidebarCollapsed ? 56 : 231,
            right: sparkyPanelOpen ? (sparkyExpanded ? 0 : 400) : 0,
          }}
        >
          <button
            onClick={() => setVideoModalSrc(null)}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center border-none bg-secondary text-foreground cursor-pointer hover:bg-secondary/80 transition-colors"
            aria-label="Close video"
          >
            <IconX className="size-5" stroke={1.75} />
          </button>
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            src={videoModalSrc}
            controls
            autoPlay
            className="max-w-[90%] max-h-[80vh] rounded-xl shadow-lg"
          />
        </div>
      )}

      {/* Sparky AI panel */}
      <SparkyPanel
        isOpen={sparkyPanelOpen}
        onClose={() => { setSparkyPanelOpen(false); setSparkyExpanded(false) }}
        sidebarCollapsed={sidebarCollapsed}
        pendingPrompt={pendingSparkyPrompt}
        pendingIsVideoRequest={pendingIsVideoRequest}
        onPromptConsumed={() => { setPendingSparkyPrompt(null); setPendingIsVideoRequest(false) }}
        isExpanded={sparkyExpanded}
        onExpandedChange={setSparkyExpanded}
      />

      {/* Sparky FAB — desktop only, visible when panel is closed */}
      {!sparkyPanelOpen && (
        <button
          onClick={() => setSparkyPanelOpen(true)}
          className="fixed bottom-6 right-6 z-[1000] w-14 h-14 rounded-full p-0 border-none cursor-pointer animate-sparky-fab-enter hidden lg:flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
          aria-label="Open Sparky AI assistant"
        >
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
            alt="Sparky"
            width={56}
            height={56}
            className="rounded-full"
            unoptimized
          />
        </button>
      )}

      {/* Persona switcher (floating bottom-center) */}
      <PersonaSwitcher />
    </div>
  )
}
