'use client'

import { useState } from 'react'
import { Search, Plus, FolderPlus, ArrowUpDown, Users, Pin, FileText } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Activity {
  id: string
  title: string
  description: string
  emoji: string
  color: 'blue' | 'green' | 'purple' | 'orange' | 'pink'
  creator: string
  creatorInitials: string
  createdAt: string
  sessions: number
  pinned?: boolean
  visibility: 'unlisted' | 'public' | 'school-library'
}

const activities: Activity[] = [
  {
    id: '1',
    title: 'Discovering Sao Paulo: Q&A for Young Explorers',
    description: "Hello, young explorers!\n\nI'm Flint, and I'm here to help you learn about the amazing city of Sao Paulo in Brazil!",
    emoji: '🌎',
    color: 'blue',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '2 months ago',
    sessions: 1,
    visibility: 'unlisted',
  },
  {
    id: '2',
    title: 'AP English Language FRQ Practice & Grader',
    description: "Welcome to the AP Lang Essay Writing Simulator! First, let's decide which type of essay you'd like to practice today.",
    emoji: '✍️',
    color: 'orange',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '2 months ago',
    sessions: 0,
    visibility: 'unlisted',
  },
  {
    id: '3',
    title: 'French Food Vocabulary Flashcards',
    description: "Bonjour! Let's learn some French food vocabulary together. I'll show you words and you can practice!",
    emoji: '🥐',
    color: 'pink',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '3 months ago',
    sessions: 12,
    visibility: 'public',
  },
  {
    id: '4',
    title: 'ACT English Practice',
    description: "Ready to ace your ACT English section? Let's practice with some real-style questions!",
    emoji: '📝',
    color: 'purple',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '3 months ago',
    sessions: 45,
    visibility: 'school-library',
  },
  {
    id: '5',
    title: 'Power Rule Practice',
    description: "Let's master the power rule for derivatives! I'll guide you through step-by-step practice problems.",
    emoji: '📊',
    color: 'green',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '4 months ago',
    sessions: 8,
    visibility: 'unlisted',
  },
]

const activityColorMap = {
  blue: 'bg-learning-blue/40 text-learning-blue-text',
  green: 'bg-learning-green/40 text-learning-green-text',
  purple: 'bg-learning-mauve/40 text-learning-purple',
  orange: 'bg-learning-peach/40 text-learning-orange',
  pink: 'bg-learning-mauve/30 text-pink-600',
}

type SortOption = 'newest' | 'oldest' | 'az' | 'za'

export default function ActivitiesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [filters, setFilters] = useState({
    unlisted: true,
    public: true,
    activities: true,
    library: true,
  })

  const filteredActivities = activities
    .filter((activity) => {
      const matchesSearch =
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesVisibility =
        (filters.unlisted && activity.visibility === 'unlisted') ||
        (filters.public && activity.visibility === 'public') ||
        (filters.library && activity.visibility === 'school-library')
      return matchesSearch && matchesVisibility
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'az': return a.title.localeCompare(b.title)
        case 'za': return b.title.localeCompare(a.title)
        default: return 0
      }
    })

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  return (
    <div className="flex h-full flex-col md:flex-row">
      {/* Mobile search/filter bar */}
      <div className="md:hidden p-4 border-b border-border flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search activities"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button
          className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground flex-shrink-0"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
        >
          <ArrowUpDown className="size-[18px]" />
        </button>
        <a href="#" className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 no-underline">
          <Plus className="size-[18px]" />
        </a>
      </div>

      {/* Mobile filters dropdown */}
      {mobileFiltersOpen && (
        <div className="md:hidden p-4 border-b border-border bg-card/50">
          <div className="flex flex-wrap gap-2 mb-3">
            {(['newest', 'oldest', 'az', 'za'] as SortOption[]).map((option) => (
              <button
                key={option}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium border border-border cursor-pointer transition-all',
                  sortBy === option ? 'bg-foreground text-background border-foreground' : 'bg-card text-muted-foreground'
                )}
                onClick={() => setSortBy(option)}
              >
                {option === 'newest' ? 'Newest' : option === 'oldest' ? 'Oldest' : option.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { key: 'unlisted' as const, label: 'Unlisted' },
              { key: 'public' as const, label: 'Public' },
              { key: 'activities' as const, label: 'Activities' },
              { key: 'library' as const, label: 'Library' },
            ].map((filter) => (
              <label key={filter.key} className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters[filter.key]}
                  onChange={() => toggleFilter(filter.key)}
                  className="w-3.5 h-3.5 rounded border-border accent-primary cursor-pointer"
                />
                {filter.label}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Left Sidebar (desktop) */}
      <div className="w-[260px] flex-shrink-0 border-r border-border p-4 hidden md:block overflow-y-auto">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="size-[18px] text-primary" />
          </div>
          <span className="text-sm font-semibold text-foreground">My activities</span>
        </div>

        {/* Search with sort */}
        <div className="relative mb-4">
          <div className="flex items-center gap-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search activities"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="relative">
              <button
                className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground"
                onClick={() => setShowSortMenu(!showSortMenu)}
              >
                <ArrowUpDown className="size-[18px]" />
              </button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-10 w-32 overflow-hidden">
                  {(['newest', 'oldest', 'az', 'za'] as SortOption[]).map((option) => (
                    <div
                      key={option}
                      className={cn(
                        'px-3 py-2 text-sm cursor-pointer transition-colors hover:bg-accent/10',
                        sortBy === option && 'bg-accent/20 font-medium'
                      )}
                      onClick={() => {
                        setSortBy(option)
                        setShowSortMenu(false)
                      }}
                    >
                      {option === 'newest' && 'Newest'}
                      {option === 'oldest' && 'Oldest'}
                      {option === 'az' && 'A-Z'}
                      {option === 'za' && 'Z-A'}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col gap-1 mb-4">
          <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-primary font-medium no-underline rounded-lg transition-colors hover:bg-accent/10">
            <Plus className="size-4" /> Create a new activity
          </a>
          <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-primary font-medium no-underline rounded-lg transition-colors hover:bg-accent/10">
            <FolderPlus className="size-4" /> Create a new folder
          </a>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-2">
          {[
            { key: 'unlisted' as const, label: 'Unlisted' },
            { key: 'public' as const, label: 'Public' },
            { key: 'activities' as const, label: 'Activities' },
            { key: 'library' as const, label: 'Library' },
          ].map((filter) => (
            <label key={filter.key} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={filters[filter.key]}
                onChange={() => toggleFilter(filter.key)}
                className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
              />
              {filter.label}
            </label>
          ))}
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 max-w-[1000px]">
          {filteredActivities.map((activity) => (
            <Card key={activity.id} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0', activityColorMap[activity.color])}>
                    {activity.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2">{activity.title}</h3>
                  </div>
                  {activity.pinned && <Pin className="size-3.5 text-muted-foreground flex-shrink-0" />}
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {activity.description}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-foreground text-background flex items-center justify-center text-[9px] font-semibold">
                      {activity.creatorInitials}
                    </div>
                    <span>{activity.creator} · {activity.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="size-3.5" />
                    {activity.sessions}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
