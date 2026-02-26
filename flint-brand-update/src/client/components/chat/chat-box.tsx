/**
 * @migration ChatBox
 * @replaces Mantine Textarea + Mantine ActionIcon + Mantine Group (chat input bar)
 * @changes
 *   - Mantine Textarea → shadcn Textarea (remove autosize, use rows + resize-none)
 *   - Mantine ActionIcon → Button variant="ghost" size="icon"
 *   - Mantine Group → flex div for toolbar
 *   - Utilities match production: plus, paperclip, camera, microphone
 *   - Send button on the right
 *   - Container uses brand-white bg, subtle diffused drop-shadow on focus-within
 * @tokens
 *   - bg-card for container background
 *   - border-border for outline
 *   - text-foreground for input text, text-muted-foreground for placeholder
 */

'use client'

import { useState, useRef } from 'react'
import { IconPlus, IconPaperclip, IconCamera, IconMicrophone, IconArrowUp } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface ChatBoxProps {
  placeholder?: string
  onSend?: (message: string) => void
  className?: string
  disabled?: boolean
}

export function ChatBox({
  placeholder = 'Type a message here.',
  onSend,
  className,
  disabled = false,
}: ChatBoxProps) {
  const [message, setMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      // File selected — placeholder for upload handling
      e.target.value = ''
    }
  }

  const handleSend = () => {
    if (message.trim()) {
      onSend?.(message.trim())
      setMessage('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div
      className={cn(
        'bg-card border border-border dark:border-[rgba(255,255,255,0.25)] rounded-xl overflow-visible transition-shadow duration-200',
        className
      )}
    >
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={2}
        className="min-h-[60px] max-h-[120px] w-full resize-none border-0 bg-transparent px-4 pt-3 pb-1 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      />
      <div className="flex items-center justify-between gap-1 px-3 pb-2.5">
        <div className="flex items-center gap-1">
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} />
          <input ref={imageInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileSelect} />
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
            <IconPlus className="size-4" stroke={1.75} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
            <IconPaperclip className="size-4" stroke={1.75} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground" disabled={disabled} onClick={() => imageInputRef.current?.click()}>
            <IconCamera className="size-4" stroke={1.75} />
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground active:bg-secondary/80" disabled={disabled}>
            <IconMicrophone className="size-4" stroke={1.75} />
          </Button>
          <Button
            size="icon"
            className={cn(
              'h-8 w-8 rounded-full transition-all duration-100',
              message.trim()
                ? 'bg-ui-orange text-white hover:bg-ui-orange/90 hover:scale-110 active:scale-95'
                : 'bg-ui-gray-100 text-ui-gray-400 hover:bg-ui-gray-100 cursor-default dark:bg-white/10 dark:text-white/30'
            )}
            disabled={disabled}
            onClick={handleSend}
          >
            <IconArrowUp className="size-4" stroke={2} />
          </Button>
        </div>
      </div>
    </div>
  )
}
