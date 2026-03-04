'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconArrowUp,
  IconArrowDown,
  IconMinus,
  IconMessageCircle,
  IconStar,
  IconTargetArrow,
  IconCalendar,
  IconChartBar,
  IconSparkles,
  IconLock,
  IconEye,
  IconEyeOff,
  IconRefresh,
  IconChevronDown,
  IconChevronUp,
  IconNotes,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useRole } from '@/client/components/role-context'
import { studentLearningContext } from '@/common/mock-data'
import { cn } from '@/lib/utils'

/* ── Mock student profiles ── */

interface StudentProfile {
  id: string
  name: string
  initials: string
  avatar: string
  grade: string
  email: string
  gradeAvg: number
  trend: 'up' | 'down' | 'stable'
  grades: Record<string, number>
  strengths: string[]
  growth: string[]
  recentActivities: { title: string; date: string; score: number; class: string }[]
  upcomingDeadlines: { title: string; dueDate: string; class: string }[]
  teacherFeedback: { teacher: string; comment: string; date: string }[]
  engagementScore: number
  sessionsThisMonth: number
  avgTimePerSession: string
  // admin: grade trajectory (value = student score, schoolAvg = school avg that month)
  gradeTrend: { label: string; value: number; schoolAvg: number }[]
  prevEngagementScore: number
  // admin: engagement trend comparison
  engagementTrend: { label: string; student: number; schoolAvg: number }[]
}

const studentProfiles: Record<string, StudentProfile> = {
  'stu-1': {
    id: 'stu-1',
    name: 'Paris Geller',
    initials: 'PG',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
    grade: '10th',
    email: 'paris.geller@oceanschool.edu',
    gradeAvg: 94,
    trend: 'up',
    grades: { Chemistry: 96, Biology: 92, English: 94, History: 91, Math: 97 },
    strengths: ['Analytical thinking', 'Lab work', 'Written analysis'],
    growth: ['Time management', 'Collaborative projects'],
    recentActivities: [
      { title: 'Stoichiometry Practice', date: '2026-02-28', score: 98, class: 'Chemistry' },
      { title: 'Cell Division Quiz', date: '2026-02-26', score: 91, class: 'Biology' },
      { title: 'Rhetorical Analysis Essay', date: '2026-02-24', score: 95, class: 'English' },
      { title: 'WWII Primary Sources', date: '2026-02-22', score: 88, class: 'History' },
      { title: 'Derivatives Worksheet', date: '2026-02-20', score: 100, class: 'Math' },
    ],
    upcomingDeadlines: [
      { title: 'Lab Report: Acid-Base Titration', dueDate: '2026-03-05', class: 'Chemistry' },
      { title: 'AP English Argument Essay', dueDate: '2026-03-07', class: 'English' },
      { title: 'Genetics Unit Test', dueDate: '2026-03-10', class: 'Biology' },
    ],
    teacherFeedback: [
      { teacher: 'Max Medina', comment: 'Paris consistently demonstrates deep understanding in lab work. Encourage her to take on leadership roles in group experiments.', date: '2026-02-25' },
      { teacher: 'Dr. Louise Grant', comment: 'Excellent analytical writing. Could strengthen thesis statements with more nuance.', date: '2026-02-20' },
    ],
    engagementScore: 92,
    sessionsThisMonth: 34,
    avgTimePerSession: '18 min',
    gradeTrend: [
      { label: 'Sep', value: 91, schoolAvg: 85 },
      { label: 'Oct', value: 93, schoolAvg: 85 },
      { label: 'Nov', value: 94, schoolAvg: 84 },
      { label: 'Dec', value: 92, schoolAvg: 84 },
      { label: 'Jan', value: 96, schoolAvg: 86 },
      { label: 'Feb', value: 94, schoolAvg: 85 },
    ],
    prevEngagementScore: 85,
    engagementTrend: [
      { label: 'Sep', student: 78, schoolAvg: 72 },
      { label: 'Oct', student: 82, schoolAvg: 74 },
      { label: 'Nov', student: 85, schoolAvg: 73 },
      { label: 'Dec', student: 80, schoolAvg: 71 },
      { label: 'Jan', student: 90, schoolAvg: 75 },
      { label: 'Feb', student: 92, schoolAvg: 76 },
    ],
  },
  'eli-1': {
    id: 'eli-1',
    name: 'Eli Geller',
    initials: 'EG',
    avatar: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=128&h=128&fit=crop&crop=face',
    grade: '7th',
    email: 'eli.geller@oceanschool.edu',
    gradeAvg: 87,
    trend: 'stable',
    grades: { Science: 89, English: 85, Math: 88 },
    strengths: ['Curiosity', 'Math problem solving'],
    growth: ['Reading comprehension', 'Study habits'],
    recentActivities: [
      { title: 'Ecosystem Diagram', date: '2026-02-27', score: 90, class: 'Science' },
      { title: 'Fractions Review', date: '2026-02-25', score: 92, class: 'Math' },
      { title: 'Book Report: Hatchet', date: '2026-02-23', score: 82, class: 'English' },
    ],
    upcomingDeadlines: [
      { title: 'Science Fair Proposal', dueDate: '2026-03-06', class: 'Science' },
      { title: 'Math Chapter 8 Test', dueDate: '2026-03-09', class: 'Math' },
    ],
    teacherFeedback: [
      { teacher: 'Ms. Angela Torres', comment: 'Eli is very curious and asks great questions in class. Needs to work on turning in assignments on time.', date: '2026-02-22' },
      { teacher: 'Mrs. Linda Hoffman', comment: 'Solid math skills. Would benefit from more practice with word problems.', date: '2026-02-18' },
    ],
    engagementScore: 74,
    sessionsThisMonth: 19,
    avgTimePerSession: '12 min',
    gradeTrend: [
      { label: 'Sep', value: 82, schoolAvg: 85 },
      { label: 'Oct', value: 84, schoolAvg: 85 },
      { label: 'Nov', value: 86, schoolAvg: 84 },
      { label: 'Dec', value: 85, schoolAvg: 84 },
      { label: 'Jan', value: 88, schoolAvg: 86 },
      { label: 'Feb', value: 87, schoolAvg: 85 },
    ],
    prevEngagementScore: 70,
    engagementTrend: [
      { label: 'Sep', student: 60, schoolAvg: 72 },
      { label: 'Oct', student: 65, schoolAvg: 74 },
      { label: 'Nov', student: 68, schoolAvg: 73 },
      { label: 'Dec', student: 64, schoolAvg: 71 },
      { label: 'Jan', student: 72, schoolAvg: 75 },
      { label: 'Feb', student: 74, schoolAvg: 76 },
    ],
  },
}

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') return <IconArrowUp className="size-4 text-status-green" stroke={2} />
  if (trend === 'down') return <IconArrowDown className="size-4 text-status-red" stroke={2} />
  return <IconMinus className="size-4 text-muted-foreground" stroke={2} />
}

function scoreColor(score: number): string {
  if (score >= 90) return 'text-status-green'
  if (score >= 80) return 'text-foreground'
  if (score >= 70) return 'text-status-yellow'
  return 'text-status-red'
}

/* ── Student's own profile view ── */
function StudentOwnProfile({ student }: { student: StudentProfile }) {
  const ctx = studentLearningContext[student.id]
  const visibleGoals = ctx?.goals.filter((g) => g.visibleToStudent) ?? []

  return (
    <>
      <PageHeader
        title="My Profile"
      />
      <ContentArea>
        {/* Identity card */}
        <Card className="mb-6">
          <CardContent className="flex items-center gap-4">
            <Avatar size="lg">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback>{student.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold text-foreground">{student.name}</h2>
              <p className="text-sm text-muted-foreground">{student.grade} Grade &middot; {student.email}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-foreground">{student.gradeAvg}%</p>
              <p className="text-xs text-muted-foreground">Overall Average</p>
            </div>
          </CardContent>
        </Card>

        {/* Grades by class with progress bars */}
        <h2 className="text-section-header mb-3">My Grades</h2>
        <div className="rounded-xl border border-border divide-y divide-border mb-8">
          {Object.entries(student.grades).map(([cls, score]) => (
            <div key={cls} className="px-4 py-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-foreground">{cls}</span>
                <span className={cn('text-sm font-semibold', scoreColor(score))}>{score}%</span>
              </div>
              <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    score >= 90 ? 'bg-status-green' : score >= 80 ? 'bg-primary' : score >= 70 ? 'bg-status-yellow' : 'bg-status-red'
                  )}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Learning goals (student-visible only) */}
        {visibleGoals.length > 0 && (
          <>
            <h2 className="text-section-header mb-3">My Learning Goals</h2>
            <Card className="mb-8">
              <CardContent className="space-y-3">
                {visibleGoals.map((goal) => (
                  <div key={goal.text} className="flex items-start gap-2">
                    <IconTargetArrow className="size-4 text-primary flex-shrink-0 mt-0.5" stroke={1.75} />
                    <span className="text-sm text-foreground">{goal.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

        {/* Recent activities */}
        <h2 className="text-section-header mb-3">Recent Activities</h2>
        <div className="rounded-xl border border-border divide-y divide-border mb-8">
          {student.recentActivities.map((act) => (
            <div key={act.title} className="flex items-center justify-between px-4 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{act.title}</p>
                <p className="text-xs text-muted-foreground">{act.class} &middot; {act.date}</p>
              </div>
              <span className={cn('text-sm font-semibold', scoreColor(act.score))}>{act.score}%</span>
            </div>
          ))}
        </div>

        {/* Upcoming deadlines */}
        {student.upcomingDeadlines.length > 0 && (
          <>
            <h2 className="text-section-header mb-3">Upcoming Deadlines</h2>
            <div className="space-y-3 mb-8">
              {student.upcomingDeadlines.map((dl) => (
                <Card key={dl.title}>
                  <CardContent className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <IconCalendar className="size-4 text-muted-foreground" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{dl.title}</p>
                      <p className="text-xs text-muted-foreground">{dl.class}</p>
                    </div>
                    <Badge variant="outline" size="sm">Due {dl.dueDate}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Strengths + growth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-section-header mb-3">Strengths</h2>
            <Card>
              <CardContent className="space-y-2">
                {student.strengths.map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <IconStar className="size-4 text-status-green flex-shrink-0" stroke={1.75} />
                    <span className="text-sm text-foreground">{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div>
            <h2 className="text-section-header mb-3">Areas for Growth</h2>
            <Card>
              <CardContent className="space-y-2">
                {student.growth.map((g) => (
                  <div key={g} className="flex items-center gap-2">
                    <IconTargetArrow className="size-4 text-status-yellow flex-shrink-0" stroke={1.75} />
                    <span className="text-sm text-foreground">{g}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </ContentArea>
    </>
  )
}

/* ── Sparky Insights section (teacher + parent) ── */
function SparkyInsights({ studentId }: { studentId: string }) {
  const ctx = studentLearningContext[studentId]
  if (!ctx) return null

  return (
    <>
      <h2 className="text-section-header mb-3">Sparky Insights</h2>
      <Card className="mb-8">
        <CardContent>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <IconSparkles className="size-3.5 text-primary" stroke={1.75} />
            </div>
            <span className="text-sm font-semibold text-foreground">AI-Generated Learning Summary</span>
            <Badge variant="outline" size="sm" className="ml-auto">Based on {ctx.sparkySessionCount} sessions</Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {ctx.sparkyInsight}
          </p>
          <Button variant="outline" size="sm">
            <IconRefresh className="size-3.5" stroke={1.75} />
            Regenerate
          </Button>
        </CardContent>
      </Card>
    </>
  )
}

/* ── Learning Context Editor (teacher only) ── */
function LearningContextEditor({ studentId }: { studentId: string }) {
  const ctx = studentLearningContext[studentId]
  const [expanded, setExpanded] = useState(false)
  const [differences, setDifferences] = useState(ctx?.differences ?? '')
  const [accommodations, setAccommodations] = useState(ctx?.accommodations ?? '')

  if (!ctx) return null

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-section-header">Learning Context</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors bg-transparent cursor-pointer"
        >
          {expanded ? 'Collapse' : 'Expand'}
          {expanded ? (
            <IconChevronUp className="size-3.5" stroke={1.75} />
          ) : (
            <IconChevronDown className="size-3.5" stroke={1.75} />
          )}
        </button>
      </div>

      {expanded && (
        <Card className="mb-8">
          <CardContent className="space-y-5">
            {/* Learning differences */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Learning Differences & Preferences
              </label>
              <textarea
                value={differences}
                onChange={(e) => setDifferences(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Visual learner, benefits from diagrams..."
              />
            </div>

            {/* Accommodations */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-medium text-foreground">
                  Accommodations (IEP/504)
                </label>
                <Badge variant="outline" size="sm" className="gap-1">
                  <IconLock className="size-3" stroke={1.75} />
                  Teachers & AI only
                </Badge>
              </div>
              <textarea
                value={accommodations}
                onChange={(e) => setAccommodations(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Extended time on assessments, preferential seating..."
              />
            </div>

            {/* Learning goals */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Learning Goals
              </label>
              <div className="space-y-2">
                {ctx.goals.map((goal, i) => (
                  <div key={i} className="flex items-start gap-3 px-3 py-2.5 rounded-lg border border-border">
                    <IconTargetArrow className="size-4 text-primary flex-shrink-0 mt-0.5" stroke={1.75} />
                    <span className="text-sm text-foreground flex-1">{goal.text}</span>
                    <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors bg-transparent cursor-pointer flex-shrink-0">
                      {goal.visibleToStudent ? (
                        <>
                          <IconEye className="size-3" stroke={1.75} />
                          Student visible
                        </>
                      ) : (
                        <>
                          <IconEyeOff className="size-3" stroke={1.75} />
                          Hidden
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Teacher notes */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Teacher Notes
              </label>
              <div className="space-y-3">
                {ctx.teacherNotes.map((note, i) => (
                  <div key={i} className="px-3 py-2.5 rounded-lg bg-secondary/50">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-foreground">{note.author}</span>
                      <span className="text-[10px] text-muted-foreground">{note.date}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{note.text}</p>
                  </div>
                ))}
              </div>
              <textarea
                rows={2}
                className="w-full mt-3 px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Add a note about this student..."
              />
            </div>

            <Button size="sm">Save Changes</Button>
          </CardContent>
        </Card>
      )}

      {!expanded && (
        <Card className="mb-8 cursor-pointer" onClick={() => setExpanded(true)}>
          <CardContent className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
              <IconNotes className="size-4 text-muted-foreground" stroke={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">Learning context available</p>
              <p className="text-xs text-muted-foreground truncate">
                {ctx.differences.slice(0, 80)}...
              </p>
            </div>
            <IconChevronDown className="size-4 text-muted-foreground" stroke={1.75} />
          </CardContent>
        </Card>
      )}
    </>
  )
}

export default function StudentProfileClient({ id }: { id: string }) {
  const { isStudent, isTeacher, isAdmin, isParent } = useRole()

  const student = studentProfiles[id]
  if (!student) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm">
          <p className="text-lg font-semibold text-foreground mb-2">Student not found</p>
          <p className="text-sm text-muted-foreground">
            No student profile exists for this ID.
          </p>
        </div>
      </div>
    )
  }

  // Student sees their own profile
  if (isStudent) return <StudentOwnProfile student={student} />

  const ctx = studentLearningContext[id]
  const visibleGoals = ctx?.goals.filter((g) => g.visibleToStudent) ?? []

  return (
    <>
      <PageHeader title={student.name}>
        {isParent && (
          <Button size="sm" variant="outline">
            <IconMessageCircle className="size-4" stroke={1.75} />
            Message Teacher
          </Button>
        )}
      </PageHeader>

      <ContentArea>
        {/* ── Student identity card ── */}
        <Card className="mb-6">
          <CardContent className="flex items-center gap-4">
            <Avatar size="lg">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback>{student.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold text-foreground">{student.name}</h2>
                <TrendIcon trend={student.trend} />
              </div>
              <p className="text-sm text-muted-foreground">{student.grade} Grade &middot; {student.email}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-foreground">{student.gradeAvg}%</p>
              <p className="text-xs text-muted-foreground">Overall Average</p>
            </div>
          </CardContent>
        </Card>

        {/* ── Engagement metrics (teacher + admin) ── */}
        {(isTeacher || isAdmin) && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground mb-1">Engagement Score</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-foreground">{student.engagementScore}%</p>
                {isAdmin && (
                  <span className="text-xs text-status-green font-medium">
                    ↑ from {student.prevEngagementScore}%
                  </span>
                )}
              </div>
              <Progress value={student.engagementScore} className="mt-2" />
            </div>
            <div className="bg-card rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground mb-1">Sessions This Month</p>
              <p className="text-2xl font-bold text-foreground">{student.sessionsThisMonth}</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground mb-1">Avg. Time per Session</p>
              <p className="text-2xl font-bold text-foreground">{student.avgTimePerSession}</p>
            </div>
          </div>
        )}

        {/* ── Admin: Grade trajectory + cross-class performance ── */}
        {isAdmin && (
          <>
            <h2 className="text-section-header mb-3">Grade Trajectory</h2>
            <Card className="mb-8">
              <CardContent>
                {/* CSS-only sparkline-style trend visualization */}
                <div className="flex items-end gap-1 h-32 mb-3">
                  {student.gradeTrend.map((pt) => {
                    const aboveAvg = pt.value >= pt.schoolAvg
                    return (
                      <div key={pt.label} className="flex-1 flex flex-col items-center gap-1">
                        <span className={cn(
                          'text-[10px] font-medium',
                          aboveAvg ? 'text-status-green' : 'text-destructive'
                        )}>
                          {pt.value}%
                        </span>
                        <div
                          className={cn(
                            'w-full rounded-sm min-h-[4px]',
                            aboveAvg ? 'bg-status-green' : 'bg-destructive'
                          )}
                          style={{ height: `${(pt.value - 70) * 3}px` }}
                        />
                        <span className="text-[9px] text-muted-foreground">{pt.label}</span>
                      </div>
                    )
                  })}
                </div>
                <p className="text-xs text-muted-foreground">
                  Semester average trend: {student.gradeTrend[0]?.value}% → {student.gradeTrend[student.gradeTrend.length - 1]?.value}%
                  {student.trend === 'up' && ' (improving)'}
                  {student.trend === 'stable' && ' (stable)'}
                  {student.trend === 'down' && ' (declining)'}
                </p>
              </CardContent>
            </Card>

            <h2 className="text-section-header mb-3">Engagement Trend</h2>
            <Card className="mb-8">
              <CardContent>
                <div className="flex items-center gap-4 mb-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-1.5 rounded-full bg-status-green" />
                    <span className="text-muted-foreground">Above avg</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-1.5 rounded-full bg-destructive" />
                    <span className="text-muted-foreground">Below avg</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-1.5 rounded-full bg-muted-foreground/30" />
                    <span className="text-muted-foreground">School Average</span>
                  </div>
                </div>
                <div className="flex items-end gap-2 h-32">
                  {student.engagementTrend.map((pt) => {
                    const aboveAvg = pt.student >= pt.schoolAvg
                    return (
                      <div key={pt.label} className="flex-1 flex flex-col items-center gap-0.5">
                        <div className="w-full flex items-end justify-center gap-[2px]" style={{ height: '96px' }}>
                          <div
                            className={cn(
                              'w-[40%] rounded-sm',
                              aboveAvg ? 'bg-status-green' : 'bg-destructive'
                            )}
                            style={{ height: `${(pt.student / 100) * 96}px` }}
                          />
                          <div
                            className="w-[40%] bg-muted-foreground/20 rounded-sm"
                            style={{ height: `${(pt.schoolAvg / 100) * 96}px` }}
                          />
                        </div>
                        <span className="text-[9px] text-muted-foreground">{pt.label}</span>
                      </div>
                    )
                  })}
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  {student.name}&apos;s engagement is {student.engagementScore > 76 ? 'above' : 'below'} the school average ({76}%).
                  {student.engagementScore - student.prevEngagementScore > 0
                    ? ` Up ${student.engagementScore - student.prevEngagementScore}% since last period.`
                    : ''}
                </p>
              </CardContent>
            </Card>

            <h2 className="text-section-header mb-3">Cross-Class Performance</h2>
            <div className="rounded-xl border border-border divide-y divide-border mb-8">
              {Object.entries(student.grades).map(([cls, score]) => (
                <div key={cls} className="flex items-center gap-4 px-4 py-3">
                  <span className="text-sm font-medium text-foreground flex-1">{cls}</span>
                  <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full',
                        score >= 90 ? 'bg-status-green' : score >= 80 ? 'bg-primary' : 'bg-status-yellow'
                      )}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <span className={cn('text-sm font-semibold w-12 text-right', scoreColor(score))}>{score}%</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Sparky Insights (teacher + parent) ── */}
        {(isTeacher || isParent) && <SparkyInsights studentId={id} />}

        {/* ── Learning Context Editor (teacher only) ── */}
        {isTeacher && <LearningContextEditor studentId={id} />}

        {/* ── Grades by class ── */}
        <h2 className="text-section-header mb-3">Grades by Class</h2>
        <div className="rounded-xl border border-border divide-y divide-border mb-8">
          {Object.entries(student.grades).map(([cls, score]) => (
            <div key={cls} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-sm font-medium text-foreground">{cls}</span>
                {isParent && (
                  <Link href="/messages" className="no-underline">
                    <Badge variant="outline" size="sm" className="gap-1 hover:bg-secondary/70 cursor-pointer transition-colors">
                      <IconMessageCircle className="size-3" stroke={1.75} />
                      Message
                    </Badge>
                  </Link>
                )}
              </div>
              <span className={cn('text-sm font-semibold', scoreColor(score))}>{score}%</span>
            </div>
          ))}
        </div>

        {/* ── Learning Goals (parent) ── */}
        {isParent && visibleGoals.length > 0 && (
          <>
            <h2 className="text-section-header mb-3">Learning Goals</h2>
            <Card className="mb-8">
              <CardContent className="space-y-3">
                {visibleGoals.map((goal) => (
                  <div key={goal.text} className="flex items-start gap-2">
                    <IconTargetArrow className="size-4 text-primary flex-shrink-0 mt-0.5" stroke={1.75} />
                    <span className="text-sm text-foreground">{goal.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* ── Strengths ── */}
          <div>
            <h2 className="text-section-header mb-3">Strengths</h2>
            <Card>
              <CardContent className="space-y-2">
                {student.strengths.map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <IconStar className="size-4 text-status-green flex-shrink-0" stroke={1.75} />
                    <span className="text-sm text-foreground">{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* ── Growth areas ── */}
          <div>
            <h2 className="text-section-header mb-3">Areas for Growth</h2>
            <Card>
              <CardContent className="space-y-2">
                {student.growth.map((g) => (
                  <div key={g} className="flex items-center gap-2">
                    <IconTargetArrow className="size-4 text-status-yellow flex-shrink-0" stroke={1.75} />
                    <span className="text-sm text-foreground">{g}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ── Activity history (teacher + parent) ── */}
        {(isTeacher || isParent) && (
          <>
            <h2 className="text-section-header mb-3">Recent Activities</h2>
            <div className="rounded-xl border border-border divide-y divide-border mb-8">
              {student.recentActivities.map((act) => (
                <div key={act.title} className="flex items-center justify-between px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{act.title}</p>
                    <p className="text-xs text-muted-foreground">{act.class} &middot; {act.date}</p>
                  </div>
                  <span className={cn('text-sm font-semibold', scoreColor(act.score))}>{act.score}%</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Upcoming deadlines (parent) ── */}
        {isParent && (
          <>
            <h2 className="text-section-header mb-3">Upcoming Deadlines</h2>
            <div className="space-y-3 mb-8">
              {student.upcomingDeadlines.map((dl) => (
                <Card key={dl.title}>
                  <CardContent className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <IconCalendar className="size-4 text-muted-foreground" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{dl.title}</p>
                      <p className="text-xs text-muted-foreground">{dl.class}</p>
                    </div>
                    <Badge variant="outline" size="sm">Due {dl.dueDate}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* ── Teacher feedback (teacher + parent) ── */}
        {(isTeacher || isParent) && (
          <>
            <h2 className="text-section-header mb-3">Teacher Feedback</h2>
            <div className="space-y-3 mb-8">
              {student.teacherFeedback.map((fb) => (
                <Card key={fb.date + fb.teacher}>
                  <CardContent>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{fb.teacher}</span>
                      <span className="text-xs text-muted-foreground">{fb.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{fb.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* ── Admin: aggregate-only notice ── */}
        {isAdmin && (
          <Card className="mb-8 border-dashed">
            <CardContent className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <IconChartBar className="size-4 text-muted-foreground" stroke={1.75} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Aggregate view</p>
                <p className="text-xs text-muted-foreground">
                  As an administrator, you see grade trajectory and engagement metrics. Individual session data and teacher feedback are visible to the assigned teacher.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </ContentArea>
    </>
  )
}
