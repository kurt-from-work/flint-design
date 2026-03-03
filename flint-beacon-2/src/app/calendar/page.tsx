'use client'

import { useState } from 'react'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { mockCalendarEvents } from '@/common/mock-data'
import { cn } from '@/lib/utils'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 3, 1)) // April 2025
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prev = () => setCurrentDate(new Date(year, month - 1, 1))
  const next = () => setCurrentDate(new Date(year, month + 1, 1))
  const today = new Date()

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return mockCalendarEvents.filter((e) => e.date === dateStr)
  }

  const typeColors: Record<string, string> = {
    assignment: 'bg-status-blue',
    event: 'bg-status-green',
    meeting: 'bg-muted-foreground',
  }

  return (
    <>
      <PageHeader title="Calendar" description="Upcoming assignments, events, and meetings." />
      <ContentArea>
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">
            {MONTHS[month]} {year}
          </h2>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm" onClick={prev}>
              <IconChevronLeft className="size-4" stroke={1.75} />
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={next}>
              <IconChevronRight className="size-4" stroke={1.75} />
            </Button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 border-t border-l border-border">
          {days.map((day, i) => {
            const events = day ? getEventsForDay(day) : []
            const isToday = day && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day
            return (
              <div
                key={i}
                className={cn(
                  'min-h-[100px] p-2 border-r border-b border-border',
                  day ? 'bg-card' : 'bg-secondary/30'
                )}
              >
                {day && (
                  <>
                    <span className={cn(
                      'inline-flex items-center justify-center w-7 h-7 text-sm rounded-full mb-1',
                      isToday
                        ? 'bg-foreground text-background font-bold'
                        : 'text-foreground'
                    )}>
                      {day}
                    </span>
                    <div className="space-y-1">
                      {events.map((e) => (
                        <div key={e.id} className="flex items-center gap-1.5">
                          <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', typeColors[e.type] || 'bg-border')} />
                          <span className="text-[0.625rem] text-muted-foreground truncate leading-tight">{e.title}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-status-blue" /> Assignment
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-status-green" /> Event
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground" /> Meeting
          </span>
        </div>
      </ContentArea>
    </>
  )
}
