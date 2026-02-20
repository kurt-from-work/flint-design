'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Search, Plus, Pin, Users, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Activity {
  id: string
  emoji: string
  title: string
  description: string
  sessions: number
  pinned?: boolean
  color: string
}

const classData: Record<string, { name: string; emoji: string; members: number; activities: Activity[] }> = {
  '11th-grade-physics': {
    name: '11th Grade Physics',
    emoji: '⚛️',
    members: 24,
    activities: [
      { id: '1', emoji: '🧙', title: 'Physics Wizard', description: 'Interactive physics problem solver with step-by-step explanations', sessions: 12, pinned: true, color: 'bg-learning-blue/40' },
      { id: '2', emoji: '📋', title: 'Interactive Lesson Planner', description: 'AI-assisted lesson planning for physics curriculum', sessions: 8, color: 'bg-learning-green/40' },
      { id: '3', emoji: '📈', title: 'Graphing Guide', description: 'Practice plotting and interpreting physics graphs', sessions: 5, color: 'bg-learning-peach/40' },
      { id: '4', emoji: '💨', title: 'Air Resistance Dialogue', description: 'Explore air resistance concepts through Socratic dialogue', sessions: 3, color: 'bg-learning-mauve/40' },
      { id: '5', emoji: '💨', title: 'Air Resistance Lab Prep', description: 'Prepare for the air resistance laboratory experiment', sessions: 2, color: 'bg-learning-blue/40' },
    ],
  },
}

const defaultClass = {
  name: 'Class',
  emoji: '📚',
  members: 20,
  activities: [],
}

export default function ClassDetailPage() {
  const params = useParams()
  const classId = params.id as string
  const cls = classData[classId] || defaultClass
  const [activeTab, setActiveTab] = useState<'activities' | 'gradebook'>('activities')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredActivities = cls.activities.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto">
      {/* Class Header */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{cls.emoji}</span>
            <h1 className="text-2xl font-bold text-foreground">{cls.name}</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <span>Created by Kurt Jeske</span>
            <span className="flex items-center gap-1">
              <Users className="size-3.5" /> {cls.members} members
            </span>
          </div>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 border-0 dark:bg-emerald-900/30 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1" />
            Live
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-border mb-6">
        {(['activities', 'gradebook'] as const).map((tab) => (
          <button
            key={tab}
            className={cn(
              'px-5 py-3 text-sm font-medium text-muted-foreground bg-transparent border-none cursor-pointer relative transition-colors capitalize',
              'hover:text-foreground',
              activeTab === tab && 'text-foreground',
              activeTab === tab && 'after:absolute after:bottom-[-1px] after:left-1/2 after:w-[calc(100%-24px)] after:h-0.5 after:bg-primary after:rounded-t after:-translate-x-1/2'
            )}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'activities' && (
        <>
          {/* Search */}
          <div className="relative mb-6 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Create Card */}
            <Card className="border-dashed border-2 border-muted-foreground/30 cursor-pointer transition-all hover:border-primary hover:bg-accent/10 flex items-center justify-center min-h-[200px]">
              <CardContent className="flex flex-col items-center gap-3 text-center p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Plus className="size-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Create new activity</div>
                  <div className="text-xs text-muted-foreground mt-1">Start from scratch or use AI</div>
                </div>
              </CardContent>
            </Card>

            {filteredActivities.map((activity) => (
              <Card key={activity.id} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-xl', activity.color)}>
                      {activity.emoji}
                    </div>
                    {activity.pinned && <Pin className="size-3.5 text-muted-foreground" />}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{activity.title}</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                    {activity.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="size-3.5" />
                    {activity.sessions} sessions
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {activeTab === 'gradebook' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Sparkles className="size-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Gradebook</h3>
          <p className="text-sm text-muted-foreground">
            Student grades and performance data will appear here.
          </p>
        </div>
      )}
    </div>
  )
}
