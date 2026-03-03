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
// Simple relative time (replaces date-fns)
function timeAgo(date: Date): string {
  const ms = Date.now() - date.getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}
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
        'hover:bg-card hover:border-border-hover',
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
      <p className="text-[0.625rem] text-muted-foreground">
        {timeAgo(new Date(chat.createdAt))}
      </p>
    </Link>
  )
}
