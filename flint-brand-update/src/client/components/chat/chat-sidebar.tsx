/**
 * @migration ChatSidebar
 * @replaces Mantine Paper + Mantine ScrollArea + Mantine NavLink (chat list panel)
 * @changes
 *   - Mantine Paper → div with bg-card, border
 *   - Mantine ScrollArea → native overflow-y-auto
 *   - Mantine NavLink → custom link items with cn() active state
 * @tokens
 *   - bg-card for sidebar surface, bg-secondary for active/hover items
 *   - border-border for dividers
 */

'use client'

import { formatDistanceToNow } from 'date-fns'
import { IconPlus, IconSearch } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { ChatItem } from '@/common/types'

interface ChatSidebarProps {
  chats: ChatItem[]
  activeChatId?: string
  onChatSelect?: (chatId: string) => void
  className?: string
}

export function ChatSidebar({
  chats,
  activeChatId,
  onChatSelect,
  className,
}: ChatSidebarProps) {
  return (
    <div
      className={cn(
        'flex flex-col h-full bg-card border-r border-border',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">My Chats</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <IconPlus className="size-4" stroke={1.75} />
        </Button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-border">
        <div className="relative">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" stroke={1.75} />
          <Input
            placeholder="Search chats..."
            className="pl-9 h-8 text-sm bg-secondary border-0"
          />
        </div>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onChatSelect?.(chat.id)}
            className={cn(
              'w-full text-left px-4 py-3 border-b border-border/50 transition-colors duration-50 cursor-pointer border-x-0 border-t-0',
              'hover:bg-secondary/50',
              activeChatId === chat.id
                ? 'bg-secondary'
                : 'bg-transparent'
            )}
          >
            <p className="text-sm font-medium text-foreground line-clamp-1">
              {chat.title}
            </p>
            {chat.preview && (
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {chat.preview}
              </p>
            )}
            <p className="text-[10px] text-muted-foreground mt-1">
              {formatDistanceToNow(new Date(chat.createdAt), { addSuffix: true })}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
