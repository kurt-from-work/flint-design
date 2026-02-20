'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import {
  Home,
  Search,
  Bell,
  MessageCircle,
  LayoutGrid,
  BookOpen,
  Table2,
  CalendarDays,
  BarChart3,
  Library,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  ChevronsUpDown,
  User,
  Cookie,
  LogOut,
  Import,
  SearchIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  onSearchClick: () => void
  onAddClassClick: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
}

const contentNavItems = [
  { href: '/brainstorms', icon: MessageCircle, label: 'Brainstorms' },
  { href: '/activities', icon: LayoutGrid, label: 'Activities' },
  { href: '/syllabus', icon: BookOpen, label: 'Syllabus' },
  { href: '/gradebook', icon: Table2, label: 'Gradebook' },
  { href: '/events', icon: CalendarDays, label: 'Events' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics' },
]

const classes = [
  { id: '11th-grade-physics', emoji: '⚛️', name: '11th Grade Physics' },
  { id: 'ap-english', emoji: '📚', name: 'AP English' },
  { id: 'algebra', emoji: '🔢', name: 'Algebra' },
  { id: 'geometry', emoji: '📐', name: 'Geometry' },
]

const terms = [
  { id: 'test', label: 'Test term' },
  { id: '25-26', label: '25-26 SY' },
  { id: '23-24', label: '2023-24 School year' },
  { id: '24-25', label: '2024-25 School Year' },
]

const workspaces = [
  { id: 'orchard', label: 'Orchard Academy', active: true, logo: 'https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png' },
]

export function Sidebar({
  collapsed,
  onToggle,
  onSearchClick,
  onAddClassClick,
  onNotificationsClick,
  notificationCount = 5,
}: SidebarProps) {
  const pathname = usePathname()
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [addGroupOpen, setAddGroupOpen] = useState(false)
  const schoolDropdownRef = useRef<HTMLDivElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const addGroupRef = useRef<HTMLDivElement>(null)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (schoolDropdownRef.current && !schoolDropdownRef.current.contains(e.target as Node)) {
        setSchoolDropdownOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
      if (addGroupRef.current && !addGroupRef.current.contains(e.target as Node)) {
        setAddGroupOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <TooltipProvider delayDuration={0}>
      <nav
        className={cn(
          'flex flex-col flex-shrink-0 bg-sidebar border-r border-sidebar-border transition-all duration-200 ease-in-out h-screen',
          collapsed ? 'w-14' : 'w-[231px]',
          // Mobile: hide completely when collapsed (shown as overlay when open)
          'max-md:fixed max-md:left-0 max-md:top-0 max-md:z-[1000]',
          collapsed ? 'max-md:-translate-x-full' : 'max-md:translate-x-0'
        )}
      >
        {/* School Header */}
        <div className="relative flex-shrink-0" ref={schoolDropdownRef}>
          <div className="flex items-center justify-between px-3 h-14">
            <button
              onClick={() => !collapsed && setSchoolDropdownOpen(!schoolDropdownOpen)}
              className={cn(
                'flex items-center gap-2.5 text-sm font-semibold text-foreground bg-transparent border-none cursor-pointer whitespace-nowrap p-0',
                collapsed && 'pl-1'
              )}
            >
              <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png"
                  alt="Orchard Academy"
                  className="w-6 h-6 rounded"
                />
              </div>
              {!collapsed && (
                <>
                  <span className="text-sm font-semibold text-foreground">Orchard Academy</span>
                  <ChevronsUpDown className="size-3.5 text-muted-foreground -ml-1" />
                </>
              )}
            </button>
            {!collapsed && (
              <button
                className="w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 hover:bg-black/[0.06] hover:text-foreground flex-shrink-0 -mt-0.5"
                onClick={onToggle}
              >
                <PanelLeftClose className="size-[22px]" />
              </button>
            )}
          </div>

          {/* School Dropdown */}
          {schoolDropdownOpen && !collapsed && (
            <div className="absolute top-full left-2 right-2 mt-1 bg-card border border-border rounded-xl shadow-lg z-[1100] py-1 max-h-[400px] overflow-y-auto">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Switch terms
              </div>
              {terms.map((term) => (
                <button
                  key={term.id}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                  onClick={() => setSchoolDropdownOpen(false)}
                >
                  {term.label}
                </button>
              ))}

              <div className="h-px bg-border my-1" />

              <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Switch workspace
              </div>
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                  onClick={() => setSchoolDropdownOpen(false)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ws.logo} alt={ws.label} className="w-5 h-5 rounded" />
                  <span>{ws.label}</span>
                  {ws.active && <span className="text-muted-foreground ml-auto">✓</span>}
                </button>
              ))}
              <button
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                onClick={() => setSchoolDropdownOpen(false)}
              >
                <Plus className="size-4" />
                <span>Create workspace</span>
              </button>
              <button
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                onClick={() => setSchoolDropdownOpen(false)}
              >
                <SearchIcon className="size-4" />
                <span>Browse workspaces</span>
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className={cn('flex-1 p-2 overflow-y-auto', collapsed && 'overflow-visible')}>
          <NavItem
            href="/"
            icon={Home}
            label="Home"
            active={pathname === '/'}
            collapsed={collapsed}
          />
          <NavItem
            href="#search"
            icon={Search}
            label="Search"
            action
            collapsed={collapsed}
            onClick={onSearchClick}
          />
          <NavItem
            href="#notifications"
            icon={Bell}
            label="Notifications"
            badge={notificationCount}
            action
            collapsed={collapsed}
            onClick={onNotificationsClick}
          />

          <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />

          {/* Content nav items */}
          {contentNavItems.map((item) => (
            <NavItem
              key={item.href}
              {...item}
              active={pathname === item.href || pathname.startsWith(item.href + '/')}
              collapsed={collapsed}
            />
          ))}

          <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />

          <NavItem
            href="/libraries"
            icon={Library}
            label="Libraries"
            active={pathname === '/libraries'}
            collapsed={collapsed}
          />

          <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />

          {/* Classes section */}
          {!collapsed && (
            <>
              <div className="relative flex items-center justify-between px-3 pt-3 pb-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-[1px]" ref={addGroupRef}>
                <span>Classes</span>
                <button
                  className="w-[18px] h-[18px] rounded flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 hover:bg-black/[0.06] hover:text-foreground"
                  onClick={() => setAddGroupOpen(!addGroupOpen)}
                >
                  <Plus className="size-3.5" />
                </button>

                {/* Add Group Dropdown */}
                {addGroupOpen && (
                  <div className="absolute top-full right-0 mt-1 w-52 bg-card border border-border rounded-xl shadow-lg z-[1100] py-1">
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Groups
                    </div>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                      onClick={() => setAddGroupOpen(false)}
                    >
                      <Import className="size-4" />
                      <span>Import from...</span>
                    </button>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                      onClick={() => { setAddGroupOpen(false); onAddClassClick() }}
                    >
                      <Plus className="size-4" />
                      <span>Create in workspace</span>
                    </button>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                      onClick={() => setAddGroupOpen(false)}
                    >
                      <SearchIcon className="size-4" />
                      <span>Browse groups</span>
                    </button>
                  </div>
                )}
              </div>
              {classes.map((cls) => (
                <Link
                  key={cls.id}
                  href={`/classes/${cls.id}`}
                  className={cn(
                    'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap overflow-hidden text-ellipsis mb-0.5',
                    'hover:bg-black/[0.06] hover:text-foreground',
                    pathname === `/classes/${cls.id}` && 'bg-sidebar-active text-sidebar-active-foreground'
                  )}
                >
                  <span className="text-sm w-[18px] inline-flex items-center justify-center flex-shrink-0 text-center">
                    {cls.emoji}
                  </span>
                  <span className="overflow-hidden text-ellipsis">{cls.name}</span>
                </Link>
              ))}
              <Link
                href="/classes"
                className="block py-1.5 px-3 text-xs font-medium text-muted-foreground no-underline transition-colors duration-50 hover:text-foreground"
              >
                See all
              </Link>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-2 border-t border-sidebar-border">
          <NavItem
            href="/settings"
            icon={Settings}
            label="Settings"
            active={pathname.startsWith('/settings')}
            collapsed={collapsed}
          />

          {/* User Profile */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className={cn(
                'flex items-center gap-2.5 py-2 px-2.5 rounded-lg cursor-pointer transition-colors duration-50 w-full hover:bg-black/[0.06] border-none bg-transparent',
                collapsed && 'justify-center',
                userMenuOpen && 'bg-black/[0.06]'
              )}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                KJ
              </div>
              {!collapsed && (
                <span className="text-[13px] font-semibold text-foreground whitespace-nowrap overflow-hidden text-ellipsis text-left">
                  Kurt Jeske
                </span>
              )}
            </button>

            {/* User Menu Dropdown */}
            {userMenuOpen && (
              <div className={cn(
                'absolute bottom-full mb-2 bg-card border border-border rounded-xl shadow-lg z-[1100] py-1 w-52',
                collapsed ? 'left-0' : 'left-2'
              )}>
                <button
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User className="size-4 text-muted-foreground" />
                  <span>My profile</span>
                </button>
                <button
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Cookie className="size-4 text-muted-foreground" />
                  <span>Cookie settings</span>
                </button>
                <button
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-accent text-left"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <LogOut className="size-4 text-muted-foreground" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          className="fixed left-14 top-2.5 w-9 h-9 rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 z-[99] hover:bg-accent hover:text-muted-foreground max-md:hidden"
          onClick={onToggle}
        >
          <PanelLeftOpen className="size-[22px]" />
        </button>
      )}
    </TooltipProvider>
  )
}

interface NavItemProps {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  active?: boolean
  badge?: number
  action?: boolean
  collapsed?: boolean
  onClick?: () => void
}

function NavItem({ href, icon: Icon, label, active, badge, action, collapsed, onClick }: NavItemProps) {
  const baseClasses = cn(
    'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap mb-0.5 border-none bg-transparent w-full text-left',
    'hover:bg-black/[0.06] hover:text-foreground',
    active && 'bg-sidebar-active text-sidebar-active-foreground',
    collapsed && 'relative px-[11px]'
  )

  const content = (
    <>
      <span className="flex items-center justify-center w-[18px] h-[18px] flex-shrink-0">
        <Icon className="size-[18px]" />
      </span>
      {(!collapsed || active) && <span className={collapsed ? 'sr-only' : ''}>{label}</span>}
      {badge && !collapsed && (
        <span
          className={cn(
            'ml-auto text-[11px] font-semibold px-1.5 rounded-[10px] min-w-[18px] text-center flex items-center justify-center',
            active
              ? 'bg-sidebar-active-foreground text-sidebar-active'
              : 'bg-foreground text-sidebar-active-foreground'
          )}
        >
          {badge}
        </span>
      )}
      {badge && collapsed && (
        <span className="absolute top-0.5 right-0.5 px-1 min-w-[14px] h-[14px] text-[9px] font-semibold bg-foreground text-sidebar-active-foreground rounded-[10px] flex items-center justify-center">
          {badge}
        </span>
      )}
    </>
  )

  const wrappedContent = collapsed ? (
    <Tooltip>
      <TooltipTrigger asChild>
        {action ? (
          <button className={baseClasses} onClick={onClick}>
            {content}
          </button>
        ) : (
          <Link href={href} className={baseClasses} onClick={onClick}>
            {content}
          </Link>
        )}
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  ) : action ? (
    <button className={baseClasses} onClick={onClick}>
      {content}
    </button>
  ) : (
    <Link href={href} className={baseClasses} onClick={onClick}>
      {content}
    </Link>
  )

  return wrappedContent
}
