'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  IconHome,
  IconSearch,
  IconBell,
  IconMessageCircle,
  IconLayoutGrid,
  IconNotebook,
  IconTable,
  IconCalendarEvent,
  IconChartBar,
  IconBooks,
  IconSettings,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconPlus,
  IconCaretDown
} from '@tabler/icons-react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  onSearchClick: () => void
  onSettingsClick: () => void
  onAddClassClick: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
}

const contentNavItems = [
  { href: '/brainstorms', icon: IconMessageCircle, label: 'Brainstorms' },
  { href: '/activities', icon: IconLayoutGrid, label: 'Activities' },
  { href: '/syllabus', icon: IconNotebook, label: 'Syllabus' },
  { href: '/gradebook', icon: IconTable, label: 'Gradebook' },
  { href: '/events', icon: IconCalendarEvent, label: 'Events' },
  { href: '/analytics', icon: IconChartBar, label: 'Analytics' },
]

const classes = [
  { id: '11th-grade-physics', emoji: '⚛️', name: '11th Grade Physics' },
  { id: 'ap-english', emoji: '📚', name: 'AP English' },
  { id: 'algebra', emoji: '🔢', name: 'Algebra' },
  { id: 'geometry', emoji: '📐', name: 'Geometry' },
]

export function Sidebar({
  collapsed,
  onToggle,
  onSearchClick,
  onSettingsClick,
  onAddClassClick,
  onNotificationsClick,
  notificationCount = 6
}: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      <nav className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <Link href="/" className="sidebar-logo">
            <div className="logo-icon">
              <img
                src="https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png"
                alt="Orchard Academy"
              />
            </div>
            {!collapsed && (
              <>
                <span className="org-name">Orchard Academy</span>
                <IconCaretDown size={14} className="logo-caret" />
              </>
            )}
          </Link>
          {!collapsed && (
            <button className="sidebar-toggle" onClick={onToggle}>
              <IconLayoutSidebarLeftCollapse size={22} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="sidebar-nav">
          <NavItem
            href="/"
            icon={IconHome}
            label="Home"
            active={pathname === '/'}
            collapsed={collapsed}
          />
          <NavItem
            href="#search"
            icon={IconSearch}
            label="Search"
            action
            collapsed={collapsed}
            onClick={onSearchClick}
          />
          <NavItem
            href="#notifications"
            icon={IconBell}
            label="Notifications"
            badge={notificationCount}
            action
            collapsed={collapsed}
            onClick={onNotificationsClick}
          />

          <div className="nav-divider" />

          {contentNavItems.map((item) => (
            <NavItem
              key={item.href}
              {...item}
              active={pathname === item.href || pathname.startsWith(item.href + '/')}
              collapsed={collapsed}
            />
          ))}

          <div className="nav-divider" />

          <NavItem
            href="/libraries"
            icon={IconBooks}
            label="Libraries"
            active={pathname === '/libraries'}
            collapsed={collapsed}
          />

          <div className="nav-divider" />

          {/* Classes section */}
          {!collapsed && (
            <>
              <div className="nav-section-title">
                <span>Classes</span>
                <button className="add-btn" onClick={onAddClassClick}>
                  <IconPlus size={14} />
                </button>
              </div>
              {classes.map((cls) => (
                <Link
                  key={cls.id}
                  href={`/classes/${cls.id}`}
                  className={`group-item ${pathname === `/classes/${cls.id}` ? 'active' : ''}`}
                >
                  <span className="group-emoji">{cls.emoji}</span>
                  <span className="group-name">{cls.name}</span>
                </Link>
              ))}
              <Link href="/classes" className="see-all-link">
                See all
              </Link>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <NavItem
            href="#settings"
            icon={IconSettings}
            label="Settings"
            action
            collapsed={collapsed}
            onClick={onSettingsClick}
          />
          <div className="user-btn">
            <div className="user-avatar">KJ</div>
            {!collapsed && (
              <div className="user-info">
                <div className="user-name">Kurt Jeske</div>
                <div className="user-org">Orchard Academy</div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button className="expand-btn global-expand-btn" onClick={onToggle}>
          <IconLayoutSidebarLeftExpand size={22} />
        </button>
      )}

      <style jsx global>{`
        .sidebar {
          width: var(--sidebar-width-expanded);
          background: var(--sidebar-bg);
          border-right: 1px solid var(--sidebar-border);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          transition: width 0.2s ease;
          overflow: hidden;
        }
        .sidebar.collapsed {
          width: var(--sidebar-width-collapsed);
          overflow: visible;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          height: 56px;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 600;
          color: var(--chalkboard);
          text-decoration: none;
          white-space: nowrap;
        }
        .sidebar.collapsed .sidebar-logo {
          padding-left: 4px;
        }

        .logo-icon {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .logo-icon img {
          width: 24px;
          height: 24px;
          border-radius: 4px;
        }

        .org-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--chalkboard);
        }

        .logo-caret {
          color: var(--text-muted);
          margin-left: -4px;
        }

        .sidebar-toggle {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 50ms ease;
          flex-shrink: 0;
          margin-top: -2px;
        }
        .sidebar-toggle:hover {
          background: rgba(0, 0, 0, 0.06);
          color: var(--chalkboard);
        }

        .sidebar-nav {
          flex: 1;
          padding: 8px;
          overflow-y: auto;
        }
        .sidebar.collapsed .sidebar-nav {
          overflow: visible;
        }

        .nav-divider {
          height: 1px;
          background: var(--sidebar-border);
          margin: 8px 12px;
        }
        .sidebar.collapsed .nav-divider {
          margin: 8px 8px;
        }

        .nav-section-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 12px 6px;
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .add-btn {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 50ms ease;
        }
        .add-btn:hover {
          background: rgba(0, 0, 0, 0.06);
          color: var(--chalkboard);
        }

        .group-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          cursor: pointer;
          transition: all 50ms ease;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 2px;
        }
        .group-item:hover {
          background: rgba(0, 0, 0, 0.06);
          color: var(--chalkboard);
        }
        .group-item.active {
          background: var(--sidebar-active-bg);
          color: var(--sidebar-active-text);
        }

        .group-emoji {
          font-size: 14px;
          width: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-align: center;
        }

        .group-name {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .see-all-link {
          display: block;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 50ms ease;
        }
        .see-all-link:hover {
          color: var(--chalkboard);
        }

        .sidebar-footer {
          padding: 8px;
          border-top: 1px solid var(--sidebar-border);
        }

        .user-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 50ms ease;
          width: 100%;
        }
        .user-btn:hover {
          background: rgba(0, 0, 0, 0.06);
        }
        .sidebar.collapsed .user-btn {
          justify-content: center;
        }
        .sidebar.collapsed .user-info {
          display: none;
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6B4A68 0%, #8B5A8B 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .user-info {
          flex: 1;
          min-width: 0;
          text-align: left;
        }

        .user-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--chalkboard);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-org {
          font-size: 11px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .expand-btn {
          position: fixed;
          left: 56px;
          top: 10px;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: none;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 50ms ease;
          z-index: 99;
        }
        .expand-btn:hover {
          background: var(--hover-bg);
          color: var(--text-secondary);
        }
        .sidebar.collapsed ~ .main-content .expand-btn,
        .global-expand-btn {
          display: flex;
        }

        /* Tooltip for collapsed nav items */
        .sidebar.collapsed .nav-item::after {
          content: attr(data-tooltip);
          position: absolute;
          left: calc(100% + 8px);
          top: 50%;
          transform: translateY(-50%);
          background: #E7DFD6;
          color: #1A1A1A;
          padding: 6px 10px 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 150ms ease, visibility 150ms ease;
          z-index: 1000;
        }
        .sidebar.collapsed .nav-item:hover::after {
          opacity: 1;
          visibility: visible;
        }
        .sidebar.collapsed .nav-item {
          position: relative;
          padding: 10px 11px;
        }
        .sidebar.collapsed .nav-item .nav-label {
          display: none;
        }
        /* Show label for active item even when collapsed */
        .sidebar.collapsed .nav-item.active .nav-label {
          display: inline;
        }
        .sidebar.collapsed .nav-item .nav-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          margin-left: 0;
          padding: 0 4px;
          min-width: 14px;
          height: 14px;
          font-size: 9px;
        }

        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            left: 0;
            top: 0;
            height: 100vh;
            z-index: 1000;
            transform: translateX(-100%);
          }
          .sidebar:not(.collapsed) {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  )
}

interface NavItemProps {
  href: string
  icon: React.ComponentType<{ size?: number | string }>
  label: string
  active?: boolean
  badge?: number
  action?: boolean
  collapsed?: boolean
  onClick?: () => void
}

function NavItem({ href, icon: Icon, label, active, badge, action, collapsed, onClick }: NavItemProps) {
  const content = (
    <>
      <span className="nav-icon">
        <Icon size={18} />
      </span>
      <span className="nav-label">{label}</span>
      {badge && <span className="nav-badge">{badge}</span>}
    </>
  )

  if (action) {
    return (
      <>
        <button
          className={`nav-item ${active ? 'active' : ''}`}
          data-tooltip={label}
          onClick={onClick}
        >
          {content}
        </button>
        <NavItemStyles />
      </>
    )
  }

  return (
    <>
      <Link
        href={href}
        className={`nav-item ${active ? 'active' : ''}`}
        data-tooltip={label}
        onClick={onClick}
      >
        {content}
      </Link>
      <NavItemStyles />
    </>
  )
}

function NavItemStyles() {
  return (
    <style jsx global>{`
      .nav-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 500;
        color: var(--text-secondary);
        text-decoration: none;
        cursor: pointer;
        transition: all 50ms ease;
        white-space: nowrap;
        margin-bottom: 2px;
        border: none;
        background: transparent;
        width: 100%;
        text-align: left;
      }
      .nav-item:hover {
        background: rgba(0, 0, 0, 0.06);
        color: var(--chalkboard);
      }
      .nav-item.active {
        background: var(--sidebar-active-bg);
        color: var(--sidebar-active-text);
      }

      .nav-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }

      .nav-badge {
        margin-left: auto;
        background: var(--chalkboard);
        color: var(--sidebar-active-text);
        font-size: 11px;
        font-weight: 600;
        padding: 1px 6px;
        border-radius: 10px;
        min-width: 18px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .nav-item.active .nav-badge {
        background: var(--sidebar-active-text);
        color: var(--chalkboard);
      }
    `}</style>
  )
}
