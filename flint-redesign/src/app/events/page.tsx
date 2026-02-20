'use client'

import { useState } from 'react'
import { IconCalendarEvent, IconPlus, IconClock, IconMapPin, IconUsers, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  attendees: number
  color: 'orange' | 'blue' | 'green' | 'purple'
  type: 'workshop' | 'meeting' | 'deadline' | 'event'
}

const events: Event[] = [
  {
    id: '1',
    title: 'AI in Education Workshop',
    description: 'Learn how to integrate AI tools into your classroom effectively',
    date: 'Feb 20, 2024',
    time: '2:00 PM - 4:00 PM',
    location: 'Room 204',
    attendees: 24,
    color: 'orange',
    type: 'workshop'
  },
  {
    id: '2',
    title: 'Department Meeting',
    description: 'Monthly science department meeting',
    date: 'Feb 22, 2024',
    time: '3:30 PM - 4:30 PM',
    location: 'Conference Room A',
    attendees: 12,
    color: 'blue',
    type: 'meeting'
  },
  {
    id: '3',
    title: 'Differentiated Instruction PD',
    description: 'Professional development on differentiated instruction strategies',
    date: 'Mar 5, 2024',
    time: '9:00 AM - 12:00 PM',
    location: 'Auditorium',
    attendees: 45,
    color: 'green',
    type: 'workshop'
  },
  {
    id: '4',
    title: 'Grade Submission Deadline',
    description: 'Q3 grades due',
    date: 'Mar 15, 2024',
    time: '11:59 PM',
    location: 'Online',
    attendees: 0,
    color: 'purple',
    type: 'deadline'
  }
]

export default function EventsPage() {
  const [view, setView] = useState<'list' | 'calendar'>('list')

  return (
    <div className="events-page">
      <div className="page-header">
        <div className="header-left">
          <h1>Events</h1>
          <span className="count">{events.length} upcoming</span>
        </div>
        <div className="header-right">
          <div className="view-toggle">
            <button
              className={view === 'list' ? 'active' : ''}
              onClick={() => setView('list')}
            >
              List
            </button>
            <button
              className={view === 'calendar' ? 'active' : ''}
              onClick={() => setView('calendar')}
            >
              Calendar
            </button>
          </div>
          <button className="btn-create">
            <IconPlus size={18} />
            Add event
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="events-list">
          {events.map((event) => (
            <div key={event.id} className={`event-card ${event.color}`}>
              <div className="event-date">
                <div className="date-box">
                  <span className="date-month">{event.date.split(' ')[0]}</span>
                  <span className="date-day">{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
              </div>
              <div className="event-content">
                <div className="event-type">{event.type}</div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>
                <div className="event-meta">
                  <span className="meta-item">
                    <IconClock size={14} />
                    {event.time}
                  </span>
                  <span className="meta-item">
                    <IconMapPin size={14} />
                    {event.location}
                  </span>
                  {event.attendees > 0 && (
                    <span className="meta-item">
                      <IconUsers size={14} />
                      {event.attendees} attending
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="calendar-view">
          <div className="calendar-header">
            <button className="nav-btn"><IconChevronLeft size={20} /></button>
            <h2>February 2024</h2>
            <button className="nav-btn"><IconChevronRight size={20} /></button>
          </div>
          <div className="calendar-placeholder">
            <IconCalendarEvent size={48} />
            <p>Calendar view coming soon</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .events-page {
          padding: 24px;
          max-width: var(--content-max-width);
          margin: 0 auto;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .header-left {
          display: flex;
          align-items: baseline;
          gap: 12px;
        }

        .header-left h1 {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .count {
          font-size: 14px;
          color: var(--text-muted);
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .view-toggle {
          display: flex;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .view-toggle button {
          padding: 8px 16px;
          border: none;
          background: var(--paper);
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .view-toggle button:first-child {
          border-right: 1px solid var(--border-medium);
        }

        .view-toggle button:hover {
          color: var(--text-primary);
        }

        .view-toggle button.active {
          background: var(--chalkboard);
          color: var(--paper);
        }

        .btn-create {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: none;
          border-radius: var(--radius-md);
          background: var(--primary-orange);
          color: white;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .btn-create:hover {
          background: var(--primary-hover);
        }

        .events-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .event-card {
          display: flex;
          gap: 20px;
          padding: 20px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .event-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .date-box {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .event-card.orange .date-box { background: var(--activity-orange); color: var(--activity-orange-text); }
        .event-card.blue .date-box { background: var(--activity-blue); color: var(--activity-blue-text); }
        .event-card.green .date-box { background: var(--activity-green); color: var(--activity-green-text); }
        .event-card.purple .date-box { background: var(--activity-purple); color: var(--activity-purple-text); }

        .date-month {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .date-day {
          font-size: 20px;
          font-weight: 700;
        }

        .event-content {
          flex: 1;
        }

        .event-type {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-muted);
          margin-bottom: 4px;
        }

        .event-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0 0 6px 0;
        }

        .event-description {
          font-size: 13px;
          color: var(--text-secondary);
          margin: 0 0 12px 0;
          line-height: 1.5;
        }

        .event-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }

        .calendar-view {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 24px;
        }

        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .calendar-header h2 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        .nav-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-medium);
          background: var(--paper);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .nav-btn:hover {
          border-color: var(--border-light);
          color: var(--text-primary);
        }

        .calendar-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 400px;
          color: var(--text-muted);
        }

        .calendar-placeholder p {
          font-size: 14px;
        }
      `}</style>
    </div>
  )
}
