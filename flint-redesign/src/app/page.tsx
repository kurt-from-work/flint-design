'use client'

import { useState } from 'react'
import {
  IconMessageCircle,
  IconLayoutGrid,
  IconCalendarEvent,
  IconChartBar,
  IconPlus,
  IconPaperclip,
  IconCamera,
  IconMicrophone,
  IconArrowUp,
  IconTable,
  IconFileText,
  IconNotebook,
  IconChevronLeft,
  IconChevronRight,
  IconBook,
  IconMathSymbols,
  IconRobot,
  IconBulb,
  IconChartLine
} from '@tabler/icons-react'

const editorTabs = [
  { id: 'brainstorms', icon: IconMessageCircle, label: 'Brainstorms' },
  { id: 'activities', icon: IconLayoutGrid, label: 'Activities' },
  { id: 'events', icon: IconCalendarEvent, label: 'Events' },
  { id: 'analytics', icon: IconChartBar, label: 'Analytics' },
]

const quickChips = [
  { icon: IconNotebook, label: 'Lesson plan' },
  { icon: IconTable, label: 'Rubric' },
  { icon: IconFileText, label: 'Worksheet' },
  { icon: 'A-', label: 'Simplify text' },
]

const recentItems = [
  { icon: IconTable, type: 'Activity', title: 'Grading Rubric', time: '4 days ago', color: 'peach' },
  { icon: IconBook, type: 'Activity', title: 'French Independence Lesson', time: '6 days ago', color: 'blue' },
  { icon: IconMessageCircle, type: 'Brainstorm', title: 'Physics curriculum questions', time: '2 weeks ago', color: 'green' },
  { icon: IconMathSymbols, type: 'Activity', title: 'Algebra Quiz Results', time: '2 hours ago', color: 'purple' },
]

const professionalDev = [
  { icon: IconRobot, title: 'Introduction to Flint AI', desc: "Learn the basics of using Flint's AI assistant", color: 'blue' },
  { icon: IconBulb, title: 'AI-Powered Lesson Planning', desc: 'Create engaging lessons with AI assistance', color: 'green' },
  { icon: IconChartLine, title: 'Student Progress Analytics', desc: 'Using data insights to support student success', color: 'purple' },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('brainstorms')
  const [inputValue, setInputValue] = useState('')

  // Get greeting based on time of day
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

  // Generate calendar days
  const daysInMonth = new Date(currentYear, today.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, today.getMonth(), 1).getDay()
  const calendarDays = []

  // Empty cells for days before the 1st
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null)
  }
  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i)
  }

  return (
    <div className="page">
      <div className="content-area">
        <h1 className="greeting">{getGreeting()}, Kurt</h1>

        {/* Editor Card */}
        <div className="editor-container">
          <div className="editor-tabs">
            {editorTabs.map((tab) => (
              <button
                key={tab.id}
                className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon size={16} className="tab-icon" />
                {tab.label}
              </button>
            ))}
          </div>
          <div className="editor-card">
            <div
              className="editor-inner"
              contentEditable
              data-placeholder="What would you like to work on today?"
              onInput={(e) => setInputValue(e.currentTarget.textContent || '')}
            />
            <div className="editor-toolbar">
              <div className="toolbar-left">
                <button className="tool-btn"><IconPlus size={18} /></button>
                <button className="tool-btn"><IconPaperclip size={18} /></button>
                <button className="tool-btn"><IconCamera size={18} /></button>
                <button className="tool-btn"><IconMicrophone size={18} /></button>
              </div>
              <div className="toolbar-right">
                <button className={`send-btn ${inputValue ? '' : ''}`}>
                  <IconArrowUp size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action Chips */}
        <div className="chips">
          {quickChips.map((chip) => (
            <a key={chip.label} className="chip" href="#">
              {typeof chip.icon === 'string' ? (
                <span className="chip-icon-text">{chip.icon}</span>
              ) : (
                <chip.icon size={16} className="chip-icon" />
              )}
              {chip.label}
            </a>
          ))}
        </div>

        {/* Recent & Calendar Row */}
        <div className="recent-calendar-row">
          {/* Recent Section */}
          <div className="recent-section">
            <div className="section-header">
              <span className="section-title">RECENT</span>
              <a href="#" className="see-all-link">See all</a>
            </div>
            <div className="recent-list">
              {recentItems.map((item, i) => (
                <div key={i} className="recent-item">
                  <div className={`recent-icon ${item.color}`}>
                    <item.icon size={18} />
                  </div>
                  <div className="recent-info">
                    <div className="recent-title">{item.title}</div>
                    <div className="recent-meta">{item.type} · {item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar Section */}
          <div className="calendar-section">
            <div className="calendar-card">
              <div className="calendar-header">
                <span className="calendar-month">{currentMonth} {currentYear}</span>
                <div className="calendar-nav">
                  <button className="cal-nav-btn"><IconChevronLeft size={16} /></button>
                  <button className="cal-nav-btn"><IconChevronRight size={16} /></button>
                </div>
              </div>
              <div className="calendar-grid">
                <div className="cal-day-header">SU</div>
                <div className="cal-day-header">MO</div>
                <div className="cal-day-header">TU</div>
                <div className="cal-day-header">WE</div>
                <div className="cal-day-header">TH</div>
                <div className="cal-day-header">FR</div>
                <div className="cal-day-header">SA</div>
                {calendarDays.map((day, i) => (
                  <div
                    key={i}
                    className={`cal-day ${day === currentDay ? 'today' : ''} ${day === 20 ? 'has-event' : ''}`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Professional Development Section */}
        <div className="pd-section">
          <div className="section-header">
            <span className="section-title">PROFESSIONAL DEVELOPMENT</span>
            <a href="#" className="see-all-link">See all</a>
          </div>
          <div className="pd-cards">
            {professionalDev.map((item, i) => (
              <div key={i} className="pd-card">
                <div className={`pd-card-icon ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div className="pd-card-title">{item.title}</div>
                <div className="pd-card-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .page {
          padding: 32px 24px;
          max-width: var(--content-max-width);
          margin: 0 auto;
        }

        .content-area {
          max-width: var(--content-narrow);
          margin: 0 auto;
        }

        .greeting {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 24px;
        }

        /* Editor */
        .editor-container {
          margin-bottom: 16px;
        }

        .editor-tabs {
          display: flex;
          gap: 0;
          margin-bottom: 0;
          border-bottom: 1px solid var(--border-light);
        }

        .editor-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 12px 20px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          transition: color 50ms ease;
        }
        .editor-tab:hover {
          color: var(--text-secondary);
        }
        .editor-tab.active {
          color: var(--text-secondary);
        }
        .editor-tab::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          width: 0;
          height: 2px;
          background: var(--primary-orange);
          border-radius: 2px 2px 0 0;
          transform: translateX(-50%);
          transition: width 100ms ease-out;
        }
        .editor-tab.active::after {
          width: calc(100% - 24px);
        }

        .editor-card {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-top: none;
          border-radius: 0 0 16px 16px;
          overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .editor-card:focus-within {
          border-color: var(--border-medium);
          box-shadow: 0 4px 20px rgba(32, 21, 21, 0.06);
        }

        .editor-inner {
          padding: 20px 24px;
          min-height: 100px;
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-primary);
          outline: none;
        }
        .editor-inner:empty:before {
          content: attr(data-placeholder);
          color: var(--text-muted);
          pointer-events: none;
        }

        .editor-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 16px;
          border-top: 1px solid var(--border-light);
          background: #FAFAF8;
        }

        :global([data-theme='dark']) .editor-toolbar {
          background: var(--paper);
        }

        .toolbar-left {
          display: flex;
          gap: 2px;
        }
        .toolbar-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tool-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 50ms ease;
        }
        .tool-btn:hover {
          background: var(--hover-bg);
          color: var(--text-secondary);
        }

        .send-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: var(--primary-orange);
          color: white;
          cursor: pointer;
          transition: all 50ms ease;
        }
        .send-btn:hover {
          background: var(--primary-hover);
        }

        /* Chips */
        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
          justify-content: center;
        }

        .chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 100ms ease;
        }
        .chip:hover {
          border-color: var(--primary-orange);
          color: var(--text-secondary);
          transform: scale(1.05);
        }
        .chip:active {
          border-width: 2px;
        }
        .chip-icon-text {
          font-size: 14px;
          font-weight: 600;
        }

        /* Recent & Calendar */
        .recent-calendar-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }

        @media (max-width: 768px) {
          .recent-calendar-row {
            grid-template-columns: 1fr;
          }
        }

        .section-header {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 14px;
        }
        .section-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .see-all-link {
          font-size: 12px;
          color: var(--primary-orange);
          text-decoration: none;
          font-weight: 500;
        }
        .see-all-link:hover {
          text-decoration: underline;
        }

        .recent-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .recent-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 100ms ease;
        }
        .recent-item:hover {
          background: var(--hover-bg);
        }

        .recent-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .recent-icon.peach { background: var(--pale-peach); color: var(--activity-orange-text); }
        .recent-icon.blue { background: var(--pale-blue); color: var(--activity-blue-text); }
        .recent-icon.green { background: var(--pale-green); color: var(--activity-green-text); }
        .recent-icon.purple { background: var(--pale-mauve); color: var(--activity-purple-text); }

        .recent-info {
          flex: 1;
          min-width: 0;
        }
        .recent-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }
        .recent-meta {
          font-size: 12px;
          color: var(--text-muted);
        }

        /* Calendar */
        .calendar-card {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 16px;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .calendar-month {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .calendar-nav {
          display: flex;
          gap: 4px;
        }

        .cal-nav-btn {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 100ms ease;
        }
        .cal-nav-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
          text-align: center;
        }

        .cal-day-header {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          padding: 8px 0;
        }

        .cal-day {
          font-size: 13px;
          color: var(--text-secondary);
          padding: 8px 0;
          border-radius: 6px;
          cursor: pointer;
          transition: all 100ms ease;
        }
        .cal-day:hover {
          background: var(--hover-bg);
        }
        .cal-day.today {
          background: var(--chalkboard);
          color: var(--desk);
          font-weight: 600;
        }
        .cal-day.has-event {
          color: var(--primary-orange);
          font-weight: 600;
        }

        /* Professional Development */
        .pd-section {
          margin-top: 32px;
          width: 100%;
        }

        .pd-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 900px) {
          .pd-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .pd-cards {
            grid-template-columns: 1fr;
          }
        }

        .pd-card {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 20px;
          cursor: pointer;
          transition: border-color 150ms ease, box-shadow 150ms ease;
        }
        .pd-card:hover {
          border-color: var(--border-medium);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
        }

        .pd-card-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          margin-bottom: 12px;
        }
        .pd-card-icon.blue {
          background: var(--activity-blue);
          color: var(--activity-blue-text);
        }
        .pd-card-icon.green {
          background: var(--activity-green);
          color: var(--activity-green-text);
        }
        .pd-card-icon.purple {
          background: var(--activity-purple);
          color: var(--activity-purple-text);
        }

        .pd-card-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .pd-card-desc {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .pd-date {
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
        }
        .pd-date.orange { background: var(--pale-orange); color: var(--activity-orange-text); }
        .pd-date.blue { background: var(--pale-blue); color: var(--activity-blue-text); }

        .pd-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  )
}
