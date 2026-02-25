/**
 * @migration ChatBox
 * @replaces Mantine Textarea + Mantine ActionIcon + Mantine Group (chat input bar)
 * @changes
 *   - Mantine Textarea → shadcn Textarea (remove autosize, use rows + resize-none)
 *   - Mantine ActionIcon → Button variant="ghost" size="icon"
 *   - Mantine Group → flex div for toolbar
 *   - Utilities match production: plus, paperclip, camera, microphone
 *   - No extra container div or dividing line above utilities
 *   - Container uses brand-white bg, subtle diffused drop-shadow on focus-within
 *   - Mode dropdown in bottom-right: Brainstorm (default), Activity, Analytics
 * @tokens
 *   - bg-brand-white for container background
 *   - border-border for outline
 *   - text-foreground for input text, text-muted-foreground for placeholder
 */

'use client'

import { useState, useRef, useEffect } from 'react'
import { IconPlus, IconPaperclip, IconCamera, IconMicrophone, IconChevronDown, IconCheck } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const chatModes = [
  { value: 'brainstorm', label: 'Brainstorm' },
  { value: 'activity', label: 'Activity' },
  { value: 'analytics', label: 'Analytics' },
] as const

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
  const [mode, setMode] = useState<string>('brainstorm')
  const [modeOpen, setModeOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModeOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedMode = chatModes.find((m) => m.value === mode)

  return (
    <div
      className={cn(
        'bg-chatbox-background border border-border dark:border-[rgba(255,255,255,0.25)] rounded-xl overflow-visible transition-shadow duration-200',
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
        {/* Mode dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setModeOpen(!modeOpen)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground bg-transparent border-none cursor-pointer transition-colors hover:bg-secondary hover:text-foreground"
          >
            {selectedMode?.label}
            <IconChevronDown className={cn('size-3 transition-transform', modeOpen && 'rotate-180')} stroke={1.75} />
          </button>

          {modeOpen && (
            <div className="absolute bottom-full left-0 mb-1 bg-card border border-border rounded-lg shadow-lg z-50 py-1 min-w-[140px]">
              {chatModes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => {
                    setMode(m.value)
                    setModeOpen(false)
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left"
                >
                  <span>{m.label}</span>
                  {mode === m.value && <IconCheck className="size-3.5 text-muted-foreground" stroke={2} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} />
          <input ref={imageInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileSelect} />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
            <IconPlus className="size-4" stroke={1.75} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" disabled={disabled} onClick={() => fileInputRef.current?.click()}>
            <IconPaperclip className="size-4" stroke={1.75} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" disabled={disabled} onClick={() => imageInputRef.current?.click()}>
            <IconCamera className="size-4" stroke={1.75} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-lg bg-accent/10 text-accent hover:bg-accent/20"
            disabled={disabled}
          >
            <IconMicrophone className="size-4" stroke={1.75} />
          </Button>
        </div>
      </div>
    </div>
  )
}
