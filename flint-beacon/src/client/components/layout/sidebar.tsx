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
  Table2,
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
  Search as SearchIcon,
  ShieldCheck,
  GraduationCap,
  CalendarDays,
  Megaphone,
  Sun,
  HelpCircle,
  MessageSquare,
  Shield,
  BookOpen,
  Users,
  Linkedin,
  ExternalLink,
} from 'lucide-react'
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
import { Switch } from '@/components/ui/switch'
import { useTheme } from 'next-themes'
import { useRole } from '../role-context'
import { ChiltonCrest } from '../chilton-crest'
import { mockClasses, workspace, terms, studentClassIds } from '@/common/constants'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  onSearchClick: () => void
  onAddClassClick: () => void
  onNotificationsClick?: () => void
  notificationCount?: number
}

/* ── Icon map for nav items ── */
const iconMap = {
  Home,
  LayoutGrid,
  MessageCircle,
  Table2,
  BarChart3,
  CalendarDays,
  Megaphone,
}

/* ── Teacher/Admin content nav ── */
const contentNavItems = [
  { href: '/activities', icon: 'LayoutGrid' as const, label: 'Activities' },
  { href: '/brainstorms', icon: 'MessageCircle' as const, label: 'Brainstorms' },
  { href: '/gradebook', icon: 'Table2' as const, label: 'Gradebook' },
  { href: '/analytics', icon: 'BarChart3' as const, label: 'Analytics' },
  { href: '/calendar', icon: 'CalendarDays' as const, label: 'Calendar' },
  { href: '/bulletin-board', icon: 'Megaphone' as const, label: 'Bulletin Board' },
]

/* ── Student content nav ── */
const studentContentNavItems = [
  { href: '/activities', icon: 'LayoutGrid' as const, label: 'My Work' },
  { href: '/brainstorms', icon: 'MessageCircle' as const, label: 'Brainstorms' },
  { href: '/calendar', icon: 'CalendarDays' as const, label: 'Calendar' },
  { href: '/bulletin-board', icon: 'Megaphone' as const, label: 'Bulletin Board' },
]

export function Sidebar({
  collapsed,
  onToggle,
  onSearchClick,
  onAddClassClick,
  onNotificationsClick,
  notificationCount = 3,
}: SidebarProps) {
  const pathname = usePathname()
  const { role, toggleRole, user, isStudent } = useRole()
  const [schoolDropdownOpen, setSchoolDropdownOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [addGroupOpen, setAddGroupOpen] = useState(false)
  const schoolDropdownRef = useRef<HTMLDivElement>(null)
  const addGroupRef = useRef<HTMLDivElement>(null)

  const navItems = isStudent ? studentContentNavItems : contentNavItems
  const sidebarClasses = isStudent
    ? mockClasses.filter((cls) => studentClassIds.includes(cls.id))
    : mockClasses.slice(0, 4)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (schoolDropdownRef.current && !schoolDropdownRef.current.contains(e.target as Node)) {
        setSchoolDropdownOpen(false)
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
        aria-label="Main navigation"
        className={cn(
          'flex flex-col flex-shrink-0 bg-sidebar border-r border-sidebar-border transition-all duration-200 ease-in-out h-screen',
          collapsed ? 'w-14' : 'w-[231px]',
          'max-md:fixed max-md:left-0 max-md:top-0 max-md:z-[1000]',
          collapsed ? 'max-md:-translate-x-full' : 'max-md:translate-x-0'
        )}
      >
        {/* ── School header ── */}
        <div className="relative flex-shrink-0" ref={schoolDropdownRef}>
          <div className="flex items-center justify-between px-4 h-14">
            <button
              onClick={() => !collapsed && setSchoolDropdownOpen(!schoolDropdownOpen)}
              aria-expanded={schoolDropdownOpen}
              aria-label="Switch school"
              className={cn(
                'flex items-center gap-2.5 text-sm font-semibold text-foreground bg-transparent border-none cursor-pointer whitespace-nowrap p-0',
                collapsed && 'pl-1'
              )}
            >
              <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                <ChiltonCrest size="sm" />
              </div>
              {!collapsed && (
                <>
                  <span className="text-sm font-semibold text-foreground truncate">{workspace.name}</span>
                  <ChevronsUpDown className="size-3.5 text-muted-foreground -ml-1" />
                </>
              )}
            </button>
            {!collapsed && (
              <button
                className="w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 hover:bg-sidebar-hover hover:text-sidebar-foreground flex-shrink-0 -mt-0.5"
                onClick={onToggle}
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="size-[22px]" />
              </button>
            )}
          </div>

          {/* School dropdown */}
          {schoolDropdownOpen && !collapsed && (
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
                  {term.active && <span className="text-muted-foreground ml-auto">✓</span>}
                </button>
              ))}
              <div className="h-px bg-border my-1" />
              <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                School
              </div>
              <button
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                onClick={() => setSchoolDropdownOpen(false)}
              >
                <ChiltonCrest size="sm" />
                <span>{workspace.name}</span>
                <span className="text-muted-foreground ml-auto">✓</span>
              </button>
              {!isStudent && (
                <>
                  <button
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                    onClick={() => setSchoolDropdownOpen(false)}
                  >
                    <Plus className="size-4" />
                    <span>Create school</span>
                  </button>
                  <button
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                    onClick={() => setSchoolDropdownOpen(false)}
                  >
                    <SearchIcon className="size-4" />
                    <span>Browse schools</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* ── Main navigation ── */}
        <div className={cn('flex-1 p-2 overflow-y-auto', collapsed && 'overflow-visible')}>
          <NavItem href="/" icon={Home} label="Home" active={pathname === '/'} collapsed={collapsed} />
          <NavItem href="#search" icon={Search} label="Search" action collapsed={collapsed} onClick={onSearchClick} />
          <NavItem href="#notifications" icon={Bell} label="Notifications" badge={notificationCount} action collapsed={collapsed} onClick={onNotificationsClick} />

          <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />

          {navItems.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              icon={iconMap[item.icon]}
              label={item.label}
              active={pathname === item.href || pathname.startsWith(item.href + '/')}
              collapsed={collapsed}
            />
          ))}

          {/* Libraries — teacher/admin only */}
          {!isStudent && (
            <>
              <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />
              <NavItem href="/libraries" icon={Library} label="Libraries" active={pathname.startsWith('/libraries')} collapsed={collapsed} />
            </>
          )}

          <div className={cn('h-px bg-sidebar-border my-2', collapsed ? 'mx-2' : 'mx-3')} />

          {/* ── Classes section ── */}
          {!collapsed && (
            <>
              <div className="relative flex items-center justify-between px-3 pt-3 pb-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-[1px]" ref={addGroupRef}>
                <span>{isStudent ? 'My Classes' : 'Classes'}</span>
                {/* Add class button — teacher/admin only */}
                {!isStudent && (
                  <button
                    className="w-[18px] h-[18px] rounded flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 hover:bg-sidebar-hover hover:text-sidebar-foreground"
                    onClick={() => setAddGroupOpen(!addGroupOpen)}
                    aria-label="Add class"
                    aria-expanded={addGroupOpen}
                  >
                    <Plus className="size-3.5" />
                  </button>
                )}

                {!isStudent && addGroupOpen && (
                  <div className="absolute top-full right-0 mt-1 w-52 bg-card border border-border rounded-xl shadow-lg z-[1100] py-1">
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Classes
                    </div>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                      onClick={() => setAddGroupOpen(false)}
                    >
                      <Import className="size-4" />
                      <span>Import from...</span>
                    </button>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                      onClick={() => { setAddGroupOpen(false); onAddClassClick() }}
                    >
                      <Plus className="size-4" />
                      <span>Create in school</span>
                    </button>
                    <button
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                      onClick={() => setAddGroupOpen(false)}
                    >
                      <SearchIcon className="size-4" />
                      <span>Browse classes</span>
                    </button>
                  </div>
                )}
              </div>
              {sidebarClasses.map((cls) => (
                <Link
                  key={cls.id}
                  href={`/classes/${cls.id}`}
                  aria-current={pathname === `/classes/${cls.id}` ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap overflow-hidden text-ellipsis mb-0.5',
                    'hover:bg-sidebar-hover hover:text-sidebar-foreground',
                    pathname === `/classes/${cls.id}` && 'bg-sidebar-accent text-foreground font-semibold border-l-[3px] border-sidebar-active'
                  )}
                >
                  <span className="text-sm w-[18px] inline-flex items-center justify-center flex-shrink-0 text-center">
                    {cls.emoji}
                  </span>
                  <span className="overflow-hidden text-ellipsis">{cls.name}</span>
                </Link>
              ))}
              {!isStudent && (
                <Link
                  href="/classes"
                  className="block py-1.5 px-3 text-xs font-medium text-muted-foreground no-underline transition-colors duration-50 hover:text-foreground"
                >
                  See all
                </Link>
              )}
            </>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="p-2 border-t border-sidebar-border space-y-0.5">
          {/* Settings — teacher/admin only */}
          {!isStudent && (
            <NavItem href="/settings" icon={Settings} label="Settings" active={pathname.startsWith('/settings')} collapsed={collapsed} />
          )}

          {/* Role toggle (prototype only) */}
          {!collapsed ? (
            <button
              onClick={toggleRole}
              className={cn(
                'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium w-full border-none cursor-pointer transition-all duration-50 whitespace-nowrap text-left',
                role === 'admin'
                  ? 'bg-ui-blue/10 text-ui-blue hover:bg-ui-blue/15'
                  : role === 'student'
                  ? 'bg-ui-violet-100 text-ui-violet hover:bg-ui-violet-100'
                  : 'bg-ui-green/10 text-ui-green hover:bg-ui-green/15'
              )}
              aria-label={`Current role: ${role}. Click to switch.`}
            >
              {role === 'admin' ? (
                <ShieldCheck className="size-[18px]" />
              ) : role === 'student' ? (
                <User className="size-[18px]" />
              ) : (
                <GraduationCap className="size-[18px]" />
              )}
              <span className="capitalize">{role}</span>
              <span className="ml-auto text-[11px] opacity-70 uppercase tracking-wider">Switch</span>
            </button>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={toggleRole}
                  className={cn(
                    'flex items-center justify-center py-2 px-[11px] rounded-lg w-full border-none cursor-pointer transition-all duration-50',
                    role === 'admin'
                      ? 'bg-ui-blue/10 text-ui-blue hover:bg-ui-blue/15'
                      : role === 'student'
                      ? 'bg-ui-violet-100 text-ui-violet hover:bg-ui-violet-100'
                      : 'bg-ui-green/10 text-ui-green hover:bg-ui-green/15'
                  )}
                  aria-label={`Current role: ${role}. Click to switch.`}
                >
                  {role === 'admin' ? (
                    <ShieldCheck className="size-[18px]" />
                  ) : role === 'student' ? (
                    <User className="size-[18px]" />
                  ) : (
                    <GraduationCap className="size-[18px]" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={8}>
                {role === 'admin' ? 'Admin' : role === 'student' ? 'Student' : 'Teacher'} — click to switch
              </TooltipContent>
            </Tooltip>
          )}

          {/* User profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="User menu"
                className={cn(
                  'flex items-center gap-2.5 py-2 px-2.5 rounded-lg cursor-pointer transition-colors duration-50 w-full hover:bg-sidebar-hover border-none bg-transparent data-[state=open]:bg-sidebar-accent',
                  collapsed && 'justify-center'
                )}
              >
                {user.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                ) : (
                  <div className={cn(
                    'w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-semibold flex-shrink-0',
                    isStudent
                      ? 'bg-gradient-to-br from-ui-violet to-ui-violet-hover'
                      : 'bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B]'
                  )}>
                    {user.initials}
                  </div>
                )}
                {!collapsed && (
                  <span className="text-[13px] font-semibold text-foreground whitespace-nowrap overflow-hidden text-ellipsis text-left">
                    {user.name}
                  </span>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" sideOffset={8} className="w-52 rounded-xl">
              <DropdownMenuItem asChild>
                <Link href={isStudent ? '/profile' : '#'} className="no-underline">
                  <User className="size-4" />
                  My profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Sun className="size-4" />
                  Appearance
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="rounded-xl">
                  <div className="flex items-center justify-between gap-4 px-2 py-1.5">
                    <span className="text-sm">Dark mode</span>
                    <Switch
                      checked={theme === 'dark'}
                      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    />
                  </div>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <HelpCircle className="size-4" />
                  Learn about Flint
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-48 rounded-xl">
                  <DropdownMenuItem>
                    <HelpCircle className="size-4" />
                    Help
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <MessageSquare className="size-4" />
                    Feedback
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Shield className="size-4" />
                    Privacy policy
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <BookOpen className="size-4" />
                    Getting started guide
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Users className="size-4" />
                    Flint community
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Linkedin className="size-4" />
                    Follow on LinkedIn
                    <ExternalLink className="size-3 ml-auto text-muted-foreground" />
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem>
                <Cookie className="size-4" />
                Cookie settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          className="fixed left-14 top-2.5 w-9 h-9 rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all duration-50 z-[99] hover:bg-secondary hover:text-muted-foreground max-md:hidden"
          onClick={onToggle}
          aria-label="Expand sidebar"
        >
          <PanelLeftOpen className="size-[22px]" />
        </button>
      )}
    </TooltipProvider>
  )
}

/* ── NavItem sub-component ── */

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
    'hover:bg-sidebar-hover hover:text-sidebar-foreground',
    active && 'bg-sidebar-accent text-foreground font-semibold border-l-[3px] border-sidebar-active',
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
              ? 'bg-foreground/10 text-foreground'
              : 'bg-foreground text-background'
          )}
        >
          {badge}
        </span>
      )}
      {badge && collapsed && (
        <span className="absolute top-0.5 right-0.5 px-1 min-w-[14px] h-[14px] text-[9px] font-semibold bg-primary text-primary-foreground rounded-[10px] flex items-center justify-center">
          {badge}
        </span>
      )}
    </>
  )

  const wrappedContent = collapsed ? (
    <Tooltip>
      <TooltipTrigger asChild>
        {action ? (
          <button className={baseClasses} onClick={onClick} aria-label={label}>
            {content}
          </button>
        ) : (
          <Link href={href} className={baseClasses} onClick={onClick} aria-current={active ? 'page' : undefined} aria-label={label}>
            {content}
          </Link>
        )}
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  ) : action ? (
    <button className={baseClasses} onClick={onClick} aria-label={label}>
      {content}
    </button>
  ) : (
    <Link href={href} className={baseClasses} onClick={onClick} aria-current={active ? 'page' : undefined}>
      {content}
    </Link>
  )

  return wrappedContent
}
