'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { mockStudents, beaconActivities } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'

/* ── Deterministic seed-based score generator ── */
function generateInitialScore(studentIdx: number, activityIdx: number): number | null {
  const seed = (studentIdx * 7 + activityIdx * 13) % 100
  if (seed < 5) return null // ~5% chance missing (high-achieving school)
  return 55 + ((studentIdx * 31 + activityIdx * 17) % 44) // range 55-99
}

/* ── Build initial scores map: `${studentId}::${activityId}` → score ── */
function buildInitialScores(): Record<string, number | null> {
  const scores: Record<string, number | null> = {}
  mockClasses.forEach((cls) => {
    const classStudents = mockStudents.filter((s) => s.classIds.includes(cls.id))
    const classActivities = beaconActivities.filter((a) => a.classIds.includes(cls.id))
    classStudents.forEach((student, si) => {
      classActivities.forEach((activity, ai) => {
        const key = `${student.id}::${activity.id}`
        if (!(key in scores)) {
          scores[key] = generateInitialScore(si, ai)
        }
      })
    })
  })
  return scores
}

interface GradebookContextValue {
  /** Get score for a student/activity pair */
  getScore: (studentId: string, activityId: string) => number | null
  /** Update a single score — returns the new value */
  updateScore: (studentId: string, activityId: string, newScore: number | null) => void
  /** Get all scores for a student across all activities (keyed by activityId) */
  getStudentScores: (studentId: string, activityIds: string[]) => Record<string, number | null>
  /** Compute weighted average for a student in a set of activities */
  getStudentAverage: (studentId: string, activityIds: string[]) => number | null
}

const GradebookContext = createContext<GradebookContextValue | null>(null)

export function GradebookProvider({ children }: { children: ReactNode }) {
  const [scores, setScores] = useState<Record<string, number | null>>(buildInitialScores)

  const getScore = useCallback(
    (studentId: string, activityId: string): number | null => {
      const key = `${studentId}::${activityId}`
      return key in scores ? scores[key] : null
    },
    [scores]
  )

  const updateScore = useCallback(
    (studentId: string, activityId: string, newScore: number | null) => {
      const key = `${studentId}::${activityId}`
      setScores((prev) => ({ ...prev, [key]: newScore }))
    },
    []
  )

  const getStudentScores = useCallback(
    (studentId: string, activityIds: string[]): Record<string, number | null> => {
      const result: Record<string, number | null> = {}
      activityIds.forEach((activityId) => {
        const key = `${studentId}::${activityId}`
        result[activityId] = key in scores ? scores[key] : null
      })
      return result
    },
    [scores]
  )

  const getStudentAverage = useCallback(
    (studentId: string, activityIds: string[]): number | null => {
      let total = 0
      let count = 0
      activityIds.forEach((activityId) => {
        const key = `${studentId}::${activityId}`
        const score = key in scores ? scores[key] : null
        if (score !== null) {
          total += score
          count++
        }
      })
      return count > 0 ? Math.round(total / count) : null
    },
    [scores]
  )

  return (
    <GradebookContext.Provider value={{ getScore, updateScore, getStudentScores, getStudentAverage }}>
      {children}
    </GradebookContext.Provider>
  )
}

export function useGradebook() {
  const ctx = useContext(GradebookContext)
  if (!ctx) throw new Error('useGradebook must be used within a GradebookProvider')
  return ctx
}
