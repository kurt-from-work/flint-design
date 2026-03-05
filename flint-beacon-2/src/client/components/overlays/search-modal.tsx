/**
 * @migration SearchModal
 * @replaces Mantine Modal + Mantine TextInput + Mantine Tabs (search overlay)
 * @changes
 *   - Mantine Modal → shadcn Dialog (compound components)
 *   - Mantine TextInput → shadcn Input with search icon
 *   - Mantine Tabs → shadcn Tabs for result categories
 *   - opened/onClose → open/onOpenChange
 * @tokens
 *   - bg-card for dialog background
 *   - border-border for dividers
 */

'use client'

import { useState } from 'react'
import { IconSearch, IconUsers, IconBolt, IconUserPlus } from '@tabler/icons-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

/* Mock search results */
const mockResults = {
  groups: [
    { id: 'grp-1', name: '6th Grade Math', emoji: '6️⃣', members: 13 },
  ],
  users: [
    { id: 'usr-1', name: 'Lulu Gao', email: 'lulu.gao@chiltonprep.edu', role: 'student' },
    { id: 'usr-2', name: 'Thomas Steinman', email: 'thomas.steinman@chiltonprep.edu', role: 'admin' },
  ],
  activities: [
    { id: 'act-1', name: 'French Daily Routines Flashcards', emoji: '🇫🇷' },
    { id: 'act-3', name: 'Mean Median Mode and Range Quiz', emoji: '📊' },
  ],
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg p-0 gap-0 rounded-xl overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>

        {/* Search input */}
        <div className="flex items-center gap-3 px-4 border-b border-border">
          <IconSearch className="size-4 text-muted-foreground flex-shrink-0" stroke={1.75} />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search groups, users, or activities..."
            className="border-0 bg-transparent h-12 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
            autoFocus
          />
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {/* Groups */}
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Groups
            </p>
            {mockResults.groups.map((g) => (
              <button
                key={g.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-transparent border-none cursor-pointer hover:bg-secondary text-left transition-colors"
                onClick={onClose}
              >
                <span className="text-lg">{g.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{g.name}</p>
                  <p className="text-xs text-muted-foreground">{g.members} members</p>
                </div>
                <Button variant="outline" size="sm" className="h-7 text-xs">
                  <IconUserPlus className="size-3 mr-1" stroke={1.75} />
                  Join
                </Button>
              </button>
            ))}
          </div>

          {/* Users */}
          <div className="px-4 pt-2 pb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Users
            </p>
            {mockResults.users.map((u) => (
              <button
                key={u.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-transparent border-none cursor-pointer hover:bg-secondary text-left transition-colors"
                onClick={onClose}
              >
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground flex-shrink-0">
                  {u.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{u.name}</p>
                  <p className="text-xs text-muted-foreground">{u.email}</p>
                </div>
                <Badge variant="secondary" className="text-[0.625rem]">
                  {u.role}
                </Badge>
              </button>
            ))}
          </div>

          {/* Activities */}
          <div className="px-4 pt-2 pb-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Activities
            </p>
            {mockResults.activities.map((a) => (
              <button
                key={a.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-transparent border-none cursor-pointer hover:bg-secondary text-left transition-colors"
                onClick={onClose}
              >
                <span className="text-lg">{a.emoji}</span>
                <p className="text-sm font-medium text-foreground">{a.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2.5 border-t border-border bg-secondary/30">
          <p className="text-xs text-muted-foreground text-center">
            Press <kbd className="px-1.5 py-0.5 rounded bg-secondary text-[0.625rem] font-mono">⌘</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-secondary text-[0.625rem] font-mono">K</kbd> to search anytime
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
