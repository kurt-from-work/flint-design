/**
 * ChatMessage — Single source of truth for all chat bubble rendering.
 *
 * All chat surfaces (Sparky panel, activity builder, session preview, etc.)
 * MUST use this component. Do not render inline chat divs elsewhere.
 *
 * @tokens
 *   - bg-ui-gray-100 for user messages (light: #F1ECE6, dark: #2B2822)
 *   - No background for assistant (Sparky) messages
 *   - text-foreground for both
 */

'use client'

import {
  IconCopy,
  IconVolume,
  IconDots,
  IconMessageCircle,
  IconBolt,
  IconMessageReport,
  IconPlayerPlayFilled,
} from '@tabler/icons-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

interface ChatMessageProps {
  role: 'user' | 'assistant'
  content: string
  avatar?: string | null
  name?: string
  className?: string
  animation?: 'wiggle' | 'thought-bubble' | 'text-stream'
  contentType?: 'text' | 'video'
  videoSrc?: string
  onVideoClick?: (src: string) => void
}

export function ChatMessage({
  role,
  content,
  avatar,
  name,
  className,
  animation,
  contentType,
  videoSrc,
  onVideoClick,
}: ChatMessageProps) {
  const isUser = role === 'user'
  const animationClass = animation === 'wiggle' ? 'animate-wiggle'
    : animation === 'thought-bubble' ? 'animate-thought-bubble'
    : animation === 'text-stream' ? 'animate-text-stream'
    : ''

  // Thought bubble: render as just a centered emoji, no bubble chrome
  if (animation === 'thought-bubble') {
    return (
      <div className={cn('flex flex-col', animationClass, className)}>
        <span className="text-2xl">{content}</span>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col', isUser && 'items-end', animationClass, className)}>
      {isUser ? (
        /* ── User message: bubble + optional avatar ── */
        <div className="flex gap-3 flex-row-reverse items-start">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt={name || 'User'}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5"
            />
          ) : name ? (
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground flex-shrink-0 mt-0.5">
              {name.split(' ').map((n) => n[0]).join('')}
            </div>
          ) : null}
          <div className="max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed bg-ui-gray-100 text-foreground rounded-br-md">
            {content}
          </div>
        </div>
      ) : (
        /* ── Assistant message: text + left-aligned action icons ── */
        <div className="flex flex-col max-w-[80%]">
          <div className="text-sm leading-relaxed text-foreground">
            {content}
          </div>
          {contentType === 'video' && videoSrc && (
            <button
              onClick={() => onVideoClick?.(videoSrc)}
              className="mt-3 relative group rounded-xl overflow-hidden cursor-pointer border border-border hover:border-foreground/20 transition-all bg-transparent p-0"
            >
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video src={videoSrc} className="w-full max-w-[300px] rounded-xl" muted preload="metadata" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors rounded-xl">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                  <IconPlayerPlayFilled className="size-6 text-foreground ml-0.5" />
                </div>
              </div>
            </button>
          )}
          <div className="flex items-center gap-0.5 mt-1.5">
            <button
              className="h-7 w-7 rounded-md flex items-center justify-center text-muted-foreground
                hover:bg-secondary hover:text-foreground transition-colors cursor-pointer
                bg-transparent border-none"
              aria-label="Copy message"
            >
              <IconCopy className="size-3.5" stroke={1.75} />
            </button>
            <button
              className="h-7 w-7 rounded-md flex items-center justify-center text-muted-foreground
                hover:bg-secondary hover:text-foreground transition-colors cursor-pointer
                bg-transparent border-none"
              aria-label="Read aloud"
            >
              <IconVolume className="size-3.5" stroke={1.75} />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="h-7 w-7 rounded-md flex items-center justify-center text-muted-foreground
                    hover:bg-secondary hover:text-foreground transition-colors cursor-pointer
                    bg-transparent border-none"
                  aria-label="More options"
                >
                  <IconDots className="size-3.5" stroke={1.75} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 z-[1100]">
                <DropdownMenuItem>
                  <IconMessageCircle className="size-4" stroke={1.75} />
                  Branch into a brainstorm
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <IconBolt className="size-4" stroke={1.75} />
                  Start an activity
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <IconMessageReport className="size-4" stroke={1.75} />
                  Give Sparky feedback
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      )}
    </div>
  )
}
