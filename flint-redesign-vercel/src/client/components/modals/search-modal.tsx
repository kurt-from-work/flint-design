'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, MessageCircle, LayoutGrid, User, Plus, MessageSquarePlus } from 'lucide-react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const recentItems = [
  { icon: MessageCircle, label: 'Create Grading Rubric' },
  { icon: LayoutGrid, label: 'São Paulo Activity' },
  { icon: User, label: 'Lulu Gao' },
]

const quickActions = [
  { icon: Plus, label: 'Create new activity' },
  { icon: MessageSquarePlus, label: 'Start new brainstorm' },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchValue, setSearchValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-[1001]" onClick={onClose} />

      {/* Modal */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-[500px] bg-card rounded-2xl shadow-lg z-[1002] overflow-hidden">
        {/* Search Input */}
        <div className="p-4 relative">
          <Search className="absolute left-7 top-1/2 -translate-y-1/2 size-[18px] text-muted-foreground pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full py-3 pl-10 pr-3 border border-border rounded-lg text-base text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Results */}
        <div className="border-t border-border p-4 max-h-[400px] overflow-y-auto">
          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2">
            Recent
          </div>
          {recentItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 p-3 text-sm text-foreground cursor-pointer rounded-lg transition-colors hover:bg-accent"
              onClick={onClose}
            >
              <item.icon className="size-[18px] text-muted-foreground" />
              <span>{item.label}</span>
            </div>
          ))}

          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2 mt-4">
            Quick actions
          </div>
          {quickActions.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 p-3 text-sm text-foreground cursor-pointer rounded-lg transition-colors hover:bg-accent"
              onClick={onClose}
            >
              <item.icon className="size-[18px] text-muted-foreground" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
