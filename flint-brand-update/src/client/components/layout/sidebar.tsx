/**
 * @migration Sidebar
 * @replaces Mantine Navbar + Mantine NavLink + Mantine Menu + Mantine ScrollArea
 * @changes
 *   - Mantine Navbar → <nav> with Tailwind flex-col layout (no Navbar primitive)
 *   - Mantine NavLink → custom NavItem built with Link + cn() active styling
 *   - Mantine Menu → shadcn DropdownMenu for school dropdown & profile menu
 *   - Mantine ScrollArea → native overflow-y-auto (shadcn ScrollArea available if needed)
 *   - Mantine Switch → shadcn Switch for dark mode toggle
 *   - Mantine Avatar → shadcn-style avatar with AvatarImage / AvatarFallback pattern
 *   - Sidebar is always expanded (231px), no collapsed state
 * @tokens
 *   - bg-sidebar / border-sidebar-border → sidebar surface tokens in globals.css
 *   - text-foreground / text-muted-foreground → semantic text tokens
 *   - hover:bg-black/[0.06] dark:hover:bg-white/10 → Flint hover pattern
 */

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef, useCallback } from 'react'
import {
  IconHome,
  IconSearch,
  IconBell,
  IconMessage,
  IconBolt,
  IconChartBar,
  IconLibrary,
  IconGlobe,
  IconSettings,
  IconPlus,
  IconSelector,
  IconUser,
  IconCookie,
  IconLogout,
  IconHelpCircle,
  IconShield,
  IconBook,
  IconUsers,
  IconBrandLinkedin,
  IconExternalLink,
  IconSparkles,
  IconSwitchHorizontal,
  IconCheck,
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
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover'
import {
  mainNavItems,
  bottomNavItems,
  settingsNavItem,
  workspace,
  workspaces,
  terms,
  SIDEBAR_WIDTH,
} from '@/common/constants'
import { teacherGroups, studentGroups, adminGroups } from '@/common/mock-data'
import { useRole } from '@/client/components/role-context'

/* ── Icon lookup ── */
const iconMap: Record<string, TablerIcon> = {
  Home: IconHome,
  Search: IconSearch,
  Bell: IconBell,
  MessageSquare: IconMessage,
  Zap: IconBolt,
  BarChart3: IconChartBar,
  Library: IconLibrary,
  Globe: IconGlobe,
  Settings: IconSettings,
  Sparkles: IconSparkles,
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
  const { user, role, setRole } = useRole()
  const groups = role === 'admin' ? adminGroups : role === 'student' ? studentGroups : teacherGroups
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
      className="flex flex-col flex-shrink-0 bg-sidebar border-r border-sidebar-border h-screen overflow-hidden transition-[width] duration-200 ease-in-out"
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
            {/* Workspace color dot */}
            <div
              className="w-6 h-6 rounded-md flex-shrink-0"
              style={{ backgroundColor: workspace.color }}
            />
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
          <div className="absolute top-full left-2 right-2 mt-1 bg-card border border-border rounded-xl shadow-lg z-[1100] py-1 max-h-[400px] overflow-y-auto">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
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
            <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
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
            <button
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
              onClick={() => setSchoolDropdownOpen(false)}
            >
              <IconSearch className="size-4" stroke={1.75} />
              <span>Browse schools</span>
            </button>
          </div>
        )}
      </div>

      {/* ── Main navigation (scrollable) ── */}
      <div className="flex-1 p-2 overflow-y-auto">
        {/* Home — always first */}
        <SidebarNavItem
          href="/"
          icon={IconHome}
          label="Home"
          active={pathname === '/'}
          collapsed={collapsed}
        />

        {/* User profile — directly below Home */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="User menu"
              className={cn(
                'flex items-center rounded-lg cursor-pointer transition-all duration-50 w-full border-none bg-transparent',
                collapsed ? 'justify-center py-2 px-0' : 'gap-2.5 py-2 px-4',
                'text-[13px] font-medium text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground mb-0.5'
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
                <div className="w-[18px] h-[18px] rounded-full bg-gradient-to-br from-[#3730A3] to-[#6366F1] text-white flex items-center justify-center text-[8px] font-semibold flex-shrink-0 ring-1 ring-sidebar-border">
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
            <DropdownMenuItem>
              <IconUser className="size-4" stroke={1.75} />
              My profile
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

        {/* Action items: Notifications, Search */}
        {mainNavItems.slice(0, 2).map((item) => (
          <SidebarNavItem
            key={item.href}
            href={item.href}
            icon={iconMap[item.icon] || IconHome}
            label={item.label}
            active={false}
            action
            onClick={() => handleNavClick(item.href)}
            badge={item.icon === 'Bell' ? notificationCount : undefined}
            collapsed={collapsed}
          />
        ))}

        {/* Content nav: My chats, My activities, Analytics */}
        {mainNavItems.slice(3).map((item) => (
          <SidebarNavItem
            key={item.href}
            href={item.href}
            icon={iconMap[item.icon] || IconHome}
            label={item.label}
            active={pathname === item.href || pathname.startsWith(item.href + '/')}
            collapsed={collapsed}
          />
        ))}

        {/* Settings & members */}
        <SidebarNavItem
          href={settingsNavItem.href}
          icon={IconSettings}
          label={settingsNavItem.label}
          active={pathname.startsWith('/settings')}
          collapsed={collapsed}
        />

        {/* More Flint — help / community links */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              aria-label="More Flint"
              title={collapsed ? 'More Flint' : undefined}
              className={cn(
                'flex items-center rounded-lg text-[13px] font-medium text-muted-foreground cursor-pointer transition-all duration-50 whitespace-nowrap mb-0.5 border-none bg-transparent',
                collapsed ? 'justify-center py-2 px-0 w-full' : 'gap-2.5 py-2 px-4 w-full text-left',
                'hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <span className="flex items-center justify-center w-[18px] h-[18px] flex-shrink-0 text-sidebar-foreground/70">
                <IconHelpCircle className="size-[18px]" stroke={1.75} />
              </span>
              {!collapsed && <span>More Flint</span>}
            </button>
          </PopoverTrigger>
          <PopoverContent side="right" align="start" sideOffset={8} className="w-52 rounded-xl p-1">
            <a href="https://help.flintk12.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconHelpCircle className="size-4 flex-shrink-0" stroke={1.75} />
              Help
            </a>
            <a href="https://flintk12.com/feedback" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconMessage className="size-4 flex-shrink-0" stroke={1.75} />
              Feedback
            </a>
            <a href="https://flintk12.com/privacy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconShield className="size-4 flex-shrink-0" stroke={1.75} />
              Privacy policy
            </a>
            <div className="h-px bg-border my-1 mx-2" />
            <a href="https://flintk12.com/getting-started" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconBook className="size-4 flex-shrink-0" stroke={1.75} />
              Getting started guide
            </a>
            <a href="https://community.flintk12.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconUsers className="size-4 flex-shrink-0" stroke={1.75} />
              Flint community
            </a>
            <a href="https://linkedin.com/company/flintk12" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground rounded-lg cursor-pointer hover:bg-secondary no-underline">
              <IconBrandLinkedin className="size-4 flex-shrink-0" stroke={1.75} />
              Follow on LinkedIn
              <IconExternalLink className="size-3 ml-auto text-muted-foreground" stroke={1.75} />
            </a>
          </PopoverContent>
        </Popover>

        {/* Libraries */}
        <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-4')} />
        {bottomNavItems.map((item) => (
          <SidebarNavItem
            key={item.href}
            href={item.href}
            icon={iconMap[item.icon] || IconLibrary}
            label={item.label}
            active={pathname === item.href || pathname.startsWith(item.href + '/')}
            collapsed={collapsed}
          />
        ))}

        <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-4')} />

        {/* Groups section */}
        {!collapsed && (
          <div className="flex items-center justify-between pl-4 pr-1 mt-2 h-9">
            <h6 className="text-[11px] font-bold text-muted-foreground uppercase tracking-[1px] select-none">
              Groups
            </h6>
            <button
              className="h-[30px] px-2 rounded-md flex items-center gap-1 border-none bg-transparent text-muted-foreground text-xs font-medium cursor-pointer transition-all duration-50 hover:bg-secondary hover:text-foreground dark:hover:bg-white/10"
              aria-label="Add group"
            >
              <IconPlus className="size-4" stroke={1.75} />
              <span>Add</span>
            </button>
          </div>
        )}
        {groups.map((group) => (
          <Link
            key={group.id}
            href={`/groups/${group.id}`}
            aria-current={pathname === `/groups/${group.id}` ? 'page' : undefined}
            title={collapsed ? group.name : undefined}
            className={cn(
              'flex items-center rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap overflow-hidden text-ellipsis mb-0.5',
              collapsed ? 'justify-center py-2 px-0' : 'gap-2.5 py-2 px-4',
              pathname === `/groups/${group.id}`
                ? 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold'
                : 'hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
            )}
          >
            <span className="text-base min-w-[20px] inline-flex items-center justify-center flex-shrink-0 text-center leading-none">
              {group.emoji}
            </span>
            {!collapsed && <span className="overflow-hidden text-ellipsis">{group.name}</span>}
          </Link>
        ))}
      </div>

      {/* ── Bottom scroll-shadow divider ── */}
      <div className="px-2 py-1.5 border-t border-sidebar-border shadow-[0_-4px_8px_rgba(0,0,0,0.03)] dark:shadow-[0_-4px_8px_rgba(0,0,0,0.15)]" />
    </nav>
  )
}

/* ── SidebarNavItem sub-component ── */

/**
 * @migration SidebarNavItem
 * @replaces Mantine NavLink
 * @changes
 *   - Mantine NavLink → Link/button + cn() for active state
 *   - active prop → pathname comparison in parent
 *   - leftSection → Icon child in flex container
 *   - No collapsed state — sidebar is always expanded
 */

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
    'flex items-center rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap mb-0.5 border-none bg-transparent',
    collapsed ? 'justify-center py-2 px-0 w-full' : 'gap-2.5 py-2 px-4 w-full text-left',
    active
      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold'
      : 'hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
  )

  const content = (
    <>
      <span className={cn('flex items-center justify-center w-[18px] h-[18px] flex-shrink-0', active ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground/70')}>
        <Icon className="size-[18px]" stroke={1.75} />
      </span>
      {!collapsed && <span>{label}</span>}
      {!collapsed && badge !== undefined && badge > 0 && (
        <span
          className={cn(
            'ml-auto text-[11px] font-semibold px-1.5 rounded-[10px] min-w-[18px] text-center flex items-center justify-center',
            active
              ? 'bg-sidebar-accent-foreground/20 text-sidebar-accent-foreground'
              : 'bg-foreground text-background'
          )}
        >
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
