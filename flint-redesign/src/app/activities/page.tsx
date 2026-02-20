'use client'

import { useState } from 'react'
import {
  IconSearch,
  IconPlus,
  IconFolder,
  IconArrowsSort,
  IconUsers,
  IconPin,
  IconFileText
} from '@tabler/icons-react'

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
    title: 'Discovering São Paulo: Q&A for Young Explorers',
    description: "Hello, young explorers! 👋\n\nI'm Flint, and I'm here to help you learn about the amazing city of São Paulo in Brazil!",
    emoji: '🏙️',
    color: 'blue',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '2 months ago',
    sessions: 1,
    visibility: 'unlisted'
  },
  {
    id: '2',
    title: 'AP English Language FRQ Practice & Grader',
    description: "Welcome to the AP Lang Essay Writing Simulator! ✏️ First, let's decide which type of essay you'd like to practice today.",
    emoji: '✏️',
    color: 'orange',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '2 months ago',
    sessions: 0,
    visibility: 'unlisted'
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
    visibility: 'public'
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
    visibility: 'school-library'
  },
  {
    id: '5',
    title: 'Power Rule Practice',
    description: "Let's master the power rule for derivatives! I'll guide you through step-by-step practice problems.",
    emoji: '➕',
    color: 'green',
    creator: 'Kurt Jeske',
    creatorInitials: 'KJ',
    createdAt: '4 months ago',
    sessions: 8,
    visibility: 'unlisted'
  }
]

type SortOption = 'newest' | 'oldest' | 'az' | 'za'

export default function ActivitiesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [filters, setFilters] = useState({
    unlisted: true,
    public: true,
    activities: true,
    library: true
  })

  const filteredActivities = activities
    .filter(activity => {
      const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase())

      // Filter by visibility - checked means show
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
        case 'oldest': return 1 // simplified - would use actual dates
        case 'newest':
        default: return -1
      }
    })

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="activities-page">
      <div className="split-view">
        {/* Left Sidebar */}
        <div className="activities-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-header-left">
              <div className="page-icon">
                <IconFileText size={18} />
              </div>
              <span className="sidebar-title">My activities</span>
            </div>
          </div>

          {/* Search with sort */}
          <div className="search-container">
            <div className="search-wrapper">
              <IconSearch size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search activities"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="sort-dropdown">
                <button
                  className="sort-btn"
                  onClick={() => setShowSortMenu(!showSortMenu)}
                >
                  <IconArrowsSort size={18} />
                </button>
                {showSortMenu && (
                  <div className="sort-menu">
                    {(['newest', 'oldest', 'az', 'za'] as SortOption[]).map(option => (
                      <div
                        key={option}
                        className={`sort-option ${sortBy === option ? 'active' : ''}`}
                        onClick={() => { setSortBy(option); setShowSortMenu(false) }}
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
          <div className="quick-actions">
            <a href="#" className="action-link">
              <IconPlus size={16} />
              Create a new activity
            </a>
            <a href="#" className="action-link">
              <IconFolder size={16} />
              Create a new folder
            </a>
          </div>

          {/* Filters */}
          <div className="filters-section">
            <label className="filter-item">
              <input
                type="checkbox"
                checked={filters.unlisted}
                onChange={() => toggleFilter('unlisted')}
                className="filter-checkbox"
              />
              Unlisted
            </label>
            <label className="filter-item">
              <input
                type="checkbox"
                checked={filters.public}
                onChange={() => toggleFilter('public')}
                className="filter-checkbox"
              />
              Public
            </label>
            <label className="filter-item">
              <input
                type="checkbox"
                checked={filters.activities}
                onChange={() => toggleFilter('activities')}
                className="filter-checkbox"
              />
              Activities
            </label>
            <label className="filter-item">
              <input
                type="checkbox"
                checked={filters.library}
                onChange={() => toggleFilter('library')}
                className="filter-checkbox"
              />
              Library
            </label>
          </div>
        </div>

        {/* Right Content */}
        <div className="activities-content">
          <div className="activities-grid-container">
            <div className="activities-grid">
              {filteredActivities.map((activity) => (
                <div key={activity.id} className="activity-card">
                  <div className="card-header">
                    <div className={`activity-icon ${activity.color}`}>{activity.emoji}</div>
                    <div className="activity-info">
                      <div className="activity-title">{activity.title}</div>
                    </div>
                    {activity.pinned && <IconPin size={14} className="pin-icon" />}
                  </div>
                  <div className="card-body">
                    <p className="activity-description">{activity.description}</p>
                  </div>
                  <div className="card-footer">
                    <div className="creator">
                      <div className="creator-avatar">{activity.creatorInitials}</div>
                      <span>{activity.creator} created {activity.createdAt}</span>
                      <span className="dot">•</span>
                      <span className="visibility">{activity.visibility === 'school-library' ? 'School library' : activity.visibility.charAt(0).toUpperCase() + activity.visibility.slice(1)}</span>
                    </div>
                    <div className="sessions">
                      <IconUsers size={14} />
                      {activity.sessions} {activity.sessions === 1 ? 'session' : 'sessions'} created
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .activities-page {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .split-view {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .activities-sidebar {
          width: 300px;
          flex-shrink: 0;
          background: #FDF8F3;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        :global([data-theme="dark"]) .activities-sidebar {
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

        .sort-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          min-width: 140px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          z-index: 100;
          overflow: hidden;
        }

        .sort-option {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          font-size: 13px;
          color: var(--text-primary);
          cursor: pointer;
          transition: background 50ms ease;
        }

        .sort-option:hover {
          background: var(--hover-bg);
        }

        .sort-option.active {
          background: var(--hover-bg);
          font-weight: 500;
        }

        .quick-actions {
          padding: var(--space-3) var(--space-4);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        :global([data-theme="dark"]) .quick-actions {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .action-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) 0;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 13px;
          transition: color 100ms ease;
        }

        .action-link:hover {
          color: var(--text-primary);
        }

        .filters-section {
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--text-secondary);
          font-size: 13px;
          cursor: pointer;
          transition: color 100ms ease;
        }

        .filter-item:hover {
          color: var(--text-primary);
        }

        .filter-checkbox {
          appearance: none;
          width: 16px;
          height: 16px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          background: var(--paper);
          cursor: pointer;
          position: relative;
          flex-shrink: 0;
        }

        :global([data-theme="dark"]) .filter-checkbox {
          border-color: #4D4344;
          background: #3D3637;
        }

        .filter-checkbox:checked {
          background: var(--primary-orange);
          border-color: var(--primary-orange);
        }

        .filter-checkbox:checked::after {
          content: '';
          position: absolute;
          left: 50%;
          top: 50%;
          width: 4px;
          height: 8px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: translate(-50%, -60%) rotate(45deg);
        }

        .activities-content {
          flex: 1;
          background: var(--light-desk);
          overflow-y: auto;
        }

        :global([data-theme="dark"]) .activities-content {
          background: var(--desk);
        }

        .activities-grid-container {
          padding: var(--space-6);
          max-width: var(--content-max-width);
          margin: 0 auto;
        }

        .activities-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-4);
        }

        @media (max-width: 1100px) {
          .activities-grid {
            grid-template-columns: 1fr;
          }
        }

        .activity-card {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: var(--space-4);
          cursor: pointer;
          transition: all 100ms ease;
          display: flex;
          flex-direction: column;
        }

        .activity-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .card-header {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          margin-bottom: var(--space-3);
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .activity-icon.blue { background: var(--activity-blue); }
        .activity-icon.green { background: var(--activity-green); }
        .activity-icon.purple { background: var(--activity-purple); }
        .activity-icon.orange { background: var(--activity-orange); }
        .activity-icon.pink { background: var(--activity-pink); }

        .activity-info {
          flex: 1;
          min-width: 0;
        }

        .activity-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .pin-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .card-body {
          flex: 1;
          margin-bottom: var(--space-3);
        }

        .activity-description {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          white-space: pre-line;
          margin: 0;
          padding: var(--space-3);
          background: var(--hover-bg);
          border-radius: var(--radius-md);
        }

        .card-footer {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          font-size: 12px;
          color: var(--text-muted);
        }

        .creator {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          flex-wrap: wrap;
        }

        .creator-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6B4A68 0%, #8B5A8B 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .dot {
          color: var(--text-muted);
        }

        .visibility {
          text-transform: capitalize;
        }

        .sessions {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        @media (max-width: 768px) {
          .split-view {
            flex-direction: column;
          }

          .activities-sidebar {
            width: 100%;
            max-height: 300px;
          }

          .activities-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
