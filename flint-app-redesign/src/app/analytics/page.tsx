'use client'

import { useState } from 'react'
import { Search, Calendar, Users, ChevronRight, AlertTriangle, TrendingUp, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const groups = [
  { name: '11th Grade Physics', count: 24 },
  { name: 'AP English', count: 18 },
  { name: 'Algebra', count: 30 },
  { name: 'All Students', count: 120 },
]

const members = [
  { name: 'Alice Chen', initials: 'AC', role: 'Student' },
  { name: 'Ben Park', initials: 'BP', role: 'Student' },
  { name: 'Carlos Garcia', initials: 'CG', role: 'Student' },
  { name: 'Diana Ross', initials: 'DR', role: 'Student' },
  { name: 'Emma Wilson', initials: 'EW', role: 'Student' },
  { name: 'Frank Liu', initials: 'FL', role: 'Student' },
  { name: 'Grace Kim', initials: 'GK', role: 'Student' },
  { name: 'Henry Zhang', initials: 'HZ', role: 'Student' },
]

const strengths = [
  { name: 'Alice Chen', initials: 'AC', strength: 'Excellent analytical thinking', color: 'bg-learning-blue/40 text-learning-blue-text' },
  { name: 'Diana Ross', initials: 'DR', strength: 'Strong problem-solving skills', color: 'bg-learning-green/40 text-learning-green-text' },
  { name: 'Emma Wilson', initials: 'EW', strength: 'Creative approach to experiments', color: 'bg-learning-peach/40 text-learning-orange' },
]

export default function AnalyticsPage() {
  const [selectedGroup, setSelectedGroup] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [dateRange, setDateRange] = useState('This month')

  return (
    <div className="flex h-full flex-col lg:flex-row">
      {/* Mobile header controls */}
      <div className="lg:hidden p-4 border-b border-border flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[150px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer transition-all hover:bg-accent/10">
          <Calendar className="size-4 text-muted-foreground" />
          <span className="max-sm:hidden">{dateRange}</span>
        </button>
        <div className="w-full flex gap-1.5 overflow-x-auto py-1">
          {groups.map((group, i) => (
            <button
              key={i}
              className={cn(
                'px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap border border-border cursor-pointer transition-all',
                selectedGroup === i ? 'bg-foreground text-background border-foreground' : 'bg-card text-muted-foreground'
              )}
              onClick={() => setSelectedGroup(i)}
            >
              {group.name}
            </button>
          ))}
        </div>
      </div>

      {/* Left Sidebar (desktop) */}
      <div className="w-[280px] flex-shrink-0 border-r border-border p-4 hidden lg:flex flex-col overflow-y-auto">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Date Range */}
        <div className="mb-6">
          <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2 block">
            Date Range
          </label>
          <button className="w-full flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer transition-all hover:bg-accent/10">
            <Calendar className="size-4 text-muted-foreground" />
            <span>{dateRange}</span>
          </button>
        </div>

        {/* Groups */}
        <div className="mb-6">
          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2">
            Groups
          </div>
          <div className="flex flex-col gap-1">
            {groups.map((group, i) => (
              <div
                key={i}
                className={cn(
                  'flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors',
                  'hover:bg-accent/10',
                  selectedGroup === i && 'bg-accent/20 font-medium'
                )}
                onClick={() => setSelectedGroup(i)}
              >
                <span className="text-foreground">{group.name}</span>
                <Badge variant="secondary" className="text-[11px]">{group.count}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Members */}
        <div>
          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2">
            Members
          </div>
          <div className="flex flex-col gap-1">
            {members.map((member, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors hover:bg-accent/10"
              >
                <div className="w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-[9px] font-semibold flex-shrink-0">
                  {member.initials}
                </div>
                <span className="text-foreground truncate">{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-[900px] mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <span className="text-sm text-muted-foreground">{groups[selectedGroup].name}</span>
          </div>

          {/* Students' Strengths */}
          <div className="mb-8">
            <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-4">
              Students&apos; Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {strengths.map((s, i) => (
                <Card key={i} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-semibold', s.color)}>
                        {s.initials}
                      </div>
                      <span className="text-sm font-medium text-foreground">{s.name}</span>
                    </div>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">{s.strength}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Inappropriate Messages */}
          <div className="mb-8">
            <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-4">
              Inappropriate Messages
            </h2>
            <Card className="border-dashed">
              <CardContent className="py-10 flex flex-col items-center justify-center text-center">
                <AlertTriangle className="size-10 text-muted-foreground/40 mb-3" />
                <div className="text-sm font-medium text-foreground mb-1">No inappropriate messages</div>
                <div className="text-xs text-muted-foreground">All student communications are within guidelines.</div>
              </CardContent>
            </Card>
          </div>

          {/* Metrics */}
          <div>
            <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-4">
              Metrics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="size-4 text-primary" /> Total Members
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-foreground mb-1">{groups[selectedGroup].count}</div>
                      <div className="text-xs text-muted-foreground">active members</div>
                      <div className="flex gap-4 mt-4">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                          <span className="text-muted-foreground">Students</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="w-2.5 h-2.5 rounded-full bg-learning-blue" />
                          <span className="text-muted-foreground">Teachers</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <BarChart3 className="size-4 text-primary" /> Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center">
                    <div className="text-center">
                      <div className="flex gap-6 mb-4">
                        <div>
                          <div className="text-2xl font-bold text-foreground">156</div>
                          <div className="text-xs text-muted-foreground">Sessions</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">42</div>
                          <div className="text-xs text-muted-foreground">Brainstorms</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">1.2k</div>
                          <div className="text-xs text-muted-foreground">Messages</div>
                        </div>
                      </div>
                      <div className="flex gap-4 justify-center">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="w-2.5 h-2.5 rounded-full bg-learning-green" />
                          <span className="text-muted-foreground">Activities</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="w-2.5 h-2.5 rounded-full bg-learning-mauve" />
                          <span className="text-muted-foreground">Brainstorms</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
