/**
 * v2 Sidebar — Role-aware navigation matching v1 IA
 *
 * Active state: bold text + accent left border (no orange text)
 * Teacher/Admin: Home, My chats, My activities, Analytics + Settings & members + Libraries
 * Student: Home, My Work
 * Text size: text-[13px] (matches v1)
 */

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import {
  IconHome,
  IconSearch,
  IconBell,
  IconBolt,
  IconPlus,
  IconSelector,
  IconUser,
  IconUsers,
  IconLogout,
  IconSwitchHorizontal,
  IconShield,
  IconCheck,
  IconSettings,
  IconMessageCircle,
  IconChartBar,
  IconBooks,
  IconWorld,
  IconBook,
  IconClipboardList,
  IconCalendar,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  actionNavItems,
  teacherNavItems,
  adminNavItems,
  studentNavItems,
  parentNavItems,
  settingsNavItem,
  libraryNavItem,
  workspace,
  workspaces,
  mockClasses,
  studentClassIds,
  eliClassIds,
  parentChildren,
  terms,
  SIDEBAR_WIDTH,
} from '@/common/constants'
import { useRole } from '@/client/components/role-context'

/* ── Icon lookup ── */
const iconMap: Record<string, TablerIcon> = {
  Home: IconHome,
  Search: IconSearch,
  Bell: IconBell,
  Zap: IconBolt,
  MessageSquare: IconMessageCircle,
  ChartBar: IconChartBar,
  Settings: IconSettings,
  Library: IconBooks,
  Globe: IconWorld,
  BookOpen: IconBook,
  Book: IconBook,
  ClipboardList: IconClipboardList,
  Users: IconUsers,
  User: IconUser,
  Calendar: IconCalendar,
}

interface SidebarProps {
  onSearchClick: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
  collapsed?: boolean
}

export function Sidebar({
  onSearchClick,
  onNotificationsClick,
  notificationCount = 3,
  collapsed = false,
}: SidebarProps) {
  const pathname = usePathname()
  const { user, role, setRole, isStudent, isAdmin, isParent } = useRole()

  // Role-specific nav items
  const navItems = role === 'parent' ? parentNavItems
    : role === 'student' ? studentNavItems
    : role === 'admin' ? adminNavItems
    : teacherNavItems

  // Role-specific class list
  const classes = isParent ? [] // parents see children, not classes
    : isStudent ? mockClasses.filter((c) => studentClassIds.includes(c.id))
    : isAdmin ? mockClasses // admin sees ALL classes
    : mockClasses.filter((c) => c.teacher === 'Max Medina')

  const showClasses = !isParent
  const showSettings = role === 'teacher' // admin has settings inline in nav
  const showLibraries = role === 'teacher' // admin/student have library inline in nav
  const showActions = !isParent // parent has minimal nav
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState(false)
  const schoolDropdownRef = useRef<HTMLDivElement>(null)

  // Close school dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (schoolDropdownRef.current && !schoolDropdownRef.current.contains(e.target as Node)) {
        setSchoolDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  /** Handle nav item clicks — some are actions, not navigation. */
  const handleNavClick = (href: string) => {
    if (href === '/search') onSearchClick()
    if (href === '/notifications') onNotificationsClick?.()
  }

  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-col flex-shrink-0 bg-sidebar h-screen overflow-hidden transition-[width] duration-200 ease-in-out border-r border-black/[0.03] dark:border-white/[0.03]"
      style={{ width: collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded }}
    >
      {/* ── School header ── */}
      <div className="relative flex-shrink-0" ref={schoolDropdownRef}>
        <div className={cn('flex items-center h-11', collapsed ? 'justify-center px-2' : 'px-4')}>
          <button
            onClick={() => !collapsed && setSchoolDropdownOpen(!schoolDropdownOpen)}
            aria-expanded={schoolDropdownOpen}
            aria-label="Switch school"
            className={cn(
              'flex items-center gap-2.5 text-sm font-semibold text-foreground bg-transparent border-none whitespace-nowrap p-0',
              collapsed ? 'justify-center' : 'cursor-pointer'
            )}
          >
            {workspace.logo ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${workspace.logo}`}
                alt={workspace.name}
                width={24}
                height={24}
                className="w-6 h-6 rounded-md flex-shrink-0"
                unoptimized
              />
            ) : (
              <div
                className="w-6 h-6 rounded-md flex-shrink-0"
                style={{ backgroundColor: workspace.color }}
              />
            )}
            {!collapsed && (
              <>
                <span className="text-sm font-semibold text-foreground truncate">
                  {workspace.name}
                </span>
                <IconSelector className="size-3.5 text-muted-foreground -ml-1" stroke={1.75} />
              </>
            )}
          </button>
        </div>

        {/* School dropdown */}
        {schoolDropdownOpen && (
          <div className="absolute top-full left-2 right-2 mt-1 bg-card border border-border rounded-xl shadow-overlay z-app-panel py-1 max-h-[400px] overflow-y-auto">
            <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Switch terms
            </div>
            {terms.map((term) => (
              <button
                key={term.id}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                onClick={() => setSchoolDropdownOpen(false)}
              >
                {term.label}
                {term.status === 'active' && <span className="text-muted-foreground ml-auto">&#10003;</span>}
              </button>
            ))}
            <div className="h-px bg-border my-1" />
            <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Switch workspace
            </div>
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                onClick={() => setSchoolDropdownOpen(false)}
              >
                <div
                  className="w-5 h-5 rounded flex-shrink-0"
                  style={{ backgroundColor: ws.color }}
                />
                <span>{ws.name}</span>
                {ws.id === workspace.id && (
                  <span className="text-muted-foreground ml-auto">&#10003;</span>
                )}
              </button>
            ))}
            <div className="h-px bg-border my-1" />
            <button
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
              onClick={() => setSchoolDropdownOpen(false)}
            >
              <IconPlus className="size-4" stroke={1.75} />
              <span>Create school</span>
            </button>
          </div>
        )}
      </div>

      {/* ── Main navigation (scrollable) ── */}
      <div className="flex-1 p-2 overflow-y-auto">
        {/* Home */}
        <SidebarNavItem
          href="/"
          icon={IconHome}
          label="Home"
          active={pathname === '/'}
          collapsed={collapsed}
        />

        {/* User profile dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="User menu"
              className={cn(
                'flex items-center rounded-lg cursor-pointer transition-all duration-50 w-full border-none bg-transparent',
                collapsed ? 'justify-center py-2 px-0' : 'gap-2.5 py-2 px-4',
                'text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground mb-0.5'
              )}
            >
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={18}
                  height={18}
                  className="rounded-full object-cover flex-shrink-0"
                  unoptimized
                />
              ) : (
                <div className="w-[18px] h-[18px] rounded-full bg-primary text-white flex items-center justify-center text-[8px] font-semibold flex-shrink-0">
                  {user.initials}
                </div>
              )}
              {!collapsed && (
                <span className="whitespace-nowrap overflow-hidden text-ellipsis text-left">
                  {user.name}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start" sideOffset={8} className="w-52 rounded-xl">
            <DropdownMenuItem asChild>
              <Link href="/profile" className="no-underline">
                <IconUser className="size-4" stroke={1.75} />
                My profile
              </Link>
            </DropdownMenuItem>
            {role === 'admin' && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <IconSwitchHorizontal className="size-4" stroke={1.75} />
                    View as
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent sideOffset={8} className="rounded-xl">
                    <DropdownMenuItem onClick={() => setRole('admin')}>
                      <IconShield className="size-4" stroke={1.75} />
                      Admin
                      {role === 'admin' && <IconCheck className="size-3.5 ml-auto text-muted-foreground" stroke={2} />}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setRole('teacher')}>
                      <IconUser className="size-4" stroke={1.75} />
                      Teacher
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconLogout className="size-4" stroke={1.75} />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Action items: Notifications, Search (not shown for parent) */}
        {showActions && actionNavItems.map((item) => (
          <SidebarNavItem
            key={item.href}
            href={item.href}
            icon={iconMap[item.icon] || IconBell}
            label={item.label}
            active={false}
            action
            onClick={() => handleNavClick(item.href)}
            badge={item.icon === 'Bell' ? notificationCount : undefined}
            collapsed={collapsed}
          />
        ))}

        {/* Content nav: Role-aware page links (skip Home, already rendered above) */}
        {navItems.filter((item) => item.href !== '/').map((item) => (
          <SidebarNavItem
            key={item.href}
            href={item.href}
            icon={iconMap[item.icon] || IconBolt}
            label={item.label}
            active={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'))}
            collapsed={collapsed}
          />
        ))}

        {/* Settings & members (teacher only — admin has it inline) */}
        {showSettings && (
          <SidebarNavItem
            href={settingsNavItem.href}
            icon={iconMap[settingsNavItem.icon] || IconSettings}
            label={settingsNavItem.label}
            active={pathname.startsWith('/settings')}
            collapsed={collapsed}
          />
        )}

        {/* Libraries (teacher only — admin/student have it inline) */}
        {showLibraries && (
          <SidebarNavItem
            href={libraryNavItem.href}
            icon={iconMap[libraryNavItem.icon] || IconBooks}
            label={libraryNavItem.label}
            active={pathname === libraryNavItem.href || pathname.startsWith(libraryNavItem.href + '/')}
            collapsed={collapsed}
          />
        )}

        {/* Classes section (not shown for parent) */}
        {showClasses && (
          <>
            {!collapsed && (
              <div className="flex items-center justify-between pl-4 pr-1 mt-2 h-9">
                <h6 className="text-[11px] font-bold text-muted-foreground uppercase tracking-[1px] select-none">
                  Classes
                </h6>
                {role === 'teacher' && (
                  <button
                    className="h-[30px] px-2 rounded-md flex items-center gap-1 border-none bg-transparent text-muted-foreground text-xs font-medium cursor-pointer transition-all duration-50 hover:bg-secondary hover:text-foreground"
                    aria-label="Add class"
                  >
                    <IconPlus className="size-4" stroke={1.75} />
                    <span>Add</span>
                  </button>
                )}
              </div>
            )}
            {classes.map((cls) => (
              <Link
                key={cls.id}
                href={`/classes/${cls.id}`}
                aria-current={pathname === `/classes/${cls.id}` ? 'page' : undefined}
                title={collapsed ? cls.name : undefined}
                className={cn(
                  'group/nav flex items-center rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-[background-color,color] duration-100 whitespace-nowrap overflow-hidden text-ellipsis mb-0.5',
                  collapsed ? 'justify-center py-2 px-0' : 'gap-2.5 py-2 px-4',
                  pathname === `/classes/${cls.id}`
                    ? 'text-foreground font-semibold bg-sidebar-accent border-l-[3px] border-sidebar-active'
                    : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                <span className="text-base min-w-[20px] inline-flex items-center justify-center flex-shrink-0 text-center leading-none transition-transform duration-150 ease-out group-hover/nav:scale-[1.03]">
                  {cls.emoji}
                </span>
                {!collapsed && <span className="overflow-hidden text-ellipsis">{cls.name}</span>}
              </Link>
            ))}
          </>
        )}
      </div>
    </nav>
  )
}

/* ── SidebarNavItem sub-component ── */

interface SidebarNavItemProps {
  href: string
  icon: TablerIcon
  label: string
  active?: boolean
  badge?: number
  action?: boolean
  onClick?: () => void
  collapsed?: boolean
}

function SidebarNavItem({
  href,
  icon: Icon,
  label,
  active,
  badge,
  action,
  onClick,
  collapsed,
}: SidebarNavItemProps) {
  const baseClasses = cn(
    'group/nav flex items-center rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-[background-color,color] duration-100 whitespace-nowrap mb-0.5 border-none bg-transparent',
    collapsed ? 'justify-center py-2 px-0 w-full' : 'gap-2.5 py-2 px-4 w-full text-left',
    active
      ? 'text-foreground font-semibold border-l-[3px] border-sidebar-active bg-sidebar-accent'
      : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
  )

  const content = (
    <>
      <span className={cn('flex items-center justify-center w-[18px] h-[18px] flex-shrink-0 transition-transform duration-150 ease-out group-hover/nav:scale-[1.03]', active ? 'text-foreground' : 'text-sidebar-foreground/70')}>
        <Icon className="size-[18px]" stroke={1.75} />
      </span>
      {!collapsed && <span>{label}</span>}
      {!collapsed && badge !== undefined && badge > 0 && (
        <span className="ml-auto text-xs font-semibold px-1.5 rounded-[10px] min-w-[18px] text-center flex items-center justify-center bg-primary text-primary-foreground">
          {badge}
        </span>
      )}
    </>
  )

  if (action) {
    return (
      <button className={baseClasses} onClick={onClick} aria-label={label} title={collapsed ? label : undefined}>
        {content}
      </button>
    )
  }

  return (
    <Link href={href} className={baseClasses} onClick={onClick} aria-current={active ? 'page' : undefined} title={collapsed ? label : undefined}>
      {content}
    </Link>
  )
}
