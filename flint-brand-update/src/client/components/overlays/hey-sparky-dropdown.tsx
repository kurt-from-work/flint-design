/**
 * @migration HeySparkyDropdown
 * @replaces Mantine Menu / custom dropdown for "Hey Sparky!" quick actions
 * @changes
 *   - Mantine Menu → shadcn DropdownMenu
 *   - Mantine Menu.Target → DropdownMenuTrigger
 *   - Mantine Menu.Item → DropdownMenuItem
 *   - Mantine Menu.Divider → DropdownMenuSeparator
 *   - Items now use emojis (matching production) instead of Lucide icons
 * @tokens
 *   - bg-card, border-border for dropdown surface
 */

'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { sparkyChats } from '@/common/constants'

interface HeySparkyDropdownProps {
  children: React.ReactNode
}

export function HeySparkyDropdown({ children }: HeySparkyDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 rounded-xl">
        <div className="px-2 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          Start a chat
        </div>
        {sparkyChats.startChatItems.map((item) => (
          <DropdownMenuItem key={item.id} className="gap-2.5 cursor-pointer">
            <span className="text-base leading-none">{item.emoji}</span>
            {item.label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          Create an activity
        </div>
        {sparkyChats.createActivityItems.map((item) => (
          <DropdownMenuItem key={item.id} className="gap-2.5 cursor-pointer">
            <span className="text-base leading-none">{item.emoji}</span>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
