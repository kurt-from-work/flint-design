'use client'

import { useState } from 'react'
import {
  IconSearch,
  IconArrowsSort,
  IconCalendarEvent,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconSparkles,
  IconAlertCircle,
  IconChartBar,
  IconFileText,
  IconArrowsMaximize
} from '@tabler/icons-react'

interface Group {
  id: string
  name: string
  emoji: string
  count: number
}

interface Member {
  id: string
  name: string
  initials: string
  color: string
}

const groups: Group[] = [
  { id: '1', name: '11th Grade Physics', emoji: '⚛️', count: 24 },
  { id: '2', name: 'AP English', emoji: '📚', count: 18 },
  { id: '3', name: 'Algebra', emoji: '🔢', count: 22 },
  { id: '4', name: 'Geometry', emoji: '📐', count: 19 },
]

const members: Member[] = [
  { id: '1', name: 'Lulu Gao', initials: 'LG', color: '#4CAF50' },
  { id: '2', name: 'Marcus Chen', initials: 'MC', color: '#2196F3' },
  { id: '3', name: 'Sofia Williams', initials: 'SW', color: '#9C27B0' },
  { id: '4', name: 'James Rodriguez', initials: 'JR', color: '#F44336' },
  { id: '5', name: 'Emma Patterson', initials: 'EP', color: '#FF9800' },
  { id: '6', name: 'David Kim', initials: 'DK', color: '#00BCD4' },
  { id: '7', name: 'Aisha Thompson', initials: 'AT', color: '#E91E63' },
  { id: '8', name: 'Noah Brown', initials: 'NB', color: '#3F51B5' },
]

const studentStrengths = [
  { name: 'Lulu Gao', initials: 'LG', color: '#4CAF50', text: '...ed detailed, specific pts for the comic strip...' },
  { name: 'Lulu Gao', initials: 'LG', color: '#4CAF50', text: '...clearly organized all the design requirements in your table—...' },
]

export default function AnalyticsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [dateRange, setDateRange] = useState('Last 30 days')
  const [showDateDropdown, setShowDateDropdown] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<string | null>('1')

  return (
    <div className="analytics-page">
      <div className="split-view">
        {/* Left Sidebar */}
        <div className="analytics-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-header-left">
              <div className="page-icon">
                <IconFileText size={18} />
              </div>
              <span className="sidebar-title">Analytics</span>
            </div>
          </div>

          {/* Search */}
          <div className="search-container">
            <div className="search-wrapper">
              <IconSearch size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search groups or members"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="sort-dropdown">
                <button className="sort-btn">
                  <IconArrowsSort size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Date Range */}
          <div className="date-range-container">
            <button
              className="date-range-btn"
              onClick={() => setShowDateDropdown(!showDateDropdown)}
            >
              <IconCalendarEvent size={16} />
              <span>{dateRange}</span>
              <IconChevronDown size={14} />
            </button>
            {showDateDropdown && (
              <div className="date-range-menu">
                {['Last 7 days', 'Last 30 days', 'Last 90 days', 'This year'].map(range => (
                  <div
                    key={range}
                    className={`date-range-option ${dateRange === range ? 'active' : ''}`}
                    onClick={() => { setDateRange(range); setShowDateDropdown(false) }}
                  >
                    {range}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Groups */}
          <div className="section">
            <div className="section-title">GROUPS</div>
            <div className="groups-list">
              {groups.map(group => (
                <div
                  key={group.id}
                  className={`group-item ${selectedGroup === group.id ? 'active' : ''}`}
                  onClick={() => setSelectedGroup(group.id)}
                >
                  <span className="group-emoji">{group.emoji}</span>
                  <span className="group-name">{group.name}</span>
                  <span className="group-count">{group.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Members */}
          <div className="section">
            <div className="section-title">MEMBERS</div>
            <div className="members-list">
              {members.map(member => (
                <div key={member.id} className="member-item">
                  <div className="member-avatar" style={{ background: member.color }}>
                    {member.initials}
                  </div>
                  <span className="member-name">{member.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="analytics-content">
          <div className="content-header">
            <div className="date-nav">
              <button className="nav-btn"><IconChevronLeft size={18} /></button>
              <span className="date-label">{dateRange}</span>
              <button className="nav-btn"><IconChevronRight size={18} /></button>
            </div>
          </div>

          <div className="analytics-grid">
            {/* Students' Strengths */}
            <div className="analytics-section">
              <div className="section-header">
                <div className="section-header-left">
                  <IconSparkles size={18} />
                  <span>Students' strengths</span>
                </div>
                <a href="#" className="view-all">
                  <IconArrowsMaximize size={14} />
                  View all
                </a>
              </div>
              <div className="strengths-grid">
                {studentStrengths.map((strength, i) => (
                  <div key={i} className="strength-card">
                    <div className="strength-header">
                      <div className="member-avatar" style={{ background: strength.color }}>
                        {strength.initials}
                      </div>
                      <span className="member-name">{strength.name}</span>
                    </div>
                    <p className="strength-text">{strength.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inappropriate Messages */}
            <div className="analytics-section">
              <div className="section-header">
                <div className="section-header-left">
                  <IconAlertCircle size={18} />
                  <span>Inappropriate messages</span>
                </div>
              </div>
              <div className="empty-state">
                <p>Messages flagged for self-harm, violence, or harassment will appear here.</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="analytics-section">
              <div className="section-header">
                <div className="section-header-left">
                  <IconChartBar size={18} />
                  <span>Metrics</span>
                </div>
              </div>
              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-title">Total Members</span>
                  </div>
                  <div className="metric-legend">
                    <span className="legend-item"><span className="dot invited"></span> Invited</span>
                    <span className="legend-item"><span className="dot joined"></span> Joined</span>
                  </div>
                  <div className="chart-placeholder members-chart">
                    {/* Placeholder for stacked bar chart */}
                    <div className="stacked-bar">
                      <div className="bar-segment invited" style={{ height: '60%' }}></div>
                      <div className="bar-segment joined" style={{ height: '80%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="metric-card">
                  <div className="metric-header">
                    <span className="metric-title">New Activities, Sessions, Brainstorms, and Messages</span>
                  </div>
                  <div className="metric-legend">
                    <span className="legend-item"><span className="dot activities"></span> Activities</span>
                    <span className="legend-item"><span className="dot sessions"></span> Sessions</span>
                    <span className="legend-item"><span className="dot brainstorms"></span> Brainstorms</span>
                    <span className="legend-item"><span className="dot messages"></span> Messages</span>
                  </div>
                  <div className="chart-placeholder bar-chart">
                    {/* Placeholder for grouped bar chart */}
                    <div className="bar-group">
                      <div className="bar activities" style={{ height: '50%' }}></div>
                      <div className="bar sessions" style={{ height: '70%' }}></div>
                      <div className="bar brainstorms" style={{ height: '85%' }}></div>
                      <div className="bar messages" style={{ height: '95%' }}></div>
                    </div>
                    <div className="bar-group">
                      <div className="bar activities" style={{ height: '40%' }}></div>
                      <div className="bar sessions" style={{ height: '60%' }}></div>
                      <div className="bar brainstorms" style={{ height: '75%' }}></div>
                      <div className="bar messages" style={{ height: '65%' }}></div>
                    </div>
                    <div className="bar-group">
                      <div className="bar activities" style={{ height: '55%' }}></div>
                      <div className="bar sessions" style={{ height: '80%' }}></div>
                      <div className="bar brainstorms" style={{ height: '90%' }}></div>
                      <div className="bar messages" style={{ height: '100%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .analytics-page {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .split-view {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .analytics-sidebar {
          width: 300px;
          flex-shrink: 0;
          background: #FDF8F3;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        :global([data-theme="dark"]) .analytics-sidebar {
          background: #2D2627;
        }

        .sidebar-header {
          padding: var(--space-4);
          padding-bottom: var(--space-2);
        }

        .sidebar-header-left {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .page-icon {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
        }

        .sidebar-title {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
        }

        :global([data-theme="dark"]) .sidebar-title {
          color: #F0EBE6;
        }

        :global([data-theme="dark"]) .page-icon {
          color: #A89F9F;
        }

        .search-container {
          padding: 0 var(--space-4) var(--space-3);
        }

        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-wrapper :global(.search-icon) {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .search-wrapper input {
          width: 100%;
          padding: 10px 12px 10px 36px;
          padding-right: 40px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 14px;
          background: var(--paper);
          color: var(--text-primary);
        }

        :global([data-theme="dark"]) .search-wrapper input {
          background: #3D3637;
          border-color: #4D4344;
          color: #F0EBE6;
        }

        .search-wrapper input:focus {
          outline: none;
          border-color: var(--primary-orange);
        }

        .search-wrapper input::placeholder {
          color: var(--text-muted);
        }

        .sort-dropdown {
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%);
        }

        .sort-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          transition: all 100ms ease;
          position: relative;
        }

        .sort-btn::before {
          content: '';
          position: absolute;
          left: -4px;
          top: 50%;
          transform: translateY(-50%);
          width: 1px;
          height: 16px;
          background: var(--border-light);
          opacity: 0.6;
        }

        .sort-btn:hover {
          color: var(--text-primary);
          background: var(--hover-bg);
        }

        .date-range-container {
          padding: 0 var(--space-4) var(--space-4);
          position: relative;
        }

        .date-range-btn {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 13px;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .date-range-btn:hover {
          border-color: var(--text-muted);
        }

        .date-range-btn span {
          flex: 1;
          text-align: left;
        }

        .date-range-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: var(--space-4);
          right: var(--space-4);
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          z-index: 100;
          overflow: hidden;
        }

        .date-range-option {
          padding: var(--space-2) var(--space-3);
          font-size: 13px;
          color: var(--text-primary);
          cursor: pointer;
          transition: background 50ms ease;
        }

        .date-range-option:hover {
          background: var(--hover-bg);
        }

        .date-range-option.active {
          background: var(--hover-bg);
          font-weight: 500;
        }

        .section {
          padding: var(--space-4);
          border-top: 1px solid var(--border-light);
        }

        :global([data-theme="dark"]) .section {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .section-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: var(--space-3);
        }

        .groups-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .group-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .group-item:hover {
          background: var(--hover-bg);
        }

        .group-item.active {
          background: var(--chalkboard);
          color: var(--paper);
        }

        .group-emoji {
          font-size: 14px;
        }

        .group-name {
          flex: 1;
          font-size: 13px;
          font-weight: 500;
        }

        .group-count {
          font-size: 12px;
          color: var(--text-muted);
        }

        .group-item.active .group-count {
          color: var(--paper);
          opacity: 0.7;
        }

        .members-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .member-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-1) 0;
          cursor: pointer;
        }

        .member-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 600;
          color: white;
          flex-shrink: 0;
        }

        .member-name {
          font-size: 13px;
          color: var(--text-primary);
        }

        .analytics-content {
          flex: 1;
          background: var(--light-desk);
          overflow-y: auto;
          padding: var(--space-6);
        }

        :global([data-theme="dark"]) .analytics-content {
          background: var(--desk);
        }

        .content-header {
          display: flex;
          justify-content: flex-end;
          margin-bottom: var(--space-6);
        }

        .date-nav {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: var(--space-1);
        }

        .nav-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .nav-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .date-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          padding: 0 var(--space-3);
        }

        .analytics-grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .analytics-section {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: var(--space-4);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-4);
        }

        .section-header-left {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .view-all {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: 13px;
          color: var(--text-secondary);
          text-decoration: none;
        }

        .view-all:hover {
          color: var(--primary-orange);
        }

        .strengths-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-4);
        }

        .strength-card {
          background: var(--hover-bg);
          border-radius: var(--radius-md);
          padding: var(--space-3);
        }

        .strength-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .strength-header .member-avatar {
          width: 24px;
          height: 24px;
          font-size: 9px;
        }

        .strength-header .member-name {
          font-size: 12px;
          font-weight: 500;
        }

        .strength-text {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.4;
          margin: 0;
        }

        .empty-state {
          background: var(--hover-bg);
          border-radius: var(--radius-md);
          padding: var(--space-6);
          text-align: center;
        }

        .empty-state p {
          font-size: 13px;
          color: var(--text-muted);
          margin: 0;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }

        .metric-card {
          background: var(--hover-bg);
          border-radius: var(--radius-md);
          padding: var(--space-4);
        }

        .metric-header {
          margin-bottom: var(--space-2);
        }

        .metric-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .metric-legend {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-3);
          margin-bottom: var(--space-4);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: 11px;
          color: var(--text-muted);
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .dot.invited { background: #90CAF9; }
        .dot.joined { background: #42A5F5; }
        .dot.activities { background: #4CAF50; }
        .dot.sessions { background: #00BCD4; }
        .dot.brainstorms { background: #E91E63; }
        .dot.messages { background: #9C27B0; }

        .chart-placeholder {
          height: 150px;
          display: flex;
          align-items: flex-end;
          gap: var(--space-2);
          padding-top: var(--space-3);
        }

        .stacked-bar {
          flex: 1;
          display: flex;
          gap: 4px;
          align-items: flex-end;
          height: 100%;
        }

        .bar-segment {
          width: 100%;
          border-radius: 4px 4px 0 0;
        }

        .bar-segment.invited { background: #90CAF9; }
        .bar-segment.joined { background: #42A5F5; }

        .bar-group {
          display: flex;
          gap: 4px;
          align-items: flex-end;
          flex: 1;
          height: 100%;
        }

        .bar {
          width: 20px;
          border-radius: 4px 4px 0 0;
        }

        .bar.activities { background: #4CAF50; }
        .bar.sessions { background: #00BCD4; }
        .bar.brainstorms { background: #E91E63; }
        .bar.messages { background: #9C27B0; }

        @media (max-width: 1100px) {
          .strengths-grid,
          .metrics-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .split-view {
            flex-direction: column;
          }

          .analytics-sidebar {
            width: 100%;
            max-height: 300px;
          }
        }
      `}</style>
    </div>
  )
}
