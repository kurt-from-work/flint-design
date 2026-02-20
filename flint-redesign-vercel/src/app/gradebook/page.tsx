'use client'

import { useState } from 'react'
import { Search, Filter, Download, ArrowUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const assignments = [
  { id: '1', name: 'Lab Report: Air Resistance', maxPoints: 100, date: 'Mar 1' },
  { id: '2', name: 'Quiz: Newton\'s Laws', maxPoints: 50, date: 'Mar 5' },
  { id: '3', name: 'Homework Set 12', maxPoints: 20, date: 'Mar 8' },
  { id: '4', name: 'Project: Simple Machines', maxPoints: 150, date: 'Mar 12' },
  { id: '5', name: 'Midterm Exam', maxPoints: 200, date: 'Mar 15' },
]

const students = [
  { name: 'Alice Chen', initials: 'AC', scores: [92, 48, 18, 140, 182] },
  { name: 'Ben Park', initials: 'BP', scores: [85, 42, 20, 135, 168] },
  { name: 'Carlos Garcia', initials: 'CG', scores: [78, 35, 15, 110, 145] },
  { name: 'Diana Ross', initials: 'DR', scores: [95, 47, 19, 148, 195] },
  { name: 'Emma Wilson', initials: 'EW', scores: [88, 44, 17, 125, 170] },
  { name: 'Frank Liu', initials: 'FL', scores: [65, 30, 12, 95, 130] },
]

function getScoreColor(score: number, maxPoints: number) {
  const pct = (score / maxPoints) * 100
  if (pct >= 90) return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20'
  if (pct >= 80) return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20'
  if (pct >= 70) return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20'
  if (pct >= 60) return 'text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-900/20'
  return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
}

function getAvgColor(avg: number) {
  if (avg >= 90) return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20'
  if (avg >= 80) return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20'
  if (avg >= 70) return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20'
  return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
}

export default function GradebookPage() {
  const [sortField, setSortField] = useState<string>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const totalMaxPoints = assignments.reduce((sum, a) => sum + a.maxPoints, 0)

  const sortedStudents = [...students].sort((a, b) => {
    if (sortField === 'name') {
      return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    }
    if (sortField === 'avg') {
      const avgA = (a.scores.reduce((s, v) => s + v, 0) / totalMaxPoints) * 100
      const avgB = (b.scores.reduce((s, v) => s + v, 0) / totalMaxPoints) * 100
      return sortDir === 'asc' ? avgA - avgB : avgB - avgA
    }
    return 0
  })

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-foreground">Gradebook</h1>
          <select className="px-3 py-1.5 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer">
            <option>11th Grade Physics</option>
            <option>AP English</option>
            <option>Algebra</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search students..."
              className="pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground w-full sm:w-48"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="size-4" /> Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="size-4" /> Export
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th
                  className="text-left px-4 py-3 font-semibold text-foreground cursor-pointer select-none hover:bg-accent/10 whitespace-nowrap sticky left-0 bg-card z-10"
                  onClick={() => handleSort('name')}
                >
                  <span className="flex items-center gap-1">
                    Student <ArrowUpDown className="size-3.5 text-muted-foreground" />
                  </span>
                </th>
                {assignments.map((a) => (
                  <th key={a.id} className="text-center px-3 py-3 font-medium text-foreground whitespace-nowrap min-w-[100px]">
                    <div className="text-[13px]">{a.name}</div>
                    <div className="text-[11px] text-muted-foreground font-normal">/ {a.maxPoints} pts</div>
                  </th>
                ))}
                <th
                  className="text-center px-4 py-3 font-semibold text-foreground cursor-pointer select-none hover:bg-accent/10 whitespace-nowrap"
                  onClick={() => handleSort('avg')}
                >
                  <span className="flex items-center justify-center gap-1">
                    Average <ArrowUpDown className="size-3.5 text-muted-foreground" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student) => {
                const total = student.scores.reduce((s, v) => s + v, 0)
                const avg = Math.round((total / totalMaxPoints) * 100)

                return (
                  <tr key={student.name} className="border-b border-border last:border-0 hover:bg-accent/5">
                    <td className="px-4 py-3 sticky left-0 bg-card z-10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center text-[10px] font-semibold flex-shrink-0">
                          {student.initials}
                        </div>
                        <span className="font-medium text-foreground whitespace-nowrap">{student.name}</span>
                      </div>
                    </td>
                    {student.scores.map((score, i) => (
                      <td key={i} className="text-center px-3 py-3">
                        <span
                          className={cn(
                            'inline-block px-2 py-0.5 rounded-md text-[13px] font-medium',
                            getScoreColor(score, assignments[i].maxPoints)
                          )}
                        >
                          {score}
                        </span>
                      </td>
                    ))}
                    <td className="text-center px-4 py-3">
                      <span className={cn('inline-block px-3 py-1 rounded-full text-[13px] font-semibold', getAvgColor(avg))}>
                        {avg}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
