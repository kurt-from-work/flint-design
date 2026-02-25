/**
 * @migration ChatsSidebar
 * @replaces Main Sidebar when on /chats/* routes
 * @changes
 *   - Swaps the full main sidebar for a chats-specific sidebar
 *   - "Back to Home" link at top navigates to /
 *   - "My chats" section header + "+ Start a chat" action button
 *   - Scrollable chat list from mockChats with active-state highlighting
 *   - User profile dropdown at bottom (same pattern as main sidebar)
 * @tokens
 *   - bg-sidebar / border-sidebar-border -> sidebar surface tokens in globals.css
 *   - text-foreground / text-muted-foreground -> semantic text tokens
 *   - hover:bg-black/[0.06] dark:hover:bg-white/10 -> Flint hover pattern
 *   - bg-secondary -> active/selected item highlight
 */

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  IconArrowLeft,
  IconMessage,
  IconPlus,
  IconUser,
  IconCookie,
  IconLogout,
  IconSun,
  IconHelpCircle,
  IconBook,
  IconUsers,
  IconBrandLinkedin,
  IconExternalLink,
  IconShield,
} from '@tabler/icons-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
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
import { SIDEBAR_WIDTH } from '@/common/constants'
import { useRole } from '@/client/components/role-context'
import { mockChats } from '@/common/mock-data'

export function ChatsSidebar() {
  const pathname = usePathname()
  const { user } = useRole()
  const { theme, setTheme } = useTheme()

  return (
    <nav
      aria-label="Chats navigation"
      className="flex flex-col flex-shrink-0 bg-sidebar border-r border-sidebar-border h-screen"
      style={{ width: SIDEBAR_WIDTH.expanded }}
    >
      {/* -- Back to Home -- */}
      <div className="flex-shrink-0 px-4 pt-4 pb-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground no-underline transition-colors duration-50 hover:text-foreground"
        >
          <IconArrowLeft className="size-4" stroke={1.75} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* -- My chats header + Start a chat -- */}
      <div className="flex-shrink-0 px-4 pt-2 pb-1">
        <h2 className="text-sm font-semibold text-foreground m-0 mb-2">My chats</h2>
        <Link
          href="/chats/new"
          className={cn(
            'flex items-center gap-2 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap',
            'hover:bg-black/[0.06] hover:text-foreground dark:hover:bg-white/10'
          )}
        >
          <IconPlus className="size-4" stroke={1.75} />
          <span>Start a chat</span>
        </Link>
      </div>

      <div className="h-px bg-sidebar-border mx-3 my-1" />

      {/* -- Chat list -- */}
      <div className="flex-1 overflow-y-auto p-2">
        {mockChats.map((chat) => {
          const chatPath = `/chats/${chat.id}`
          const isActive = pathname === chatPath

          return (
            <Link
              key={chat.id}
              href={chatPath}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] font-medium text-muted-foreground no-underline cursor-pointer transition-all duration-50 whitespace-nowrap mb-0.5',
                'hover:bg-black/[0.06] hover:text-foreground dark:hover:bg-white/10',
                isActive && 'bg-secondary text-foreground'
              )}
            >
              <span className="flex items-center justify-center w-[18px] h-[18px] flex-shrink-0">
                <IconMessage className="size-[18px]" stroke={1.75} />
              </span>
              <span className="overflow-hidden text-ellipsis">{chat.title}</span>
            </Link>
          )
        })}
      </div>

      {/* -- User profile (footer) -- */}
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
