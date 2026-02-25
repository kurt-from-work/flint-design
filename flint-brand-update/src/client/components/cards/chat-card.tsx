/**
 * @migration ChatCard
 * @replaces Mantine Card + Mantine Text + Mantine Group
 * @changes
 *   - Mantine Card → div with bg-card, border, rounded
 *   - Mantine Text → p/span with Tailwind text utilities
 *   - Mantine Group → flex div
 * @tokens
 *   - bg-card, border-border, text-foreground, text-muted-foreground
 */

'use client'

import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'
import type { ChatItem } from '@/common/types'

interface ChatCardProps {
  chat: ChatItem
  className?: string
}

export function ChatCard({ chat, className }: ChatCardProps) {
  return (
    <Link
      href={`/chats/${chat.id}`}
      className={cn(
        'block bg-background border border-border rounded-xl p-4 transition-all duration-150 no-underline',
        'hover:bg-card hover:shadow-[0_1px_6px_rgba(0,0,0,0.03)] dark:hover:border-[rgba(255,255,255,0.18)]',
        className
      )}
    >
      <h3 className="text-sm font-semibold text-foreground line-clamp-1 mb-1">
        {chat.title}
      </h3>
      {chat.preview && (
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
          {chat.preview}
        </p>
      )}
      <p className="text-[10px] text-muted-foreground">
        {formatDistanceToNow(new Date(chat.createdAt), { addSuffix: true })}
      </p>
    </Link>
  )
}
