'use client'

import { IconNotebook, IconPlus, IconFileText, IconCalendar, IconCircleCheck } from '@tabler/icons-react'

const syllabi = [
  {
    id: '1',
    title: '11th Grade Physics',
    description: 'Complete course syllabus covering mechanics, thermodynamics, and waves',
    units: 8,
    completedUnits: 5,
    lastUpdated: '2 days ago',
    color: 'blue'
  },
  {
    id: '2',
    title: 'AP English Literature',
    description: 'Advanced placement course covering literary analysis and composition',
    units: 6,
    completedUnits: 3,
    lastUpdated: '1 week ago',
    color: 'purple'
  },
  {
    id: '3',
    title: 'Algebra II',
    description: 'Core mathematics curriculum covering polynomials, functions, and sequences',
    units: 10,
    completedUnits: 7,
    lastUpdated: '3 days ago',
    color: 'green'
  }
]

export default function SyllabusPage() {
  return (
    <div className="syllabus-page">
      <div className="page-header">
        <div className="header-left">
          <h1>Syllabus</h1>
          <span className="count">{syllabi.length} syllabi</span>
        </div>
        <button className="btn-create">
          <IconPlus size={18} />
          Create syllabus
        </button>
      </div>

      <div className="syllabus-grid">
        {/* Create New Card */}
        <div className="create-card">
          <div className="illustration-placeholder">
            <IconNotebook size={32} />
          </div>
          <span>Create a syllabus</span>
          <p className="create-description">Organize your course content into units and lessons</p>
        </div>

        {syllabi.map((syllabus) => (
          <div key={syllabus.id} className={`syllabus-card ${syllabus.color}`}>
            <div className="card-header">
              <div className="syllabus-icon">
                <IconFileText size={20} />
              </div>
              <div className="syllabus-title">{syllabus.title}</div>
            </div>
            <p className="syllabus-description">{syllabus.description}</p>
            <div className="progress-section">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(syllabus.completedUnits / syllabus.units) * 100}%` }}
                />
              </div>
              <span className="progress-text">
                {syllabus.completedUnits} of {syllabus.units} units completed
              </span>
            </div>
            <div className="card-footer">
              <span className="last-updated">
                <IconCalendar size={12} />
                Updated {syllabus.lastUpdated}
              </span>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .syllabus-page {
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

        .syllabus-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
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
          min-height: 220px;
          text-align: center;
        }

        .create-card:hover {
          border-color: var(--primary-orange);
          background: var(--primary-light);
        }

        .illustration-placeholder {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: var(--hover-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }

        .create-card span {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .create-description {
          font-size: 13px;
          color: var(--text-muted);
          margin: 0;
        }

        .syllabus-card {
          display: flex;
          flex-direction: column;
          padding: 20px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .syllabus-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .syllabus-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .syllabus-card.blue .syllabus-icon { background: var(--activity-blue); color: var(--activity-blue-text); }
        .syllabus-card.green .syllabus-icon { background: var(--activity-green); color: var(--activity-green-text); }
        .syllabus-card.purple .syllabus-icon { background: var(--activity-purple); color: var(--activity-purple-text); }

        .syllabus-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .syllabus-description {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .progress-section {
          margin-bottom: 16px;
        }

        .progress-bar {
          height: 6px;
          background: var(--hover-bg);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .progress-fill {
          height: 100%;
          background: var(--status-success);
          border-radius: 3px;
          transition: width 300ms ease;
        }

        .progress-text {
          font-size: 12px;
          color: var(--text-muted);
        }

        .card-footer {
          margin-top: auto;
        }

        .last-updated {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}
