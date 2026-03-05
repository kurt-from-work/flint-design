/**
 * v3 Sidebar — Floating rounded container with header zone + sticky footer
 *
 * Layout:
 *   Header zone (Flint logo + panel toggle)
 *   └── Rounded container (bg-sidebar, rounded-xl)
 *       ├── Scrollable nav area (nav items + classes)
 *       └── Sticky footer (school + user dropdowns)
 *
 * Active state: bold text + accent left border (no orange text)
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
  IconLayoutSidebar,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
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
  teacherNavItems,
  adminNavItems,
  studentNavItems,
  parentNavItems,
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
import { FlintLogo } from '@/client/components/icons/flint-logo'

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
  collapsed?: boolean
  onToggleCollapse?: () => void
}

export function Sidebar({
  collapsed = false,
  onToggleCollapse,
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

  // School dropdown (custom, opens upward)
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState(false)
  const schoolDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (schoolDropdownRef.current && !schoolDropdownRef.current.contains(e.target as Node)) {
        setSchoolDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <TooltipProvider delayDuration={300}>
    <nav
      aria-label="Main navigation"
      className="group/sidebar flex flex-col flex-shrink-0 bg-background h-screen overflow-hidden transition-[width] duration-200 ease-in-out"
      style={{ width: collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded }}
    >
      {/* ── Header zone: Flint logo + panel toggle ── */}
      <div className={cn(
        'flex items-center flex-shrink-0 h-11',
        collapsed ? 'justify-center px-2' : 'justify-between px-4'
      )}>
        {/* Logo: flame icon (always) + "Flint" text (fades on collapse) */}
        <div className="flex items-center">
          {/* Flame icon — always visible, hover cross-fade when collapsed */}
          <div className="relative w-7 h-7 flex items-center justify-center flex-shrink-0">
            <FlintLogo
              size={18}
              className={cn(
                'text-primary transition-opacity duration-200',
                collapsed && 'group-hover/sidebar:opacity-0'
              )}
            />
            {collapsed && onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                aria-label="Expand sidebar"
                className="absolute inset-0 w-7 h-7 rounded-md flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground transition-all duration-200 opacity-0 group-hover/sidebar:opacity-100 hover:bg-secondary hover:text-foreground"
              >
                <IconLayoutSidebar className="size-[18px]" stroke={1.75} />
              </button>
            )}
          </div>
          {/* "Flint" wordmark — clips logo image to text-only, collapses on sidebar close */}
          <div
            className={cn(
              'overflow-hidden transition-all',
              collapsed
                ? 'w-0 opacity-0 duration-100 ease-in'
                : 'w-[52px] opacity-100 ml-px duration-200 delay-75 ease-out'
            )}
          >
            <div className="relative h-[18px] w-[52px] overflow-hidden">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/flint-logo-claude.png`}
                alt=""
                width={75}
                height={18}
                className="h-[18px] w-auto absolute -left-[18px] top-0 transition-opacity duration-100 dark:opacity-0"
                unoptimized
                aria-hidden
              />
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/flint-logo-claude-dark.png`}
                alt=""
                width={75}
                height={18}
                className="h-[18px] w-auto absolute -left-[18px] top-0 opacity-0 transition-opacity duration-100 dark:opacity-100"
                unoptimized
                aria-hidden
              />
            </div>
          </div>
          <span className="sr-only">Flint</span>
        </div>

        {/* Collapse toggle (expanded only) */}
        {!collapsed && onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="w-7 h-7 rounded-md flex items-center justify-center border-none bg-transparent cursor-pointer text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <IconLayoutSidebar className="size-[18px]" stroke={1.75} />
          </button>
        )}
      </div>

      {/* ── Rounded container ── */}
      <div className={cn(
        'flex-1 flex flex-col bg-sidebar rounded-xl overflow-hidden min-h-0 border border-sidebar-border',
        collapsed ? 'mx-1.5 mb-1.5' : 'ml-3 mb-3 mr-1.5'
      )}>
        {/* Scrollable nav area */}
        <div className="flex-1 p-2 overflow-y-auto min-h-0">
          {/* Home */}
          <SidebarNavItem
            href="/"
            icon={IconHome}
            label="Home"
            active={pathname === '/'}
            collapsed={collapsed}
          />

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
              {classes.map((cls) => {
                const classLink = (
                  <Link
                    key={cls.id}
                    href={`/classes/${cls.id}`}
                    aria-current={pathname === `/classes/${cls.id}` ? 'page' : undefined}
                    className={cn(
                      'group/nav flex items-center rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-[background-color,color] duration-100 whitespace-nowrap overflow-hidden text-ellipsis mb-0.5',
                      collapsed ? 'justify-center py-2 px-0' : 'gap-2.5 py-2 px-4',
                      pathname === `/classes/${cls.id}`
                        ? 'text-foreground font-semibold bg-sidebar-accent'
                        : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <span className="text-base min-w-[20px] inline-flex items-center justify-center flex-shrink-0 text-center leading-none transition-transform duration-150 ease-out group-hover/nav:scale-[1.03]">
                      {cls.emoji}
                    </span>
                    {!collapsed && <span className="overflow-hidden text-ellipsis">{cls.name}</span>}
                  </Link>
                )
                return collapsed ? (
                  <Tooltip key={cls.id}>
                    <TooltipTrigger asChild>{classLink}</TooltipTrigger>
                    <TooltipContent side="right" sideOffset={8}>{cls.name}</TooltipContent>
                  </Tooltip>
                ) : (
                  <span key={cls.id}>{classLink}</span>
                )
              })}
            </>
          )}
        </div>

        {/* ── Sticky footer: school + user ── */}
        <div className="flex-shrink-0 border-t border-sidebar-border shadow-[0_-2px_8px_-2px_rgba(0,0,0,0.06)]">
          {/* School row */}
          <div className="relative" ref={schoolDropdownRef}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setSchoolDropdownOpen(!schoolDropdownOpen)}
                  aria-expanded={schoolDropdownOpen}
                  aria-label="School menu"
                  className={cn(
                    'flex items-center w-full bg-transparent border-none cursor-pointer transition-colors hover:bg-sidebar-accent',
                    collapsed ? 'justify-center p-2' : 'gap-2.5 px-3 py-2.5'
                  )}
                >
                  {workspace.logo ? (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${workspace.logo}`}
                      alt={workspace.name}
                      width={24}
                      height={24}
                      className="w-6 h-6 rounded-[6px] flex-shrink-0"
                      unoptimized
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-[6px] flex-shrink-0 bg-blue-600" />
                  )}
                  {!collapsed && (
                    <span className="text-[13px] font-semibold text-foreground truncate text-left">
                      {workspace.name}
                    </span>
                  )}
                </button>
              </TooltipTrigger>
              {collapsed && !schoolDropdownOpen && (
                <TooltipContent side="right" sideOffset={8}>{workspace.name}</TooltipContent>
              )}
            </Tooltip>

            {/* School dropdown (opens upward) */}
            {schoolDropdownOpen && (
              <div className={cn(
                'absolute bottom-full bg-card border border-border rounded-xl shadow-overlay z-app-panel py-1 max-h-[400px] overflow-y-auto',
                collapsed ? 'left-full ml-2 bottom-0 w-56' : 'left-2 right-2 mb-1 w-auto'
              )}>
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
                <div className="h-px bg-border my-1" />
                <Link
                  href="/settings"
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground no-underline cursor-pointer hover:bg-secondary text-left"
                  onClick={() => setSchoolDropdownOpen(false)}
                >
                  <IconSettings className="size-4" stroke={1.75} />
                  <span>Settings &amp; members</span>
                </Link>
              </div>
            )}
          </div>

          {/* User row */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="User menu"
                title={collapsed ? user.name : undefined}
                className={cn(
                  'flex items-center w-full border-none bg-transparent cursor-pointer transition-colors hover:bg-sidebar-accent',
                  collapsed ? 'justify-center p-2' : 'gap-2.5 px-3 py-2.5'
                )}
              >
                {user.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-[6px] object-cover flex-shrink-0"
                    unoptimized
                  />
                ) : (
                  <div className="w-6 h-6 rounded-[6px] bg-primary text-white flex items-center justify-center text-[10px] font-semibold flex-shrink-0">
                    {user.initials}
                  </div>
                )}
                {!collapsed && (
                  <span className="text-[13px] font-medium text-foreground truncate text-left">
                    {user.name}
                  </span>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side={collapsed ? 'right' : 'top'}
              align={collapsed ? 'start' : 'start'}
              sideOffset={8}
              className="w-52 rounded-xl"
            >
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
        </div>
      </div>
    </nav>
    </TooltipProvider>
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
      ? 'text-foreground font-semibold bg-sidebar-accent'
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

  const element = action ? (
    <button className={baseClasses} onClick={onClick} aria-label={label}>
      {content}
    </button>
  ) : (
    <Link href={href} className={baseClasses} onClick={onClick} aria-current={active ? 'page' : undefined}>
      {content}
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{element}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={8}>{label}</TooltipContent>
      </Tooltip>
    )
  }

  return element
}
