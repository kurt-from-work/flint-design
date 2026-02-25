/* ── Flint Beacon — Shared types ── */

export type Role = 'teacher' | 'admin' | 'student'

export interface UserProfile {
  id: string
  name: string
  initials: string
  email: string
  avatar?: string
  role: Role
}

export interface FlintClass {
  id: string
  emoji: string
  name: string
  studentCount: number
  color: string
  teacher?: string
  grade?: string
  subject?: string
  department?: string
}

export interface Activity {
  id: string
  title: string
  type: 'activity' | 'brainstorm'
  subject?: string
  status: 'draft' | 'active' | 'completed' | 'archived'
  classIds: string[]
  createdAt: string
  updatedAt: string
  createdBy: string
  sessionCount: number
  averageScore?: number
  needsAttention?: number
  icon?: string
  dueDate?: string
  source?: 'flint' | 'external'
}

export interface Student {
  id: string
  name: string
  avatar?: string
  initials: string
  email?: string
  grade?: string
  classIds: string[]
  overallScore?: number
  trend?: 'up' | 'down' | 'stable'
  strengths?: string[]
  areasOfGrowth?: string[]
  lastActive?: string
}

export interface GradebookEntry {
  studentId: string
  activityId: string
  score: number | null
  status: 'completed' | 'in-progress' | 'not-started'
  submittedAt?: string
}

export interface MetricData {
  label: string
  value: number | string
  change?: number
  trend?: 'up' | 'down' | 'stable'
  unit?: string
}

export interface InsightData {
  id: string
  type: 'needs-attention' | 'opportunity' | 'celebration'
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
  priority: 'high' | 'medium' | 'low'
}

export interface Notification {
  id: string
  avatars: string[]
  boldText: string
  text: string
  time: string
  read: boolean
}

export interface BrainstormConversation {
  id: string
  title: string
  preview: string
  updatedAt: string
  messageCount: number
}

export interface LibraryItem {
  id: string
  title: string
  subject: string
  description: string
  activityCount: number
  author: string
  popularity: number
}

/* ── Student-specific types ── */

export interface StudentAssignment {
  id: string
  activityId: string
  title: string
  classId: string
  className: string
  classEmoji: string
  subject: string
  dueDate: string
  status: 'completed' | 'in-progress' | 'not-started'
  score: number | null
  submittedAt: string | null
}

export interface SparkyRecommendation {
  id: string
  title: string
  description: string
  subject: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: string
}
