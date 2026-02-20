'use client'

import { useState, useRef, useEffect } from 'react'
import {
  X,
  PanelRightClose,
  PanelRightOpen,
  ChevronDown,
  Plus,
  Paperclip,
  Mic,
  ArrowUp,
  Table2,
  FileText,
  MessageCircle,
  ClipboardList,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SparkyPanelProps {
  isOpen: boolean
  onClose: () => void
  sidebarCollapsed: boolean
}

interface RecentItem {
  id: string
  icon: 'table' | 'file' | 'message' | 'clipboard'
  color: 'peach' | 'blue' | 'green' | 'purple'
  title: string
  type: string
  time: string
}

const recentItems: RecentItem[] = [
  { id: '1', icon: 'table', color: 'peach', title: 'Grading Rubric', type: 'Activity', time: '4 days ago' },
  { id: '2', icon: 'file', color: 'blue', title: 'Weekly Lesson Plan', type: 'Activity', time: '1 week ago' },
  { id: '3', icon: 'message', color: 'green', title: 'Create Grading Rubric', type: 'Brainstorm', time: '2 weeks ago' },
  { id: '4', icon: 'clipboard', color: 'purple', title: 'Student Progress Review', type: 'Activity', time: '2 weeks ago' },
]

const iconMap = {
  table: Table2,
  file: FileText,
  message: MessageCircle,
  clipboard: ClipboardList,
}

const colorMap = {
  peach: 'bg-learning-orange/20 text-learning-orange',
  blue: 'bg-learning-blue/20 text-learning-blue',
  green: 'bg-learning-green/20 text-learning-green',
  purple: 'bg-learning-purple/20 text-learning-purple',
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function SparkyPanel({ isOpen, onClose, sidebarCollapsed }: SparkyPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [currentConversation, setCurrentConversation] = useState<string | null>(null)
  const inputRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250)
    }
  }, [isOpen])

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    if (inputRef.current) {
      inputRef.current.textContent = ''
    }

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'd be happy to help you with that! Let me think about the best approach...",
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleNewConversation = () => {
    setMessages([])
    setCurrentConversation(null)
    setDropdownOpen(false)
  }

  const handleSelectConversation = (item: RecentItem) => {
    setCurrentConversation(item.title)
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `Continuing our conversation about "${item.title}"...`,
      },
    ])
    setDropdownOpen(false)
  }

  const handleClose = () => {
    setIsExpanded(false)
    onClose()
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/30 z-[1001] transition-opacity duration-200',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none hidden'
        )}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        className={cn(
          'fixed top-0 right-0 h-screen bg-card shadow-[-4px_0_24px_rgba(0,0,0,0.15)] z-[1002] flex flex-col transition-[transform,width] duration-250 ease-in-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
          isExpanded
            ? sidebarCollapsed
              ? 'w-[calc(100vw-56px)]'
              : 'w-[calc(100vw-231px)]'
            : 'w-[400px]',
          'max-md:w-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border relative">
          <div className="flex items-center gap-2">
            <button
              className="flex items-center gap-2 bg-transparent border border-border rounded-full py-1 pl-1 pr-2.5 cursor-pointer transition-all hover:bg-accent hover:border-muted-foreground"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="Sparky" className="w-7 h-7 rounded-full object-cover" />
              {currentConversation && (
                <span className="text-sm font-medium text-foreground">{currentConversation}</span>
              )}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button
              className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-accent hover:text-muted-foreground"
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? <PanelRightOpen className="size-[18px]" /> : <PanelRightClose className="size-[18px]" />}
            </button>
            <button
              className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-accent hover:text-muted-foreground"
              onClick={handleClose}
            >
              <X className="size-[18px]" />
            </button>
          </div>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute top-full left-4 right-4 mt-1 bg-card border border-border rounded-xl shadow-lg z-[100] max-h-[300px] overflow-y-auto">
              <div
                className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-accent border-b border-border"
                onClick={handleNewConversation}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-accent text-foreground">
                  <Plus className="size-3.5" />
                </div>
                <div className="text-sm font-medium text-foreground">New</div>
              </div>
              <div className="px-4 pt-3 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-[0.5px]">
                Recent
              </div>
              {recentItems.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-accent"
                    onClick={() => handleSelectConversation(item)}
                  >
                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', colorMap[item.color])}>
                      <Icon className="size-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {item.type} · {item.time}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className={cn(
            'flex-1 overflow-y-auto p-4',
            isExpanded && 'flex flex-col items-center [&>*]:w-full [&>*]:max-w-[72ch]'
          )}
        >
          {messages.length === 0 ? (
            <div className="flex p-4">
              <div className="bg-accent px-4 py-3 rounded-xl rounded-tl-sm text-sm text-foreground max-w-[80%]">
                Hey! What would you like to work on today?
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn('flex mb-4', message.role === 'user' && 'justify-end')}
              >
                <div
                  className={cn(
                    'px-4 py-3 rounded-2xl text-sm leading-relaxed max-w-[90%]',
                    message.role === 'assistant'
                      ? 'bg-accent text-foreground rounded-tl-sm'
                      : 'bg-foreground text-background rounded-tr-sm'
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className={cn('p-4 border-t border-border', isExpanded && 'flex justify-center')}>
          <div className={cn('rounded-xl border border-border w-full bg-card overflow-hidden', isExpanded && 'max-w-[72ch]')}>
            <div
              ref={inputRef}
              className="px-4 py-3 min-h-[40px] max-h-[120px] overflow-y-auto text-[13px] outline-none text-foreground empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:pointer-events-none"
              contentEditable
              data-placeholder="Ask Sparky anything..."
              onInput={(e) => setInputValue(e.currentTarget.textContent || '')}
              onKeyDown={handleKeyDown}
            />
            <div className="flex justify-between items-center px-3 py-2 border-t border-border bg-muted/50">
              <div className="flex gap-0.5">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground transition-all hover:bg-accent hover:text-muted-foreground">
                  <Plus className="size-[18px]" />
                </button>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground transition-all hover:bg-accent hover:text-muted-foreground">
                  <Paperclip className="size-[18px]" />
                </button>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground transition-all hover:bg-accent hover:text-muted-foreground">
                  <Mic className="size-[18px]" />
                </button>
              </div>
              <div className="flex gap-0.5">
                <button
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-white border-none cursor-pointer transition-all',
                    inputValue ? 'bg-primary hover:bg-primary/90' : 'bg-muted text-muted-foreground cursor-default'
                  )}
                  onClick={handleSend}
                  disabled={!inputValue}
                >
                  <ArrowUp className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
