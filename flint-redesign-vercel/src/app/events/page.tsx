'use client'

import { useState } from 'react'
import { Plus, CalendarDays, List, MapPin, Clock, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface Event {
  id: string
  title: string
  description: string
  date: { month: string; day: string }
  time: string
  location: string
  attendees: number
  type: string
  color: 'orange' | 'blue' | 'green' | 'purple'
}

const events: Event[] = [
  {
    id: '1',
    title: 'AI in Education Workshop',
    description: 'Hands-on workshop exploring how to effectively integrate AI tools in K-12 classrooms.',
    date: { month: 'MAR', day: '15' },
    time: '9:00 AM - 12:00 PM',
    location: 'Room 204',
    attendees: 24,
    type: 'Workshop',
    color: 'orange',
  },
  {
    id: '2',
    title: 'Department Meeting',
    description: 'Monthly science department meeting to discuss curriculum updates and student progress.',
    date: { month: 'MAR', day: '18' },
    time: '3:30 PM - 4:30 PM',
    location: 'Conference Room B',
    attendees: 12,
    type: 'Meeting',
    color: 'blue',
  },
  {
    id: '3',
    title: 'Differentiated Instruction PD',
    description: 'Professional development session on differentiated instruction strategies for diverse learners.',
    date: { month: 'MAR', day: '22' },
    time: '1:00 PM - 3:00 PM',
    location: 'Library',
    attendees: 35,
    type: 'Professional Development',
    color: 'green',
  },
  {
    id: '4',
    title: 'Grade Submission Deadline',
    description: 'Final deadline for submitting Q3 grades into the system.',
    date: { month: 'MAR', day: '28' },
    time: 'End of Day',
    location: 'Online',
    attendees: 0,
    type: 'Deadline',
    color: 'purple',
  },
]

const dateColorMap = {
  orange: 'bg-learning-peach/60 text-learning-orange',
  blue: 'bg-learning-blue/60 text-learning-blue-text',
  green: 'bg-learning-green/60 text-learning-green-text',
  purple: 'bg-learning-mauve/60 text-learning-purple',
}

export default function EventsPage() {
  const [view, setView] = useState<'list' | 'calendar'>('list')

  return (
    <div className="p-6 md:p-8 max-w-[900px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-foreground">Events</h1>
          <Badge variant="secondary">{events.length}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex border border-border rounded-lg overflow-hidden">
            <button
              className={cn(
                'px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors border-none cursor-pointer',
                view === 'list' ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:bg-accent/10'
              )}
              onClick={() => setView('list')}
            >
              <List className="size-4" /> List
            </button>
            <button
              className={cn(
                'px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors border-none cursor-pointer',
                view === 'calendar' ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:bg-accent/10'
              )}
              onClick={() => setView('calendar')}
            >
              <CalendarDays className="size-4" /> Calendar
            </button>
          </div>
          <Button>
            <Plus className="size-[18px]" /> Add event
          </Button>
        </div>
      </div>

      {view === 'list' && (
        <div className="flex flex-col gap-4">
          {events.map((event) => (
            <Card key={event.id} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
              <CardContent className="p-5 flex gap-5">
                {/* Date Box */}
                <div className={cn('w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0', dateColorMap[event.color])}>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{event.date.month}</span>
                  <span className="text-2xl font-bold leading-none">{event.date.day}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{event.title}</h3>
                    <Badge variant="outline" className="text-[11px]">{event.type}</Badge>
                  </div>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mb-3">{event.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" /> {event.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5" /> {event.location}
                    </span>
                    {event.attendees > 0 && (
                      <span className="flex items-center gap-1">
                        <Users className="size-3.5" /> {event.attendees} attendees
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {view === 'calendar' && (
        <Card className="p-8 flex items-center justify-center min-h-[400px]">
          <div className="text-center text-muted-foreground">
            <CalendarDays className="size-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Calendar View</h3>
            <p className="text-sm">Calendar view coming soon.</p>
          </div>
        </Card>
      )}
    </div>
  )
}
