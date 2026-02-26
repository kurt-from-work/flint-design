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
 *   - Microphone listening mode with animated "Sparky is listening..." text
 * @tokens
 *   - bg-card for container background
 *   - border-border for outline
 *   - text-foreground for input text, text-muted-foreground for placeholder
 */

'use client'

import { useState, useRef, useEffect } from 'react'
import { IconPlus, IconPaperclip, IconCamera, IconMicrophone, IconArrowUp, IconX } from '@tabler/icons-react'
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
  const [isListening, setIsListening] = useState(false)
  const [dots, setDots] = useState('.')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  /* Animate ellipsis when listening */
  useEffect(() => {
    if (!isListening) {
      setDots('.')
      return
    }
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '.' : prev + '.'))
    }, 500)
    return () => clearInterval(interval)
  }, [isListening])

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
        disabled={disabled || isListening}
        rows={2}
        className="min-h-[60px] max-h-[120px] w-full resize-none border-0 bg-transparent px-4 pt-3 pb-1 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      />
      <div className="flex items-center justify-between gap-1 px-3 pb-2.5">
        {/* ── Left side ── */}
        <div className="relative h-8 flex items-center">
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} />
          <input ref={imageInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileSelect} />

          {/* Default utilities — slide down & fade out when listening */}
          <div className={cn(
            'flex items-center gap-1 transition-all duration-200',
            isListening
              ? 'opacity-0 translate-y-2 pointer-events-none absolute'
              : 'opacity-100 translate-y-0'
          )}>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:bg-learning-blue hover:text-ui-blue dark:hover:bg-secondary" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
              <IconPlus className="size-4" stroke={1.75} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:bg-learning-blue hover:text-ui-blue dark:hover:bg-secondary" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
              <IconPaperclip className="size-4" stroke={1.75} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:bg-learning-blue hover:text-ui-blue dark:hover:bg-secondary" disabled={disabled} onClick={() => imageInputRef.current?.click()}>
              <IconCamera className="size-4" stroke={1.75} />
            </Button>
          </div>

          {/* "Sparky is listening..." — slides up & fades in when listening */}
          <div className={cn(
            'flex items-center gap-2 transition-all duration-200',
            isListening
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-2 pointer-events-none absolute'
          )}>
            <IconMicrophone
              className="size-4 flex-shrink-0"
              stroke={1.75}
              style={{
                animation: isListening ? 'mic-pulse 3.5s ease-in-out infinite' : 'none',
              }}
            />
            <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
              Sparky is listening<span className="inline-block w-[1.5ch] text-left">{dots}</span>
            </span>
          </div>
        </div>

        {/* ── Right side ── */}
        <div className="relative h-8 flex items-center">
          {/* Default: mic + send — slide down & fade out when listening */}
          <div className={cn(
            'flex items-center gap-1 transition-all duration-200',
            isListening
              ? 'opacity-0 translate-y-2 pointer-events-none absolute right-0'
              : 'opacity-100 translate-y-0'
          )}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full text-muted-foreground hover:bg-learning-blue hover:text-ui-blue dark:hover:bg-secondary active:bg-learning-blue/80"
              disabled={disabled}
              onClick={() => setIsListening(true)}
            >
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

          {/* Close X — slides up & fades in when listening */}
          <div className={cn(
            'flex items-center transition-all duration-200',
            isListening
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-2 pointer-events-none absolute right-0'
          )}>
            <button
              className="h-8 w-8 rounded-full flex items-center justify-center bg-transparent border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setIsListening(false)}
            >
              <IconX className="size-4" stroke={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
