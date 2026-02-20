'use client'

import { useState } from 'react'
import {
  MessageCircle,
  LayoutGrid,
  CalendarDays,
  BarChart3,
  Plus,
  Paperclip,
  Camera,
  Mic,
  ArrowUp,
  Table2,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  BookMarked,
  Calculator,
  Bot,
  Lightbulb,
  TrendingUp,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const editorTabs = [
  { id: 'brainstorms', icon: MessageCircle, label: 'Brainstorms' },
  { id: 'activities', icon: LayoutGrid, label: 'Activities' },
  { id: 'events', icon: CalendarDays, label: 'Events' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
]

const quickChips = [
  { icon: BookOpen, label: 'Lesson plan' },
  { icon: Table2, label: 'Rubric' },
  { icon: FileText, label: 'Worksheet' },
  { iconText: 'A-', label: 'Simplify text' },
]

const recentItems = [
  { icon: Table2, type: 'Activity', title: 'Grading Rubric', time: '4 days ago', color: 'peach' as const },
  { icon: BookMarked, type: 'Activity', title: 'French Independence Lesson', time: '6 days ago', color: 'blue' as const },
  { icon: MessageCircle, type: 'Brainstorm', title: 'Physics curriculum questions', time: '2 weeks ago', color: 'green' as const },
  { icon: Calculator, type: 'Activity', title: 'Algebra Quiz Results', time: '2 hours ago', color: 'purple' as const },
]

const professionalDev = [
  { icon: Bot, title: 'Introduction to Flint AI', desc: "Learn the basics of using Flint's AI assistant", color: 'blue' as const },
  { icon: Lightbulb, title: 'AI-Powered Lesson Planning', desc: 'Create engaging lessons with AI assistance', color: 'green' as const },
  { icon: TrendingUp, title: 'Student Progress Analytics', desc: 'Using data insights to support student success', color: 'purple' as const },
]

const colorMap = {
  peach: 'bg-learning-peach/60 text-learning-orange',
  blue: 'bg-learning-blue/60 text-learning-blue-text',
  green: 'bg-learning-green/60 text-learning-green-text',
  purple: 'bg-learning-mauve/60 text-learning-purple',
}

const pdColorMap = {
  blue: 'bg-learning-blue/40 text-learning-blue-text',
  green: 'bg-learning-green/40 text-learning-green-text',
  purple: 'bg-learning-mauve/40 text-learning-purple',
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('brainstorms')
  const [inputValue, setInputValue] = useState('')

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  // Calendar data
  const today = new Date()
  const currentMonth = today.toLocaleString('default', { month: 'long' })
  const currentYear = today.getFullYear()
  const currentDay = today.getDate()
  const daysInMonth = new Date(currentYear, today.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, today.getMonth(), 1).getDay()

  const calendarDays: (number | null)[] = []
  for (let i = 0; i < firstDayOfMonth; i++) calendarDays.push(null)
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i)

  return (
    <div className="py-6 px-4 md:py-8 md:px-6 max-w-[1200px] mx-auto">
      <div className="max-w-[760px] mx-auto">
        {/* Greeting */}
        <h1 className="font-display text-2xl md:text-[32px] font-bold text-foreground mb-6">
          {getGreeting()}, Kurt
        </h1>

        {/* Editor Card with Tabs */}
        <div className="mb-4">
          <div className="flex border-b border-border overflow-x-auto">
            {editorTabs.map((tab) => (
              <button
                key={tab.id}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-muted-foreground bg-transparent border-none cursor-pointer relative transition-colors',
                  'hover:text-foreground',
                  activeTab === tab.id && 'text-foreground',
                  activeTab === tab.id && 'after:absolute after:bottom-[-1px] after:left-1/2 after:w-[calc(100%-24px)] after:h-0.5 after:bg-primary after:rounded-t after:-translate-x-1/2'
                )}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon className="size-4" />
                {tab.label}
              </button>
            ))}
          </div>
          <Card className="rounded-t-none border-t-0 py-0 gap-0">
            <div
              className="px-6 py-5 min-h-[100px] text-base leading-relaxed text-foreground outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:pointer-events-none"
              contentEditable
              data-placeholder="What would you like to work on today?"
              onInput={(e) => setInputValue(e.currentTarget.textContent || '')}
            />
            <div className="flex justify-between items-center px-4 py-2 border-t border-border bg-muted/30">
              <div className="flex gap-0.5">
                <button className="w-[34px] h-[34px] rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <Plus className="size-[18px]" />
                </button>
                <button className="w-[34px] h-[34px] rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <Paperclip className="size-[18px]" />
                </button>
                <button className="w-[34px] h-[34px] rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <Camera className="size-[18px]" />
                </button>
                <button className="w-[34px] h-[34px] rounded-lg flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <Mic className="size-[18px]" />
                </button>
              </div>
              <button className="w-[34px] h-[34px] rounded-full flex items-center justify-center border-none bg-primary text-primary-foreground cursor-pointer transition-all hover:bg-primary/90">
                <ArrowUp className="size-[18px]" />
              </button>
            </div>
          </Card>
        </div>

        {/* Quick Action Chips */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {quickChips.map((chip) => (
            <a
              key={chip.label}
              href="#"
              className="flex items-center gap-1.5 px-4 py-2 bg-card border border-border rounded-full text-[13px] font-medium text-muted-foreground no-underline transition-all hover:border-primary hover:scale-105 active:border-2"
            >
              {'iconText' in chip ? (
                <span className="text-sm font-semibold">{chip.iconText}</span>
              ) : (
                <chip.icon className="size-4" />
              )}
              {chip.label}
            </a>
          ))}
        </div>

        {/* Recent & Calendar Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Recent Section */}
          <div>
            <div className="flex items-baseline gap-2.5 mb-3.5">
              <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
                Recent
              </span>
              <a href="#" className="text-xs text-primary font-medium no-underline hover:underline">
                See all
              </a>
            </div>
            <div className="flex flex-col gap-1">
              {recentItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-2.5 px-3 rounded-lg cursor-pointer transition-all hover:bg-accent/10"
                >
                  <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', colorMap[item.color])}>
                    <item.icon className="size-[18px]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{item.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.type} · {item.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar Section */}
          <Card className="p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[15px] font-semibold text-foreground">
                {currentMonth} {currentYear}
              </span>
              <div className="flex gap-1">
                <button className="w-7 h-7 rounded-md flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <ChevronLeft className="size-4" />
                </button>
                <button className="w-7 h-7 rounded-md flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-accent/10 hover:text-foreground">
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center">
              {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map((d) => (
                <div key={d} className="text-[11px] font-semibold text-muted-foreground py-2">
                  {d}
                </div>
              ))}
              {calendarDays.map((day, i) => (
                <div
                  key={i}
                  className={cn(
                    'text-[13px] text-muted-foreground py-2 rounded-md cursor-pointer transition-all hover:bg-accent/10',
                    day === currentDay && 'bg-foreground text-background font-semibold',
                    day === 20 && day !== currentDay && 'text-primary font-semibold'
                  )}
                >
                  {day}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Professional Development Section */}
        <div className="mt-8 w-full">
          <div className="flex items-baseline gap-2.5 mb-3.5">
            <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
              Professional Development
            </span>
            <a href="#" className="text-xs text-primary font-medium no-underline hover:underline">
              See all
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {professionalDev.map((item, i) => (
              <Card key={i} className="p-5 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', pdColorMap[item.color])}>
                  <item.icon className="size-5" />
                </div>
                <div className="text-sm font-semibold text-foreground mb-1">{item.title}</div>
                <div className="text-[13px] text-muted-foreground leading-[1.4]">{item.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
