/**
 * v2 ChatBox — Orange send button, orange focus, secondary hovers
 */

'use client'

import { useState, useRef, useEffect } from 'react'
import { IconPlus, IconPaperclip, IconCamera, IconMicrophone, IconArrowUp, IconX } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { AddContextMenu, ContextChip, type ContextItem } from './add-context-menu'

interface ChatBoxProps {
  placeholder?: string
  onSend?: (message: string) => void
  className?: string
  disabled?: boolean
  autoFocus?: boolean
}

export function ChatBox({
  placeholder = 'Type a message here.',
  onSend,
  className,
  disabled = false,
  autoFocus = false,
}: ChatBoxProps) {
  const [message, setMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [contextItems, setContextItems] = useState<ContextItem[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (autoFocus) {
      const timer = setTimeout(() => textareaRef.current?.focus(), 250)
      return () => clearTimeout(timer)
    }
  }, [autoFocus])

  const handleContextSelect = (item: ContextItem) => {
    setContextItems((prev) => [...prev, item])
  }
  const handleContextRemove = (id: string) => {
    setContextItems((prev) => prev.filter((i) => i.id !== id))
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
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
        'bg-card border border-border rounded-xl overflow-visible transition-[border-color] duration-200 focus-within:border-border-hover',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5 px-4 pt-3 pb-0">
        <AddContextMenu selected={contextItems} onSelect={handleContextSelect} onRemove={handleContextRemove} />
        {contextItems.map((item) => (
          <ContextChip key={item.id} item={item} onRemove={handleContextRemove} />
        ))}
      </div>
      <textarea
        ref={textareaRef}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled || isListening}
        rows={2}
        className="min-h-[60px] max-h-[120px] w-full resize-none border-0 bg-transparent px-4 pt-2 pb-1 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      />
      <div className="flex items-center justify-between gap-1 px-3 pb-2.5">
        {/* ── Left side ── */}
        <div className="relative h-8 flex items-center">
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} />
          <input ref={imageInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileSelect} />

          {/* Default utilities */}
          <div className={cn(
            'flex items-center gap-1 transition-all duration-200',
            isListening
              ? 'opacity-0 translate-y-2 pointer-events-none absolute'
              : 'opacity-100 translate-y-0'
          )}>
            <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:bg-secondary" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
              <IconPlus className="size-4" stroke={1.75} />
            </Button>
            <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:bg-secondary" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
              <IconPaperclip className="size-4" stroke={1.75} />
            </Button>
            <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:bg-secondary" disabled={disabled} onClick={() => imageInputRef.current?.click()}>
              <IconCamera className="size-4" stroke={1.75} />
            </Button>
          </div>

          {/* "Sparky is listening..." */}
          <div className={cn(
            'flex items-center gap-1 transition-all duration-200',
            isListening
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-2 pointer-events-none absolute'
          )}>
            <div className="h-8 w-8 flex items-center justify-center flex-shrink-0">
              <IconMicrophone
                className="size-4"
                stroke={1.75}
                style={{
                  animation: isListening ? 'mic-pulse 3.5s ease-in-out infinite' : 'none',
                }}
              />
            </div>
            <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
              Sparky is listening...
            </span>
          </div>
        </div>

        {/* ── Right side ── */}
        <div className="relative h-8 flex items-center">
          {/* Default: mic + send */}
          <div className={cn(
            'flex items-center gap-1 transition-all duration-200',
            isListening
              ? 'opacity-0 translate-y-2 pointer-events-none absolute right-0'
              : 'opacity-100 translate-y-0'
          )}>
            <Button
              variant="ghost"
              size="icon-sm"
              className="rounded-full text-muted-foreground hover:bg-secondary"
              disabled={disabled}
              onClick={() => setIsListening(true)}
            >
              <IconMicrophone className="size-4" stroke={1.75} />
            </Button>
            <button
              className={cn(
                'h-8 w-8 rounded-full flex items-center justify-center transition-all duration-100 border-none',
                message.trim()
                  ? 'bg-primary text-white hover:bg-primary-hover hover:scale-110 active:scale-95 cursor-pointer'
                  : 'bg-secondary text-muted-foreground cursor-default'
              )}
              disabled={disabled}
              onClick={handleSend}
            >
              <IconArrowUp className="size-4" stroke={2} />
            </button>
          </div>

          {/* Close X when listening */}
          <div className={cn(
            'flex items-center transition-all duration-200',
            isListening
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-2 pointer-events-none absolute right-0'
          )}>
            <button
              className="h-8 w-8 rounded-full flex items-center justify-center bg-transparent border border-border text-muted-foreground hover:border-border-hover hover:text-foreground transition-colors cursor-pointer"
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
