/**
 * @migration ChatMessage
 * @replaces Mantine Paper + Mantine Avatar + Mantine Text (chat bubble layout)
 * @changes
 *   - Mantine Paper → div with bg-card/bg-secondary
 *   - Mantine Avatar → img or initials div
 *   - Mantine Text → p with Tailwind text utilities
 * @tokens
 *   - bg-secondary for user messages, bg-card for AI (Sparky) messages
 *   - text-foreground, text-muted-foreground
 */

import { cn } from '@/lib/utils'

interface ChatMessageProps {
  role: 'user' | 'assistant'
  content: string
  avatar?: string | null
  name?: string
  className?: string
}

export function ChatMessage({
  role,
  content,
  avatar,
  name,
  className,
}: ChatMessageProps) {
  const isUser = role === 'user'

  return (
    <div
      className={cn(
        'flex gap-3',
        isUser && 'flex-row-reverse',
        className
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 mt-0.5">
        {role === 'assistant' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
            alt="Sparky"
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatar}
            alt={name || 'User'}
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground">
            {name
              ? name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
              : 'U'}
          </div>
        )}
      </div>

      {/* Message bubble */}
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-md'
            : 'bg-secondary text-foreground rounded-bl-md'
        )}
      >
        {content}
      </div>
    </div>
  )
}
