'use client'

import { useState } from 'react'
import { IconTable, IconSearch, IconFilter, IconDownload, IconChevronDown, IconChevronUp } from '@tabler/icons-react'

interface Student {
  id: string
  name: string
  initials: string
  assignments: {
    [key: string]: number | null
  }
  average: number
}

const assignments = [
  { id: 'a1', name: 'Quiz 1', maxPoints: 100, date: 'Jan 15' },
  { id: 'a2', name: 'Homework 1', maxPoints: 50, date: 'Jan 18' },
  { id: 'a3', name: 'Lab Report', maxPoints: 100, date: 'Jan 22' },
  { id: 'a4', name: 'Quiz 2', maxPoints: 100, date: 'Feb 1' },
  { id: 'a5', name: 'Midterm', maxPoints: 200, date: 'Feb 10' },
]

const students: Student[] = [
  { id: '1', name: 'Alex Chen', initials: 'AC', assignments: { a1: 92, a2: 45, a3: 88, a4: 95, a5: 178 }, average: 91 },
  { id: '2', name: 'Maria Garcia', initials: 'MG', assignments: { a1: 85, a2: 48, a3: 92, a4: 88, a5: 185 }, average: 89 },
  { id: '3', name: 'James Wilson', initials: 'JW', assignments: { a1: 78, a2: 40, a3: 75, a4: null, a5: 160 }, average: 76 },
  { id: '4', name: 'Emma Thompson', initials: 'ET', assignments: { a1: 98, a2: 50, a3: 95, a4: 92, a5: 195 }, average: 96 },
  { id: '5', name: 'Michael Brown', initials: 'MB', assignments: { a1: 88, a2: 42, a3: 80, a4: 85, a5: 170 }, average: 83 },
  { id: '6', name: 'Sarah Davis', initials: 'SD', assignments: { a1: 95, a2: 47, a3: 90, a4: 91, a5: 188 }, average: 92 },
]

export default function GradebookPage() {
  const [sortColumn, setSortColumn] = useState<string>('name')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  const getGradeColor = (score: number | null, maxPoints: number): string => {
    if (score === null) return 'missing'
    const percentage = (score / maxPoints) * 100
    if (percentage >= 90) return 'excellent'
    if (percentage >= 80) return 'good'
    if (percentage >= 70) return 'fair'
    return 'needs-improvement'
  }

  return (
    <div className="gradebook-page">
      <div className="page-header">
        <div className="header-left">
          <h1>Gradebook</h1>
          <select className="class-select">
            <option>11th Grade Physics</option>
            <option>AP English</option>
            <option>Algebra II</option>
          </select>
        </div>
        <div className="header-right">
          <div className="search-box">
            <IconSearch size={16} className="search-icon" />
            <input type="text" placeholder="Search students..." />
          </div>
          <button className="btn-secondary">
            <IconFilter size={16} />
            Filter
          </button>
          <button className="btn-secondary">
            <IconDownload size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="gradebook-table-container">
        <table className="gradebook-table">
          <thead>
            <tr>
              <th className="student-col" onClick={() => handleSort('name')}>
                Student
                {sortColumn === 'name' && (
                  sortDirection === 'asc' ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />
                )}
              </th>
              {assignments.map((assignment) => (
                <th key={assignment.id} className="assignment-col">
                  <div className="assignment-header">
                    <span className="assignment-name">{assignment.name}</span>
                    <span className="assignment-points">{assignment.maxPoints} pts</span>
                  </div>
                </th>
              ))}
              <th className="average-col" onClick={() => handleSort('average')}>
                Average
                {sortColumn === 'average' && (
                  sortDirection === 'asc' ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="student-cell">
                  <div className="student-avatar">{student.initials}</div>
                  <span className="student-name">{student.name}</span>
                </td>
                {assignments.map((assignment) => {
                  const score = student.assignments[assignment.id]
                  const gradeClass = getGradeColor(score, assignment.maxPoints)
                  return (
                    <td key={assignment.id} className={`grade-cell ${gradeClass}`}>
                      {score !== null ? score : '-'}
                    </td>
                  )
                })}
                <td className="average-cell">
                  <span className={`average-badge ${getGradeColor(student.average, 100)}`}>
                    {student.average}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .gradebook-page {
          padding: 24px;
          max-width: 100%;
          margin: 0 auto;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .header-left h1 {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .class-select {
          padding: 8px 12px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          font-size: 14px;
          background: var(--paper);
          color: var(--text-primary);
          cursor: pointer;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-box :global(.search-icon) {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
        }

        .search-box input {
          padding: 8px 12px 8px 36px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          font-size: 14px;
          width: 200px;
          background: var(--paper);
          color: var(--text-primary);
        }

        .search-box input:focus {
          outline: none;
          border-color: var(--primary-orange);
        }

        .btn-secondary {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          background: var(--paper);
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .btn-secondary:hover {
          border-color: var(--border-light);
          color: var(--text-primary);
        }

        .gradebook-table-container {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          overflow-x: auto;
        }

        .gradebook-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 800px;
        }

        .gradebook-table th,
        .gradebook-table td {
          padding: 12px 16px;
          text-align: left;
          border-bottom: 1px solid var(--border-light);
        }

        .gradebook-table th {
          background: var(--light-desk);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          cursor: pointer;
          white-space: nowrap;
        }

        .gradebook-table th:hover {
          color: var(--text-primary);
        }

        .student-col {
          min-width: 200px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .assignment-col {
          min-width: 100px;
          text-align: center !important;
        }

        .assignment-header {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .assignment-name {
          font-size: 12px;
          font-weight: 600;
        }

        .assignment-points {
          font-size: 10px;
          font-weight: 400;
          color: var(--text-muted);
        }

        .average-col {
          min-width: 100px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .student-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--chalkboard);
          color: var(--paper);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .student-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .grade-cell {
          text-align: center;
          font-size: 14px;
          font-weight: 500;
        }

        .grade-cell.excellent { color: var(--status-success); }
        .grade-cell.good { color: var(--activity-blue-text); }
        .grade-cell.fair { color: var(--activity-orange-text); }
        .grade-cell.needs-improvement { color: #dc2626; }
        .grade-cell.missing { color: var(--text-muted); }

        .average-cell {
          text-align: center;
        }

        .average-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 13px;
          font-weight: 600;
        }

        .average-badge.excellent {
          background: var(--status-success-light);
          color: var(--status-success);
        }
        .average-badge.good {
          background: var(--activity-blue);
          color: var(--activity-blue-text);
        }
        .average-badge.fair {
          background: var(--activity-orange);
          color: var(--activity-orange-text);
        }
        .average-badge.needs-improvement {
          background: #fef2f2;
          color: #dc2626;
        }

        .gradebook-table tbody tr:hover {
          background: var(--hover-bg);
        }

        .gradebook-table tbody tr:last-child td {
          border-bottom: none;
        }
      `}</style>
    </div>
  )
}
