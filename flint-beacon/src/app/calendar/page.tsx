'use client'

import { useState, useMemo } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Filter,
  List,
  Grid3X3,
  Plus,
  AlertCircle,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { mockClasses, studentClassIds } from '@/common/constants'

/* ── Calendar helpers ── */
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

/* ── Mock calendar events (assignments, due dates, labs, school events) ── */
const mockCalendarEvents = [
  // ── Science Labs (weekly recurring) ──
  { id: 'ev-1', title: 'Honors Chemistry Lab', type: 'class' as const, date: '2026-02-23', classIds: ['honors-chemistry-10'], time: '9:00 AM', urgent: false },
  { id: 'ev-2', title: 'Honors Chemistry Lab', type: 'class' as const, date: '2026-02-25', classIds: ['honors-chemistry-10'], time: '9:00 AM', urgent: false },
  { id: 'ev-3', title: 'AP Chemistry Lab', type: 'class' as const, date: '2026-02-24', classIds: ['ap-chemistry-11'], time: '10:30 AM', urgent: false },
  { id: 'ev-4', title: 'AP Chemistry Lab', type: 'class' as const, date: '2026-02-26', classIds: ['ap-chemistry-11'], time: '10:30 AM', urgent: false },
  { id: 'ev-5', title: 'Honors Biology Lab', type: 'class' as const, date: '2026-03-02', classIds: ['honors-biology-10'], time: '1:00 PM', urgent: false },
  { id: 'ev-6', title: 'Honors Biology Lab', type: 'class' as const, date: '2026-03-04', classIds: ['honors-biology-10'], time: '1:00 PM', urgent: false },
  { id: 'ev-7', title: 'Biology Lab', type: 'class' as const, date: '2026-03-03', classIds: ['biology-9'], time: '2:30 PM', urgent: false },
  { id: 'ev-8', title: 'Biology Lab', type: 'class' as const, date: '2026-03-05', classIds: ['biology-9'], time: '2:30 PM', urgent: false },

  // ── Assessments & Due Dates ──
  { id: 'ev-9', title: 'Periodic Table Trends Quiz Due', type: 'due-date' as const, date: '2026-02-25', classIds: ['honors-chemistry-10'], time: '11:59 PM', urgent: true },
  { id: 'ev-10', title: 'Stoichiometry Problem Set Due', type: 'due-date' as const, date: '2026-02-26', classIds: ['honors-chemistry-10', 'ap-chemistry-11'], time: '11:59 PM', urgent: true },
  { id: 'ev-11', title: 'Cell Division Lab Report Due', type: 'due-date' as const, date: '2026-02-24', classIds: ['honors-biology-10'], time: '3:00 PM', urgent: true },
  { id: 'ev-12', title: 'Photosynthesis vs Respiration Due', type: 'due-date' as const, date: '2026-02-27', classIds: ['biology-9', 'honors-biology-10'], time: '11:59 PM', urgent: false },
  { id: 'ev-13', title: 'Acid-Base Titration Lab Due', type: 'due-date' as const, date: '2026-02-28', classIds: ['ap-chemistry-11', 'ap-chemistry-12'], time: '11:59 PM', urgent: false },
  { id: 'ev-14', title: 'Midterm Exam — Chemistry', type: 'assessment' as const, date: '2026-03-05', classIds: ['honors-chemistry-10', 'ap-chemistry-11'], time: '8:00 AM', urgent: false },
  { id: 'ev-15', title: 'Midterm Exam — Biology', type: 'assessment' as const, date: '2026-03-06', classIds: ['honors-biology-10', 'ap-biology-11'], time: '8:00 AM', urgent: false },
  { id: 'ev-16', title: 'Ecosystem Analysis Project Due', type: 'due-date' as const, date: '2026-03-03', classIds: ['honors-biology-10'], time: '11:59 PM', urgent: false },

  // ── School Events ──
  { id: 'ev-17', title: 'Faculty Meeting', type: 'event' as const, date: '2026-02-24', classIds: ['all'], time: '3:30 PM', urgent: false },
  { id: 'ev-18', title: 'Science Department Meeting', type: 'event' as const, date: '2026-02-26', classIds: ['honors-chemistry-10', 'ap-chemistry-11', 'ap-chemistry-12', 'biology-9', 'honors-biology-10', 'ap-biology-11', 'ap-biology-12'], time: '4:00 PM', urgent: false },
  { id: 'ev-19', title: 'College Visit: Yale University', type: 'event' as const, date: '2026-03-08', classIds: ['all'], time: '10:00 AM', urgent: false },
  { id: 'ev-20', title: 'Spring Science Fair', type: 'event' as const, date: '2026-03-15', classIds: ['all'], time: '9:00 AM', urgent: false },
  { id: 'ev-21', title: 'Parent-Teacher Conference', type: 'event' as const, date: '2026-03-20', classIds: ['all'], time: '4:00 PM', urgent: false },
  { id: 'ev-22', title: 'Honor Roll Assembly', type: 'event' as const, date: '2026-03-01', classIds: ['all'], time: '10:00 AM', urgent: false },
  { id: 'ev-23', title: 'SAT Prep Workshop', type: 'event' as const, date: '2026-03-10', classIds: ['all'], time: '3:00 PM', urgent: false },
  { id: 'ev-24', title: 'Spring Break Begins', type: 'event' as const, date: '2026-03-22', classIds: ['all'], time: '12:00 PM', urgent: false },

  // ── Other Teacher Events (visible to Paris) ──
  { id: 'ev-25', title: 'AP English: Rhetorical Analysis Due', type: 'due-date' as const, date: '2026-02-24', classIds: ['ap-english-10'], time: '11:59 PM', urgent: true },
  { id: 'ev-26', title: 'World History Debate', type: 'assessment' as const, date: '2026-02-27', classIds: ['world-history-10'], time: '10:00 AM', urgent: false },
  { id: 'ev-27', title: 'Precalculus Midterm', type: 'assessment' as const, date: '2026-03-04', classIds: ['precalculus-honors-10'], time: '8:00 AM', urgent: false },
  { id: 'ev-28', title: 'AP English: Great Gatsby Essay Due', type: 'due-date' as const, date: '2026-03-07', classIds: ['ap-english-10'], time: '11:59 PM', urgent: false },
  { id: 'ev-29', title: 'World History Museum Trip', type: 'event' as const, date: '2026-03-12', classIds: ['world-history-10'], time: '8:30 AM', urgent: false },
  { id: 'ev-30', title: 'Math Competition — Regional', type: 'event' as const, date: '2026-03-14', classIds: ['precalculus-honors-10'], time: '9:00 AM', urgent: false },
  { id: 'ev-31', title: 'AP English Poetry Unit Starts', type: 'class' as const, date: '2026-03-09', classIds: ['ap-english-10'], time: '9:30 AM', urgent: false },
  { id: 'ev-32', title: 'World History: WWII Documentary', type: 'event' as const, date: '2026-02-28', classIds: ['world-history-10'], time: '1:00 PM', urgent: false },
]

function getEventColor(type: string) {
  switch (type) {
    case 'due-date': return 'bg-primary/15 text-primary border-primary/30'
    case 'assessment': return 'bg-destructive/10 text-destructive border-destructive/30'
    case 'class': return 'bg-ui-green/10 text-ui-green border-ui-green/30'
    case 'event': return 'bg-ui-orange/10 text-ui-orange border-ui-orange/30'
    default: return 'bg-secondary text-muted-foreground border-border'
  }
}

function getEventDot(type: string) {
  switch (type) {
    case 'due-date': return 'bg-primary'
    case 'assessment': return 'bg-destructive'
    case 'class': return 'bg-ui-green'
    case 'event': return 'bg-ui-orange'
    default: return 'bg-muted-foreground'
  }
}

export default function CalendarPage() {
  const { isStudent } = useRole()
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [filterClassIds, setFilterClassIds] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar')

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  // Pre-filter for student role: only events with at least one of their classes, or school-wide ('all')
  const baseEvents = isStudent
    ? mockCalendarEvents.filter((ev) =>
        ev.classIds.includes('all') || ev.classIds.some((cid) => studentClassIds.includes(cid))
      )
    : mockCalendarEvents

  // Available classes for filter chips
  const availableClasses = isStudent
    ? mockClasses.filter((cls) => studentClassIds.includes(cls.id))
    : mockClasses

  // Filter events
  const filteredEvents = useMemo(() => {
    return baseEvents.filter((ev) => {
      if (filterClassIds.length > 0 && !ev.classIds.includes('all') && !ev.classIds.some((cid) => filterClassIds.includes(cid))) return false
      return true
    })
  }, [filterClassIds, baseEvents])

  // Events for current month
  const monthEvents = useMemo(() => {
    const monthStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`
    return filteredEvents.filter((ev) => ev.date.startsWith(monthStr))
  }, [filteredEvents, currentMonth, currentYear])

  // Events for selected date
  const selectedDateEvents = useMemo(() => {
    if (!selectedDate) return []
    return filteredEvents.filter((ev) => ev.date === selectedDate)
  }, [filteredEvents, selectedDate])

  // Events grouped by date for list view
  const upcomingEvents = useMemo(() => {
    return filteredEvents
      .filter((ev) => ev.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [filteredEvents, todayStr])

  function getEventsForDay(day: number) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return filteredEvents.filter((ev) => ev.date === dateStr)
  }

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const toggleClassFilter = (classId: string) => {
    setFilterClassIds((prev) =>
      prev.includes(classId) ? prev.filter((id) => id !== classId) : [...prev, classId]
    )
  }

  return (
    <>
      <PageHeader
        title="Calendar"
        subtitle={isStudent ? "Your assignments and upcoming events." : "View all assignments, assessments, and events across your classes."}
        actions={!isStudent ? (
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            Add event
          </button>
        ) : undefined}
      />
      <ContentArea>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* ═══ Main Calendar Area ═══ */}
          <div className="space-y-4">
            {/* Toolbar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={prevMonth} className="w-8 h-8 rounded-lg flex items-center justify-center border border-border bg-card text-foreground cursor-pointer transition-all hover:bg-secondary" aria-label="Previous month">
                  <ChevronLeft className="size-4" />
                </button>
                <h2 className="text-lg font-semibold text-foreground min-w-[180px] text-center">
                  {MONTHS[currentMonth]} {currentYear}
                </h2>
                <button onClick={nextMonth} className="w-8 h-8 rounded-lg flex items-center justify-center border border-border bg-card text-foreground cursor-pointer transition-all hover:bg-secondary" aria-label="Next month">
                  <ChevronRight className="size-4" />
                </button>
                <button
                  onClick={() => { setCurrentMonth(today.getMonth()); setCurrentYear(today.getFullYear()) }}
                  className="px-2.5 py-1 rounded-md text-xs font-medium text-primary bg-primary/10 border-none cursor-pointer transition-colors hover:bg-primary/20 ml-2"
                >
                  Today
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('calendar')}
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer transition-all',
                    viewMode === 'calendar' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-muted-foreground border-border hover:bg-secondary'
                  )}
                  aria-label="Calendar view"
                >
                  <Grid3X3 className="size-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer transition-all',
                    viewMode === 'list' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-muted-foreground border-border hover:bg-secondary'
                  )}
                  aria-label="List view"
                >
                  <List className="size-4" />
                </button>
              </div>
            </div>

            {/* Class filter chips */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="size-3.5 text-muted-foreground" />
              <button
                onClick={() => setFilterClassIds([])}
                className={cn(
                  'px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all',
                  filterClassIds.length === 0
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-card text-foreground border-border hover:bg-secondary'
                )}
              >
                All classes
              </button>
              {availableClasses.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => toggleClassFilter(cls.id)}
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all',
                    filterClassIds.includes(cls.id)
                      ? 'text-white border-transparent'
                      : 'bg-card text-foreground border-border hover:bg-secondary'
                  )}
                  style={filterClassIds.includes(cls.id) ? { backgroundColor: cls.color } : undefined}
                >
                  <span>{cls.emoji}</span>
                  {cls.name}
                </button>
              ))}
            </div>

            {viewMode === 'calendar' ? (
              /* ═══ Calendar Grid ═══ */
              <div className="rounded-xl border border-border overflow-hidden">
                {/* Day headers */}
                <div className="grid grid-cols-7 bg-secondary/50">
                  {DAYS.map((day) => (
                    <div key={day} className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] py-2.5 border-r border-border last:border-r-0">
                      {day}
                    </div>
                  ))}
                </div>
                {/* Calendar days */}
                <div className="grid grid-cols-7">
                  {/* Empty cells before first day */}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="min-h-[100px] p-1.5 border-r border-b border-border last:border-r-0 bg-secondary/20" />
                  ))}
                  {/* Day cells */}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1
                    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                    const dayEvents = getEventsForDay(day)
                    const isToday = dateStr === todayStr
                    const isSelected = dateStr === selectedDate

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
                        className={cn(
                          'min-h-[100px] p-1.5 border-r border-b border-border last:border-r-0 text-left cursor-pointer transition-all bg-card hover:bg-secondary/30',
                          isSelected && 'ring-2 ring-primary ring-inset bg-primary/5',
                          (firstDay + i) % 7 === 0 && 'bg-secondary/10',
                          (firstDay + i) % 7 === 6 && 'bg-secondary/10',
                        )}
                      >
                        <span className={cn(
                          'inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium mb-1',
                          isToday ? 'bg-primary text-primary-foreground' : 'text-foreground'
                        )}>
                          {day}
                        </span>
                        <div className="space-y-0.5">
                          {dayEvents.slice(0, 3).map((ev) => {
                            const cls = mockClasses.find((c) => ev.classIds.includes(c.id))
                            return (
                              <div
                                key={ev.id}
                                className={cn(
                                  'text-[11px] font-medium px-1 py-0.5 rounded truncate border-l-2',
                                  getEventColor(ev.type)
                                )}
                                title={ev.title}
                              >
                                {cls ? `${cls.emoji} ` : ''}{ev.title.slice(0, 20)}{ev.title.length > 20 ? '...' : ''}
                              </div>
                            )
                          })}
                          {dayEvents.length > 3 && (
                            <span className="text-[11px] text-muted-foreground">+{dayEvents.length - 3} more</span>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              /* ═══ List View ═══ */
              <div className="space-y-3">
                {upcomingEvents.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border p-12 text-center">
                    <CalendarDays className="size-8 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">No upcoming events matching your filters.</p>
                  </div>
                ) : (
                  upcomingEvents.map((ev) => {
                    const cls = mockClasses.find((c) => ev.classIds.includes(c.id))
                    return (
                      <Card key={ev.id} className="p-4 gap-2 transition-all hover:border-muted-foreground">
                        <div className="flex items-start gap-3">
                          <div className={cn('w-1 h-10 rounded-full flex-shrink-0', getEventDot(ev.type))} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-sm font-semibold text-foreground">{ev.title}</h3>
                              {ev.urgent && (
                                <AlertCircle className="size-3.5 text-destructive" />
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CalendarDays className="size-3" />
                                {new Date(ev.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                              </span>
                              {ev.time && (
                                <span className="flex items-center gap-1">
                                  <Clock className="size-3" />
                                  {ev.time}
                                </span>
                              )}
                              {cls && (
                                <Badge variant="secondary" className="text-[11px]">
                                  {cls.emoji} {cls.name}
                                </Badge>
                              )}
                              {ev.classIds.length > 1 && !ev.classIds.includes('all') && (
                                <Badge variant="outline" className="text-[11px]">
                                  +{ev.classIds.length - 1} class{ev.classIds.length > 2 ? 'es' : ''}
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-[11px] capitalize">{ev.type.replace('-', ' ')}</Badge>
                            </div>
                          </div>
                        </div>
                      </Card>
                    )
                  })
                )}
              </div>
            )}
          </div>

          {/* ═══ Right Sidebar ═══ */}
          <div className="space-y-4">
            {/* Selected date detail */}
            <Card className="p-4 gap-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <CalendarDays className="size-4" />
                {selectedDate
                  ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
                  : 'Select a date'
                }
              </h3>
              {selectedDate && selectedDateEvents.length > 0 ? (
                <div className="space-y-2">
                  {selectedDateEvents.map((ev) => {
                    const cls = mockClasses.find((c) => ev.classIds.includes(c.id))
                    return (
                      <div key={ev.id} className={cn('p-2.5 rounded-lg border-l-2', getEventColor(ev.type))}>
                        <div className="text-xs font-semibold text-foreground mb-0.5">{ev.title}</div>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          {cls && <span>{cls.emoji} {cls.name}</span>}
                          {ev.time && <span>{ev.time}</span>}
                          <span className="capitalize">{ev.type.replace('-', ' ')}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : selectedDate ? (
                <p className="text-xs text-muted-foreground">No events on this date.</p>
              ) : (
                <p className="text-xs text-muted-foreground">Click a date on the calendar to see details.</p>
              )}
            </Card>

            {/* Upcoming due dates */}
            <Card className="p-4 gap-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Clock className="size-4 text-destructive" />
                Upcoming Due Dates
              </h3>
              <div className="space-y-2">
                {upcomingEvents
                  .filter((ev) => ev.type === 'due-date' || ev.type === 'assessment')
                  .slice(0, 5)
                  .map((ev) => {
                    const cls = mockClasses.find((c) => ev.classIds.includes(c.id))
                    const daysUntil = Math.ceil((new Date(ev.date).getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                    return (
                      <div key={ev.id} className="flex items-center gap-2">
                        <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', getEventDot(ev.type))} />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-foreground truncate">{ev.title}</div>
                          <div className="text-[11px] text-muted-foreground">{cls?.emoji} {cls?.name}</div>
                        </div>
                        <span className={cn(
                          'text-[11px] font-semibold flex-shrink-0',
                          daysUntil <= 2 ? 'text-destructive' : daysUntil <= 5 ? 'text-ui-orange' : 'text-muted-foreground'
                        )}>
                          {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil}d`}
                        </span>
                      </div>
                    )
                  })}
              </div>
            </Card>

            {/* Legend */}
            <Card className="p-4 gap-3">
              <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Legend</h3>
              <div className="space-y-1.5">
                {[
                  { label: 'Due Date', dot: 'bg-primary' },
                  { label: 'Assessment', dot: 'bg-destructive' },
                  { label: 'Class', dot: 'bg-ui-green' },
                  { label: 'Event', dot: 'bg-ui-orange' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className={cn('w-2.5 h-2.5 rounded-full', item.dot)} />
                    <span className="text-xs text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
