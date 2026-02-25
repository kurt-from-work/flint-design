'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, MessageCircle, LayoutGrid, User, Plus, MessageSquarePlus, Table2, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

type SearchCategory = 'all' | 'activities' | 'classes' | 'students'

const categories: { key: SearchCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'activities', label: 'Activities' },
  { key: 'classes', label: 'Classes' },
  { key: 'students', label: 'Students' },
]

const recentItems = [
  { icon: MessageCircle, label: 'Periodic Table Trends Quiz', category: 'activities' as const },
  { icon: LayoutGrid, label: 'S\u00e3o Paulo Activity', category: 'activities' as const },
  { icon: User, label: 'Paris Geller', category: 'students' as const },
  { icon: Table2, label: 'Honors Chemistry 10', category: 'classes' as const },
  { icon: BarChart3, label: 'AP Biology 11', category: 'classes' as const },
]

const quickActions = [
  { icon: Plus, label: 'Create new activity' },
  { icon: MessageSquarePlus, label: 'Start new brainstorm' },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchValue, setSearchValue] = useState('')
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('all')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
    if (!isOpen) {
      setSearchValue('')
      setActiveCategory('all')
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const filteredRecent = activeCategory === 'all'
    ? recentItems
    : recentItems.filter((item) => item.category === activeCategory)

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[1001]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-[540px] bg-brand-pale-cream rounded-2xl shadow-lg z-[1002] overflow-hidden"
      >
        {/* Search Input */}
        <div className="p-4 relative">
          <Search className="absolute left-7 top-1/2 -translate-y-1/2 size-[18px] text-muted-foreground pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search activities, classes, students..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full py-3 pl-10 pr-3 border border-border rounded-lg text-base text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
            aria-label="Search"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-1 px-4 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border-none cursor-pointer transition-all',
                activeCategory === cat.key
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={activeCategory === cat.key}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="border-t border-border p-4 max-h-[400px] overflow-y-auto">
          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2">
            Recent
          </div>
          {filteredRecent.length > 0 ? (
            filteredRecent.map((item, i) => (
              <button
                key={i}
                className="flex items-center gap-2.5 p-3 text-sm text-foreground cursor-pointer rounded-lg transition-colors hover:bg-secondary w-full text-left bg-transparent border-none"
                onClick={onClose}
              >
                <item.icon className="size-[18px] text-muted-foreground flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            ))
          ) : (
            <p className="text-sm text-muted-foreground py-3">No recent items in this category.</p>
          )}

          {activeCategory === 'all' && (
            <>
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2 mt-4">
                Quick actions
              </div>
              {quickActions.map((item, i) => (
                <button
                  key={i}
                  className="flex items-center gap-2.5 p-3 text-sm text-foreground cursor-pointer rounded-lg transition-colors hover:bg-secondary w-full text-left bg-transparent border-none"
                  onClick={onClose}
                >
                  <item.icon className="size-[18px] text-muted-foreground flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              ))}
            </>
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-secondary/30">
          <span className="text-[11px] text-muted-foreground">
            <kbd className="px-1.5 py-0.5 rounded bg-secondary border border-border text-[11px] font-mono">Esc</kbd> to close
          </span>
          <span className="text-[11px] text-muted-foreground">
            <kbd className="px-1.5 py-0.5 rounded bg-secondary border border-border text-[11px] font-mono">&uarr;&darr;</kbd> to navigate
          </span>
        </div>
      </div>
    </>
  )
}
