'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from './sidebar'
import { useTheme } from './theme-provider'
import { SearchModal } from '../modals/search-modal'
import { SettingsModal } from '../modals/settings-modal'
import { AddClassModal } from '../modals/add-class-modal'
import { SparkyPanel } from '../sparky/sparky-panel'
import { NotificationsDropdown } from '../notifications/notifications-dropdown'
import { IconMoon, IconSun, IconLayoutGrid, IconClock } from '@tabler/icons-react'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [addClassOpen, setAddClassOpen] = useState(false)
  const [sparkyPanelOpen, setSparkyPanelOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('flint-sidebar-collapsed')
    if (saved === 'true') {
      setSidebarCollapsed(true)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('flint-sidebar-collapsed', String(sidebarCollapsed))
    }
  }, [sidebarCollapsed, mounted])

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

  const toggleSidebar = () => {
    setSidebarCollapsed(prev => !prev)
  }

  return (
    <div className="app-shell">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        onSearchClick={() => setSearchOpen(true)}
        onSettingsClick={() => setSettingsOpen(true)}
        onAddClassClick={() => setAddClassOpen(true)}
        onNotificationsClick={() => setNotificationsOpen(!notificationsOpen)}
      />
      <main className="main-content">
        {children}
      </main>

      {/* Modals */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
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
        className={`sparky-fab ${sparkyPanelOpen ? 'hidden' : ''}`}
        onClick={() => setSparkyPanelOpen(true)}
        title="Chat with Sparky"
      >
        <img src="/images/sparky.png" alt="Sparky" />
      </button>

      {/* Footer Controls */}
      <div className="footer-controls">
        <button
          className={`control-btn ${theme === 'dark' ? 'active' : ''}`}
          onClick={toggleTheme}
          title="Toggle dark mode"
        >
          {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
        </button>
        <button className="control-btn" title="Design system">
          <IconLayoutGrid size={18} />
        </button>
        <button className="control-btn" title="Recent activity">
          <IconClock size={18} />
        </button>
      </div>

      <style jsx>{`
        .app-shell {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }
        .main-content {
          flex: 1;
          overflow-y: auto;
          background: var(--desk);
          position: relative;
          transition: margin-right 250ms ease;
        }

        :global(body.sparky-panel-open) .main-content {
          margin-right: 400px;
        }

        @media (max-width: 768px) {
          :global(body.sparky-panel-open) .main-content {
            margin-right: 0;
          }
        }

        /* Sparky FAB */
        .sparky-fab {
          position: fixed;
          bottom: 60px;
          right: 16px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: none;
          background: #F2C94C;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: transform 150ms ease, box-shadow 150ms ease;
          z-index: 1000;
        }
        .sparky-fab:hover {
          transform: scale(1.04) translateY(-2px);
        }
        .sparky-fab.hidden {
          display: none;
        }
        .sparky-fab img {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }

        /* Footer Controls */
        .footer-controls {
          position: fixed;
          bottom: 24px;
          right: 96px;
          display: flex;
          gap: 4px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 4px;
          box-shadow: var(--shadow-md);
          z-index: 100;
        }

        .control-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 100ms ease;
        }
        .control-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }
        .control-btn.active {
          background: var(--chalkboard);
          color: var(--paper);
        }
      `}</style>
    </div>
  )
}
