/**
 * @migration SettingsSidebar
 * @replaces Mantine Navbar + Mantine NavLink (settings layout)
 * @changes
 *   - Mantine Navbar → <nav> with Tailwind flex-col layout
 *   - Mantine NavLink → custom Link items with cn() active styling
 *   - Mantine Menu → shadcn DropdownMenu for user profile menu
 *   - Mantine Switch → shadcn Switch for dark-mode toggle
 *   - Mantine Avatar → Next.js Image with initials fallback
 *   - This sidebar fully replaces the main sidebar on /settings/* routes.
 *     The swap is handled in AppShell via pathname detection.
 * @tokens
 *   - bg-sidebar / border-sidebar-border → sidebar surface tokens in globals.css
 *   - text-foreground / text-muted-foreground → semantic text tokens
 *   - hover:bg-black/[0.06] dark:hover:bg-white/10 → Flint hover pattern
 *   - bg-secondary text-foreground → active nav item
 */

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  IconArrowLeft,
  IconSettings,
  IconUsers,
  IconPencil,
  IconShield,
  IconLink,
  IconCalendar,
  IconUser,
  IconCookie,
  IconLogout,
  IconSun,
  IconHelpCircle,
  IconBook,
  IconBrandLinkedin,
  IconExternalLink,
  IconMessage,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { useTheme } from 'next-themes'
import { Switch } from '@/components/ui/switch'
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
import { cn } from '@/lib/utils'
import { settingsTabs, SIDEBAR_WIDTH } from '@/common/constants'
import { useRole } from '@/client/components/role-context'

/* ── Icon lookup for settings tabs ── */
const iconMap: Record<string, TablerIcon> = {
  Settings: IconSettings,
  Users: IconUsers,
  Pencil: IconPencil,
  Shield: IconShield,
  LinkIcon: IconLink,
  Calendar: IconCalendar,
}

export function SettingsSidebar() {
  const pathname = usePathname()
  const { user } = useRole()
  const { theme, setTheme } = useTheme()

  return (
    <nav
      aria-label="Settings navigation"
      className="flex flex-col flex-shrink-0 bg-sidebar border-r border-sidebar-border h-screen"
      style={{ width: SIDEBAR_WIDTH.expanded }}
    >
      {/* ── Back to Home ── */}
      <div className="flex-shrink-0 px-4 h-14 flex items-center">
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground no-underline transition-colors duration-50 hover:text-foreground"
        >
          <IconArrowLeft className="size-4" stroke={1.75} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* ── Settings nav items ── */}
      <div className="flex-1 p-2 overflow-y-auto">
        {settingsTabs.map((tab) => {
          const Icon = iconMap[tab.icon] || IconSettings
          const isActive =
            pathname === tab.href || pathname.startsWith(tab.href + '/')

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap mb-0.5',
                'hover:bg-black/[0.06] hover:text-foreground dark:hover:bg-white/10',
                isActive && 'bg-secondary text-foreground'
              )}
            >
              <span className="flex items-center justify-center w-[18px] h-[18px] flex-shrink-0">
                <Icon className="size-[18px]" stroke={1.75} />
              </span>
              <span>{tab.label}</span>
            </Link>
          )
        })}
      </div>

      {/* ── Footer: user profile ── */}
      <div className="p-2 border-t border-sidebar-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="User menu"
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-lg cursor-pointer transition-colors duration-50 w-full hover:bg-black/[0.06] dark:hover:bg-white/10 border-none bg-transparent data-[state=open]:bg-black/[0.06] dark:data-[state=open]:bg-white/10"
            >
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover flex-shrink-0"
                  unoptimized
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3730A3] to-[#6366F1] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 ring-1 ring-sidebar-border">
                  {user.initials}
                </div>
              )}
              <span className="text-[13px] font-semibold text-foreground whitespace-nowrap overflow-hidden text-ellipsis text-left">
                {user.name}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" sideOffset={8} className="w-52 rounded-xl">
            <DropdownMenuItem>
              <IconUser className="size-4" stroke={1.75} />
              My profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <IconSun className="size-4" stroke={1.75} />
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
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconLogout className="size-4" stroke={1.75} />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
