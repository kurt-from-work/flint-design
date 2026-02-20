'use client'

import Link from 'next/link'
import { IconPlus, IconUsers } from '@tabler/icons-react'

const classes = [
  { id: '11th-grade-physics', emoji: '⚛️', name: '11th Grade Physics', members: 24, activities: 6 },
  { id: 'ap-english', emoji: '📚', name: 'AP English', members: 18, activities: 12 },
  { id: 'algebra', emoji: '🔢', name: 'Algebra', members: 30, activities: 8 },
  { id: 'geometry', emoji: '📐', name: 'Geometry', members: 28, activities: 5 },
  { id: 'biology', emoji: '🧬', name: 'Biology 101', members: 22, activities: 9 },
  { id: 'world-history', emoji: '🌍', name: 'World History', members: 26, activities: 7 },
]

export default function ClassesPage() {
  return (
    <div className="classes-page">
      <div className="page-header">
        <h1>Classes</h1>
        <button className="btn-create">
          <IconPlus size={18} />
          New class
        </button>
      </div>

      <div className="classes-grid">
        {classes.map((cls) => (
          <Link key={cls.id} href={`/classes/${cls.id}`} className="class-card">
            <div className="class-emoji">{cls.emoji}</div>
            <div className="class-info">
              <h3>{cls.name}</h3>
              <div className="class-meta">
                <span><IconUsers size={14} /> {cls.members} students</span>
                <span>{cls.activities} activities</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <style jsx>{`
        .classes-page {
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

        .page-header h1 {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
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

        .classes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }

        .class-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          text-decoration: none;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .class-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .class-emoji {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: var(--hover-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          flex-shrink: 0;
        }

        .class-info {
          flex: 1;
          min-width: 0;
        }

        .class-info h3 {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0 0 4px 0;
        }

        .class-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--text-muted);
        }

        .class-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        @media (max-width: 640px) {
          .classes-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
