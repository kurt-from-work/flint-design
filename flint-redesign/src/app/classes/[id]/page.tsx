'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { IconSearch, IconPlus, IconPin, IconUsers, IconLink } from '@tabler/icons-react'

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
  status: 'draft' | 'published' | 'unlisted'
}

const classData: Record<string, {
  name: string
  emoji: string
  creator: string
  creatorInitials: string
  createdAt: string
  members: number
  status: string
  activities: Activity[]
}> = {
  '11th-grade-physics': {
    name: '11th grade Physics',
    emoji: '⚛️',
    creator: 'Sohan Choudhury',
    creatorInitials: 'SC',
    createdAt: '2 years ago',
    members: 2,
    status: 'Unlisted',
    activities: [
      {
        id: '1',
        title: 'Physics Wizard',
        description: "Hello there! I'm the Physics Wizard, here to guide you through the wonders and challenges of 11th grade Physics. Whether...",
        emoji: '🧙',
        color: 'orange',
        creator: 'Sohan Choudhury',
        creatorInitials: 'SC',
        createdAt: '2 years ago',
        sessions: 2,
        pinned: true,
        status: 'unlisted'
      },
      {
        id: '2',
        title: 'Interactive Lesson Planner',
        description: "Hello! I'm the Interactive Lesson Planner 📚. How can I assist you in creating your lesson plan today?",
        emoji: '📚',
        color: 'green',
        creator: 'Sami Belhareth',
        creatorInitials: 'SB',
        createdAt: '2 years ago',
        sessions: 0,
        status: 'unlisted'
      },
      {
        id: '3',
        title: 'Graphing Guide',
        description: "Hello! I'm Graphing Guide 📈, and I'm here to help you draw clear and neat graphs that accurately represent equations. Let's start...",
        emoji: '📈',
        color: 'blue',
        creator: 'Kurt Jeske',
        creatorInitials: 'KJ',
        createdAt: '1 year ago',
        sessions: 0,
        status: 'unlisted'
      },
      {
        id: '4',
        title: 'Air Resistance Dialogue',
        description: "Welcome to our exploration of air resistance! To start, could you explain what you understand by the term 'air resistance'...",
        emoji: '🌬️',
        color: 'purple',
        creator: 'Sohan Choudhury',
        creatorInitials: 'SC',
        createdAt: '2 years ago',
        sessions: 0,
        status: 'unlisted'
      },
      {
        id: '5',
        title: 'Air Resistance Dialogue',
        description: "Welcome to our exploration of air resistance! To start, could you explain what you understand by the term 'air resistance'...",
        emoji: '🌬️',
        color: 'purple',
        creator: 'Sohan Choudhury',
        creatorInitials: 'SC',
        createdAt: '2 years ago',
        sessions: 0,
        status: 'unlisted'
      }
    ]
  }
}

// Default data for classes not in the mock data
const defaultClassData = {
  name: 'Class',
  emoji: '📚',
  creator: 'Kurt Jeske',
  creatorInitials: 'KJ',
  createdAt: '1 month ago',
  members: 20,
  status: 'Published',
  activities: []
}

export default function ClassPage() {
  const params = useParams()
  const classId = params.id as string
  const [activeTab, setActiveTab] = useState<'activities' | 'gradebook'>('activities')
  const [searchQuery, setSearchQuery] = useState('')

  const data = classData[classId] || {
    ...defaultClassData,
    name: classId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  }

  const filteredActivities = data.activities.filter(activity =>
    activity.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="class-page">
      {/* Class Header */}
      <div className="class-header">
        <div className="header-content">
          <h1 className="class-title">{data.name}</h1>
          <div className="class-meta">
            <div className="meta-item">
              <div className="creator-avatar">{data.creatorInitials}</div>
              <span>{data.creator} created {data.createdAt}</span>
            </div>
            <div className="meta-item">
              <IconUsers size={14} />
              <span>You and {data.members - 1} more member{data.members > 2 ? 's' : ''}</span>
            </div>
            <div className="meta-item status">
              <IconLink size={14} />
              <span>{data.status}</span>
            </div>
          </div>
        </div>
        <div className="header-illustration">
          <img src="https://illustrations.popsy.co/amber/student-with-a-laptop.svg" alt="Students" />
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="tabs-row">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'activities' ? 'active' : ''}`}
            onClick={() => setActiveTab('activities')}
          >
            Activities
          </button>
          <button
            className={`tab ${activeTab === 'gradebook' ? 'active' : ''}`}
            onClick={() => setActiveTab('gradebook')}
          >
            Gradebook
          </button>
        </div>
        <div className="search-box">
          <IconSearch size={16} />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Activities Grid */}
      {activeTab === 'activities' && (
        <div className="activities-grid">
          {/* Create New Card */}
          <div className="create-card">
            <div className="create-illustration">
              <img src="https://illustrations.popsy.co/amber/idea-launch.svg" alt="Create" />
            </div>
            <span>Create an activity</span>
          </div>

          {/* Activity Cards */}
          {filteredActivities.map((activity) => (
            <div key={activity.id} className={`activity-card ${activity.color}`}>
              <div className="card-header">
                <div className="activity-icon">{activity.emoji}</div>
                <div className="activity-title">{activity.title}</div>
                {activity.pinned && <IconPin size={14} className="pin-icon" />}
              </div>
              <p className="activity-description">{activity.description}</p>
              <div className="card-footer">
                <div className="creator">
                  <div className="creator-avatar">{activity.creatorInitials}</div>
                  <span>{activity.creator} created {activity.createdAt}</span>
                </div>
                <div className="meta">
                  <span className="status">{activity.status}</span>
                  <span className="sessions">
                    <IconUsers size={12} />
                    {activity.sessions} sessions created
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Gradebook Tab */}
      {activeTab === 'gradebook' && (
        <div className="gradebook-placeholder">
          <div className="placeholder-content">
            <h3>Gradebook</h3>
            <p>Track student progress and grades for this class.</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .class-page {
          padding: 24px;
          max-width: var(--content-max-width);
          margin: 0 auto;
        }

        .class-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
          gap: 24px;
        }

        .header-content {
          flex: 1;
        }

        .class-title {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--status-success);
          margin: 0 0 12px 0;
        }

        .class-meta {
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

        .meta-item.status {
          color: var(--text-secondary);
        }

        .creator-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--chalkboard);
          color: var(--paper);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 600;
        }

        .header-illustration {
          width: 120px;
          height: 100px;
          flex-shrink: 0;
        }

        .header-illustration img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .tabs-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 12px;
        }

        .tabs {
          display: flex;
          gap: 4px;
        }

        .tab {
          padding: 8px 16px;
          border: none;
          background: transparent;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
          cursor: pointer;
          border-radius: 6px;
          transition: all 100ms ease;
        }

        .tab:hover {
          color: var(--text-secondary);
          background: var(--hover-bg);
        }

        .tab.active {
          color: var(--primary-orange);
          background: var(--primary-light);
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          background: var(--paper);
          color: var(--text-muted);
        }

        .search-box input {
          border: none;
          background: transparent;
          font-size: 14px;
          color: var(--text-primary);
          outline: none;
          width: 120px;
        }

        .search-box input::placeholder {
          color: var(--text-muted);
        }

        .activities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }

        .create-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 32px;
          background: var(--paper);
          border: 2px dashed var(--border-medium);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 100ms ease;
          min-height: 200px;
        }

        .create-card:hover {
          border-color: var(--primary-orange);
          background: var(--primary-light);
        }

        .create-illustration {
          width: 80px;
          height: 80px;
        }

        .create-illustration img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .create-card span {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .activity-card {
          display: flex;
          flex-direction: column;
          padding: 16px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .activity-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .activity-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .activity-card.blue .activity-icon { background: var(--activity-blue); }
        .activity-card.green .activity-icon { background: var(--activity-green); }
        .activity-card.purple .activity-icon { background: var(--activity-purple); }
        .activity-card.orange .activity-icon { background: var(--activity-orange); }
        .activity-card.pink .activity-icon { background: var(--activity-pink); }

        .activity-title {
          flex: 1;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .activity-card.blue .activity-title { color: var(--activity-blue-text); }
        .activity-card.green .activity-title { color: var(--activity-green-text); }
        .activity-card.purple .activity-title { color: var(--activity-purple-text); }
        .activity-card.orange .activity-title { color: var(--activity-orange-text); }
        .activity-card.pink .activity-title { color: var(--activity-pink-text); }

        .pin-icon {
          color: var(--text-muted);
        }

        .activity-description {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-footer {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: auto;
        }

        .creator {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
        }

        .meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: var(--text-muted);
        }

        .status {
          text-transform: capitalize;
        }

        .sessions {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .gradebook-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 300px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
        }

        .placeholder-content {
          text-align: center;
          color: var(--text-muted);
        }

        .placeholder-content h3 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        @media (max-width: 768px) {
          .class-header {
            flex-direction: column;
          }

          .header-illustration {
            display: none;
          }

          .tabs-row {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }

          .activities-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
