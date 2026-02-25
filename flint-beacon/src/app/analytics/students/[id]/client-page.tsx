'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  BookOpen,
  Star,
  AlertTriangle,
  Target,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Users,
  Zap,
  MessageCircle,
  Calendar,
  ChevronDown,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockStudents, mockActivities, mockGradebookEntries } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'

/* ── Score helpers ── */
function getScore(studentIdx: number, activityIdx: number): number | null {
  const seed = (studentIdx * 7 + activityIdx * 13) % 100
  if (seed < 8) return null
  return 40 + ((studentIdx * 31 + activityIdx * 17) % 55)
}

function getScoreColor(score: number | null): string {
  if (score === null) return 'text-muted-foreground'
  if (score >= 80) return 'text-ui-green'
  if (score >= 60) return 'text-ui-orange'
  return 'text-destructive'
}

function getBarColor(score: number): string {
  if (score >= 80) return 'bg-ui-green'
  if (score >= 60) return 'bg-ui-orange'
  return 'bg-destructive'
}

/* ── Mock class averages for comparison ── */
function getClassAverage(classId: string): number {
  const map: Record<string, number> = {
    '11th-grade-physics': 74,
    'ap-english': 82,
    'algebra': 71,
    'geometry': 76,
    'world-history': 79,
  }
  return map[classId] || 75
}

/* ── Mock weekly scores for trend chart ── */
function getWeeklyScores(studentId: string): { week: string; score: number; classAvg: number }[] {
  const baseScore = mockStudents.find((s) => s.id === studentId)?.overallScore || 75
  const trend = mockStudents.find((s) => s.id === studentId)?.trend
  const weeks = ['Jan 6', 'Jan 13', 'Jan 20', 'Jan 27', 'Feb 3', 'Feb 10', 'Feb 17']
  return weeks.map((week, i) => {
    const offset = trend === 'up' ? i * 3 - 10 : trend === 'down' ? -i * 2 + 6 : ((i % 3) - 1) * 2
    return {
      week,
      score: Math.max(40, Math.min(100, baseScore + offset + ((i * 7) % 5) - 2)),
      classAvg: 73 + ((i * 3) % 6),
    }
  })
}

/* ── Mock recommended activities ── */
function getRecommendedActivities(student: typeof mockStudents[0]) {
  const recommendations = [
    {
      id: 'rec-1',
      title: 'Practice: Algebraic Expressions',
      type: 'Practice',
      subject: 'Math',
      difficulty: 'Adaptive',
      reason: `Targets ${student.areasOfGrowth?.[0] || 'key growth areas'} with scaffolded exercises`,
      estimatedTime: '20 min',
      matchScore: 95,
    },
    {
      id: 'rec-2',
      title: 'Interactive Lab: Force & Motion',
      type: 'Simulation',
      subject: 'Physics',
      difficulty: 'Medium',
      reason: `Reinforces ${student.strengths?.[0] || 'core concepts'} through hands-on exploration`,
      estimatedTime: '30 min',
      matchScore: 88,
    },
    {
      id: 'rec-3',
      title: 'Reading Comprehension: Scientific Method',
      type: 'Reading',
      subject: 'Science',
      difficulty: 'Medium',
      reason: `Builds ${student.areasOfGrowth?.[1] || 'analytical skills'} through structured reading`,
      estimatedTime: '15 min',
      matchScore: 82,
    },
    {
      id: 'rec-4',
      title: 'Group Discussion: Problem Solving Strategies',
      type: 'Collaborative',
      subject: 'General',
      difficulty: 'Easy',
      reason: `Leverages ${student.strengths?.[0] || 'collaboration skills'} while building confidence`,
      estimatedTime: '25 min',
      matchScore: 78,
    },
  ]
  return recommendations
}

/* ── AI assessment generators ── */
function getDetailedAssessment(student: typeof mockStudents[0]) {
  if (student.trend === 'down') {
    return {
      summary: `${student.name} has shown a declining performance trend over the past 4 weeks, with scores dropping an average of 8 points. The most significant challenges are in ${student.areasOfGrowth?.join(' and ') || 'several areas'}. This pattern suggests the student may be struggling with foundational concepts that are building on each other, creating a compounding effect.`,
      keyFindings: [
        `Scores have declined from ${(student.overallScore || 70) + 12}% to ${student.overallScore}% over the last month`,
        `Strongest performance is in ${student.strengths?.[0] || 'hands-on'} activities (avg 15% higher than other formats)`,
        `${student.areasOfGrowth?.[0] || 'Key concept areas'} scores are consistently 20+ points below class average`,
        `Engagement metrics show decreased Sparky usage, suggesting reduced self-directed study`,
      ],
      actionPlan: [
        { step: 1, action: 'Schedule a one-on-one check-in', detail: `Meet with ${student.name} to discuss recent challenges and identify any non-academic factors affecting performance. Ask open-ended questions about their confidence level.`, timeline: 'This week', priority: 'high' as const },
        { step: 2, action: `Assign targeted practice in ${student.areasOfGrowth?.[0] || 'weak areas'}`, detail: `Use Sparky to generate 3 adaptive practice sets focused on foundational concepts. Start at a lower difficulty level to rebuild confidence.`, timeline: 'Next 2 weeks', priority: 'high' as const },
        { step: 3, action: 'Pair with a peer mentor', detail: `Consider pairing with ${mockStudents.find((s) => s.trend === 'up')?.name || 'a high-performing peer'} for collaborative study sessions. Peer learning can bridge gaps effectively.`, timeline: 'Ongoing', priority: 'medium' as const },
        { step: 4, action: 'Monitor progress with weekly check-ins', detail: 'Set up a 5-minute weekly check-in to review progress on practice assignments. Adjust the support plan based on results.', timeline: 'Next 4 weeks', priority: 'medium' as const },
        { step: 5, action: 'Contact parent/guardian', detail: `Share progress report and action plan with ${student.name}'s family to align on support at home.`, timeline: 'Within 1 week', priority: 'low' as const },
      ],
    }
  }

  if (student.trend === 'up') {
    return {
      summary: `${student.name} is demonstrating strong upward momentum, with consistent improvement across ${student.strengths?.length || 2} key skill areas. Their ${student.strengths?.[0] || 'primary'} skills are particularly noteworthy, scoring well above the class average. This trajectory suggests readiness for more challenging material.`,
      keyFindings: [
        `Overall score improved from ${(student.overallScore || 85) - 10}% to ${student.overallScore}% over the last month`,
        `${student.strengths?.[0] || 'Key'} scores are 18% above the class average`,
        `Completion rate is 100% with an average submission 1.5 days before deadline`,
        `High engagement with Sparky — uses it proactively for review and extension work`,
      ],
      actionPlan: [
        { step: 1, action: 'Introduce extension challenges', detail: `${student.name} is ready for above-grade-level material. Assign 1-2 enrichment activities per week that build on their ${student.strengths?.[0] || 'strongest'} skills.`, timeline: 'This week', priority: 'high' as const },
        { step: 2, action: `Address ${student.areasOfGrowth?.[0] || 'growth areas'} proactively`, detail: `While overall performance is strong, targeted practice in ${student.areasOfGrowth?.[0] || 'specific areas'} will prevent potential plateaus.`, timeline: 'Next 2 weeks', priority: 'medium' as const },
        { step: 3, action: 'Consider peer leadership role', detail: `${student.name} could mentor struggling students, which reinforces their own understanding while helping classmates.`, timeline: 'Ongoing', priority: 'medium' as const },
        { step: 4, action: 'Set stretch goals together', detail: `Meet with ${student.name} to collaboratively set ambitious but achievable goals for the rest of the term.`, timeline: 'This week', priority: 'low' as const },
      ],
    }
  }

  // Stable
  return {
    summary: `${student.name} is performing steadily at ${student.overallScore}%, which is ${(student.overallScore || 75) >= 75 ? 'above' : 'near'} the class average. They demonstrate solid ${student.strengths?.[0] || 'foundational'} skills but have room for growth in ${student.areasOfGrowth?.[0] || 'certain areas'}. With targeted support, there's strong potential for improvement.`,
    keyFindings: [
      `Consistent scores around ${student.overallScore}% with minimal variance (±3 points)`,
      `${student.strengths?.[0] || 'Key'} performance is on par with class average`,
      `${student.areasOfGrowth?.[0] || 'Growth areas'} represent the biggest opportunity for score improvement`,
      `Regular Sparky usage but primarily for homework help rather than proactive study`,
    ],
    actionPlan: [
      { step: 1, action: `Focus on ${student.areasOfGrowth?.[0] || 'growth areas'}`, detail: `Create a focused 2-week plan targeting ${student.areasOfGrowth?.[0] || 'key gaps'} with daily 10-minute practice sessions.`, timeline: 'Starting now', priority: 'high' as const },
      { step: 2, action: 'Increase challenge level gradually', detail: `${student.name} may be coasting. Introduce slightly harder variants of activities to stimulate growth.`, timeline: 'Next 2 weeks', priority: 'medium' as const },
      { step: 3, action: 'Encourage deeper Sparky engagement', detail: 'Guide them to use Sparky for conceptual exploration, not just answer-checking. This builds deeper understanding.', timeline: 'Ongoing', priority: 'medium' as const },
      { step: 4, action: 'Set specific improvement targets', detail: `Work with ${student.name} to set a goal of reaching ${(student.overallScore || 75) + 5}% by end of term with a clear plan.`, timeline: 'This week', priority: 'low' as const },
    ],
  }
}

export default function StudentProfilePage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const params = useParams()
  const studentId = params.id as string
  const student = mockStudents.find((s) => s.id === studentId) || mockStudents[0]
  const studentClasses = mockClasses.filter((c) => student.classIds.includes(c.id))
  const studentEntries = mockGradebookEntries.filter((e) => e.studentId === student.id)
  const weeklyScores = getWeeklyScores(student.id)
  const recommendations = getRecommendedActivities(student)
  const assessment = getDetailedAssessment(student)

  const [compareClassId, setCompareClassId] = useState(studentClasses[0]?.id || '')

  const TrendIcon = student.trend === 'up' ? TrendingUp : student.trend === 'down' ? TrendingDown : Minus
  const trendColor = student.trend === 'up' ? 'text-ui-green' : student.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
  const trendLabel = student.trend === 'up' ? 'Improving' : student.trend === 'down' ? 'Declining' : 'Stable'

  // Comparison data per class
  const classComparisons = studentClasses.map((cls) => {
    const classAvg = getClassAverage(cls.id)
    const classActivities = mockActivities.filter((a) => a.classIds.includes(cls.id))
    const studentIdx = mockStudents.findIndex((s) => s.id === student.id)
    const studentScores = classActivities
      .map((_, ai) => getScore(studentIdx, ai))
      .filter((s): s is number => s !== null)
    const studentAvg = studentScores.length > 0 ? Math.round(studentScores.reduce((a, b) => a + b, 0) / studentScores.length) : null
    const diff = studentAvg !== null ? studentAvg - classAvg : null

    return { cls, classAvg, studentAvg, diff, activitiesCompleted: studentScores.length, totalActivities: classActivities.length }
  })

  // Build per-skill comparison data
  const skillAreas = [
    { label: 'Critical Thinking', student: 85, classAvg: 72 },
    { label: 'Problem Solving', student: 78, classAvg: 74 },
    { label: 'Written Communication', student: 82, classAvg: 77 },
    { label: 'Lab Skills', student: 65, classAvg: 71 },
    { label: 'Collaboration', student: 90, classAvg: 80 },
    { label: 'Test Performance', student: (student.overallScore || 75) - 2, classAvg: 73 },
  ]

  // Sparkline-style trend chart max height
  const chartMax = Math.max(...weeklyScores.map((w) => Math.max(w.score, w.classAvg)))
  const chartMin = Math.min(...weeklyScores.map((w) => Math.min(w.score, w.classAvg))) - 5

  return (
    <>
      <PageHeader
        title={student.name}
        breadcrumbs={[
          { label: 'Analytics', href: '/analytics' },
          { label: student.name },
        ]}
        actions={
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-foreground text-background border-none cursor-pointer transition-colors hover:bg-foreground/90">
            <MessageCircle className="size-4" />
            Message student
          </button>
        }
      />
      <ContentArea>
        {/* ═══ Student Header ═══ */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 pb-6 border-b border-border">
          {student.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xl font-semibold flex-shrink-0">
              {student.initials}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground mb-1">{student.name}</h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {studentClasses.map((c) => c.name).join(', ')}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                Last active: {student.lastActive}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-semibold text-foreground">{student.overallScore || '—'}%</div>
              <div className={cn('flex items-center gap-1 text-sm font-medium justify-center', trendColor)}>
                <TrendIcon className="size-4" />
                {trendLabel}
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-muted-foreground">
                {studentEntries.filter((e) => e.status === 'completed').length}
                <span className="text-sm font-normal">/{studentEntries.length}</span>
              </div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-muted-foreground">12</div>
              <div className="text-xs text-muted-foreground">Sparky chats</div>
            </div>
          </div>
        </div>

        {/* ═══ Main Tabs ═══ */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList variant="line" className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="comparison">Class Comparison</TabsTrigger>
            <TabsTrigger value="action-plan">AI Action Plan</TabsTrigger>
            <TabsTrigger value="recommendations">Recommended Activities</TabsTrigger>
            <TabsTrigger value="history">Activity History</TabsTrigger>
          </TabsList>

          {/* ═══ TAB: Overview ═══ */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Sparky AI Assessment Summary */}
                <div className="p-5 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Sparky&apos;s Assessment</p>
                    <p className="text-[13px] text-muted-foreground leading-relaxed mb-3">
                      {assessment.summary}
                    </p>
                    <Link href="#" onClick={(e) => { e.preventDefault() }} className="text-xs font-medium text-primary no-underline hover:underline">
                      View full action plan →
                    </Link>
                  </div>
                </div>

                {/* Performance Trend Chart */}
                <Card className="p-5 gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Performance Trend</h3>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-0.5 bg-foreground rounded" /> {student.name}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-0.5 bg-muted-foreground/30 rounded" /> Class avg
                      </span>
                    </div>
                  </div>
                  {/* CSS chart */}
                  <div className="relative h-40">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[100, 80, 60, 40].map((val) => (
                        <div key={val} className="flex items-center gap-2">
                          <span className="text-[11px] text-muted-foreground w-6 text-right">{val}</span>
                          <div className="flex-1 border-t border-border/50" />
                        </div>
                      ))}
                    </div>
                    {/* Bars */}
                    <div className="absolute inset-0 pl-8 flex items-end gap-1">
                      {weeklyScores.map((w, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                          <div className="w-full flex items-end justify-center gap-0.5" style={{ height: '128px' }}>
                            {/* Student bar */}
                            <div
                              className={cn('w-3 rounded-t transition-all', getBarColor(w.score))}
                              style={{ height: `${((w.score - chartMin) / (chartMax - chartMin)) * 100}%` }}
                              title={`${student.name}: ${w.score}%`}
                            />
                            {/* Class avg bar */}
                            <div
                              className="w-3 rounded-t bg-muted-foreground/20"
                              style={{ height: `${((w.classAvg - chartMin) / (chartMax - chartMin)) * 100}%` }}
                              title={`Class avg: ${w.classAvg}%`}
                            />
                          </div>
                          <span className="text-[9px] text-muted-foreground whitespace-nowrap">{w.week}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Strengths & Growth Areas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="p-4 gap-3">
                    <div className="flex items-center gap-2">
                      <Star className="size-4 text-ui-green" />
                      <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {student.strengths?.map((s) => (
                        <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-ui-green/10 text-ui-green font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </Card>
                  <Card className="p-4 gap-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="size-4 text-ui-orange" />
                      <h3 className="text-sm font-semibold text-foreground">Areas of Growth</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {student.areasOfGrowth?.map((a) => (
                        <span key={a} className="text-xs px-2.5 py-1 rounded-full bg-ui-orange/10 text-ui-orange font-medium">
                          {a}
                        </span>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Key Findings */}
                <Card className="p-5 gap-3">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Lightbulb className="size-4 text-ui-orange" />
                    Key Findings
                  </h3>
                  <ul className="space-y-2">
                    {assessment.keyFindings.map((finding, i) => (
                      <li key={i} className="flex items-start gap-2 text-[13px] text-muted-foreground leading-relaxed">
                        <CheckCircle2 className="size-3.5 text-primary flex-shrink-0 mt-0.5" />
                        {finding}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* ═══ Right Sidebar ═══ */}
              <div className="space-y-4">
                {/* Per-class scores */}
                <Card className="p-4 gap-3">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <BarChart3 className="size-4" />
                    Performance by Class
                  </h3>
                  <div className="space-y-3">
                    {classComparisons.map(({ cls, classAvg, studentAvg, diff }) => (
                      <div key={cls.id} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Link href={`/classes/${cls.id}`} className="flex items-center gap-1.5 no-underline">
                            <span className="text-sm">{cls.emoji}</span>
                            <span className="text-xs font-medium text-foreground">{cls.name}</span>
                          </Link>
                          <span className={cn('text-xs font-semibold', getScoreColor(studentAvg))}>
                            {studentAvg ?? '—'}%
                          </span>
                        </div>
                        {/* Comparison bar */}
                        <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={cn('absolute left-0 top-0 h-full rounded-full', studentAvg !== null ? getBarColor(studentAvg) : 'bg-muted-foreground/20')}
                            style={{ width: `${studentAvg ?? 0}%` }}
                          />
                          {/* Class avg marker */}
                          <div
                            className="absolute top-0 h-full w-0.5 bg-foreground/50"
                            style={{ left: `${classAvg}%` }}
                            title={`Class avg: ${classAvg}%`}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>Class avg: {classAvg}%</span>
                          {diff !== null && (
                            <span className={cn('font-medium', diff >= 0 ? 'text-ui-green' : 'text-destructive')}>
                              {diff >= 0 ? '+' : ''}{diff} pts
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Quick Stats */}
                <Card className="p-4 gap-3">
                  <h3 className="text-sm font-semibold text-foreground">Quick Stats</h3>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-muted-foreground">Activities completed</span>
                      <span className="text-sm font-semibold text-foreground">
                        {studentEntries.filter((e) => e.status === 'completed').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-muted-foreground">Avg submission time</span>
                      <span className="text-sm font-semibold text-foreground">On time</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-muted-foreground">Sparky interactions</span>
                      <span className="text-sm font-semibold text-foreground">12</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-muted-foreground">Attendance rate</span>
                      <span className="text-sm font-semibold text-foreground">96%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] text-muted-foreground">Missing assignments</span>
                      <span className="text-sm font-semibold text-foreground">
                        {studentEntries.filter((e) => e.status === 'not-started').length}
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Enrolled Classes */}
                <Card className="p-4 gap-3">
                  <h3 className="text-sm font-semibold text-foreground">Enrolled Classes</h3>
                  <div className="flex flex-col gap-2">
                    {studentClasses.map((cls) => (
                      <Link
                        key={cls.id}
                        href={`/classes/${cls.id}`}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary transition-colors no-underline"
                      >
                        <span className="text-base">{cls.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground">{cls.name}</div>
                          <div className="text-xs text-muted-foreground">{cls.subject}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* ═══ TAB: Class Comparison ═══ */}
          <TabsContent value="comparison">
            <div className="space-y-8">
              {/* Class selector for comparison */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">Compare in:</span>
                <div className="flex gap-2">
                  {studentClasses.map((cls) => (
                    <button
                      key={cls.id}
                      onClick={() => setCompareClassId(cls.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all',
                        compareClassId === cls.id
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card text-foreground border-border hover:bg-secondary'
                      )}
                    >
                      <span>{cls.emoji}</span>
                      {cls.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Score Comparison */}
                <Card className="p-5 gap-4">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <BarChart3 className="size-4" />
                    Score vs. Class Average
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto rounded-full border-4 border-primary flex items-center justify-center mb-2">
                        <span className="text-2xl font-semibold text-foreground">{student.overallScore}%</span>
                      </div>
                      <p className="text-xs font-medium text-foreground">{student.name}</p>
                    </div>
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto rounded-full border-4 border-muted-foreground/30 flex items-center justify-center mb-2">
                        <span className="text-2xl font-semibold text-muted-foreground">{getClassAverage(compareClassId)}%</span>
                      </div>
                      <p className="text-xs font-medium text-muted-foreground">Class Average</p>
                    </div>
                  </div>
                  <div className="text-center pt-2 border-t border-border">
                    {(() => {
                      const diff = (student.overallScore || 0) - getClassAverage(compareClassId)
                      return (
                        <span className={cn('text-sm font-semibold', diff >= 0 ? 'text-ui-green' : 'text-destructive')}>
                          {diff >= 0 ? '+' : ''}{diff} points {diff >= 0 ? 'above' : 'below'} class average
                        </span>
                      )
                    })()}
                  </div>
                </Card>

                {/* Rank in Class */}
                <Card className="p-5 gap-4">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Users className="size-4" />
                    Class Standing
                  </h3>
                  <div className="text-center py-4">
                    <div className="text-5xl font-semibold text-foreground mb-1">
                      {student.overallScore && student.overallScore >= 90 ? '3rd' : student.overallScore && student.overallScore >= 80 ? '8th' : student.overallScore && student.overallScore >= 70 ? '15th' : '22nd'}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      out of {mockClasses.find((c) => c.id === compareClassId)?.studentCount || 28} students
                    </p>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Percentile</span>
                      <span className="font-semibold text-foreground">
                        {student.overallScore && student.overallScore >= 90 ? '90th' : student.overallScore && student.overallScore >= 80 ? '72nd' : student.overallScore && student.overallScore >= 70 ? '46th' : '21st'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Top score in class</span>
                      <span className="font-semibold text-foreground">96%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Median score</span>
                      <span className="font-semibold text-foreground">{getClassAverage(compareClassId)}%</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Skill-by-Skill Comparison */}
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Skill-by-Skill Comparison</h3>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-primary" /> {student.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-muted-foreground/20" /> Class average
                  </span>
                </div>
                <div className="space-y-4">
                  {skillAreas.map((skill) => (
                    <div key={skill.label} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">{skill.label}</span>
                        <div className="flex items-center gap-3 text-xs">
                          <span className={cn('font-semibold', getScoreColor(skill.student))}>{skill.student}%</span>
                          <span className="text-muted-foreground">vs {skill.classAvg}%</span>
                          <span className={cn('font-medium', skill.student >= skill.classAvg ? 'text-ui-green' : 'text-destructive')}>
                            {skill.student >= skill.classAvg ? '+' : ''}{skill.student - skill.classAvg}
                          </span>
                        </div>
                      </div>
                      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                        {/* Class avg (background) */}
                        <div
                          className="absolute left-0 top-0 h-full rounded-full bg-muted-foreground/20"
                          style={{ width: `${skill.classAvg}%` }}
                        />
                        {/* Student (foreground) */}
                        <div
                          className="absolute left-0 top-0 h-full rounded-full bg-primary"
                          style={{ width: `${skill.student}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Score Distribution */}
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Score Distribution in Class</h3>
                <p className="text-xs text-muted-foreground">Where {student.name} falls in the class score distribution</p>
                <div className="flex items-end gap-1 h-32 pt-4">
                  {[
                    { range: '0-49', count: 2 },
                    { range: '50-59', count: 3 },
                    { range: '60-69', count: 5 },
                    { range: '70-79', count: 8 },
                    { range: '80-89', count: 6 },
                    { range: '90-100', count: 4 },
                  ].map((bucket) => {
                    const isStudentBucket = student.overallScore !== undefined && (
                      (bucket.range === '90-100' && student.overallScore >= 90) ||
                      (bucket.range === '80-89' && student.overallScore >= 80 && student.overallScore < 90) ||
                      (bucket.range === '70-79' && student.overallScore >= 70 && student.overallScore < 80) ||
                      (bucket.range === '60-69' && student.overallScore >= 60 && student.overallScore < 70) ||
                      (bucket.range === '50-59' && student.overallScore >= 50 && student.overallScore < 60) ||
                      (bucket.range === '0-49' && student.overallScore < 50)
                    )
                    return (
                      <div key={bucket.range} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[11px] text-muted-foreground">{bucket.count}</span>
                        <div
                          className={cn(
                            'w-full rounded-t transition-all',
                            isStudentBucket ? 'bg-primary' : 'bg-secondary'
                          )}
                          style={{ height: `${(bucket.count / 8) * 100}%` }}
                        />
                        <span className="text-[9px] text-muted-foreground">{bucket.range}</span>
                      </div>
                    )
                  })}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                  <span className="w-3 h-3 rounded bg-primary" />
                  <span>{student.name}&apos;s score range is highlighted</span>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ TAB: AI Action Plan ═══ */}
          <TabsContent value="action-plan">
            <div className="max-w-3xl space-y-6">
              {/* Sparky full assessment */}
              <div className="p-5 rounded-xl bg-sparky-100 border border-sparky-border">
                <div className="flex items-start gap-3 mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">Sparky&apos;s Detailed Assessment</p>
                    <Badge variant="secondary" className="text-[11px] mb-2">
                      {student.trend === 'down' ? 'Needs Intervention' : student.trend === 'up' ? 'Excelling' : 'On Track'}
                    </Badge>
                  </div>
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {assessment.summary}
                </p>
              </div>

              {/* Key Findings */}
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Lightbulb className="size-4 text-ui-orange" />
                  Key Findings
                </h3>
                <div className="space-y-3">
                  {assessment.keyFindings.map((finding, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                      <CheckCircle2 className="size-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-[13px] text-foreground leading-relaxed">{finding}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Action Plan Steps */}
              <div>
                <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-4 flex items-center gap-2">
                  <Target className="size-4" />
                  Recommended Action Plan
                </h3>
                <div className="space-y-4">
                  {assessment.actionPlan.map((item) => (
                    <Card key={item.step} className="p-5 gap-3">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0',
                          item.priority === 'high' ? 'bg-destructive/10 text-destructive' : item.priority === 'medium' ? 'bg-ui-orange/10 text-ui-orange' : 'bg-secondary text-muted-foreground'
                        )}>
                          {item.step}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-foreground">{item.action}</h4>
                            <Badge variant={item.priority === 'high' ? 'destructive' : 'secondary'} className="text-[11px]">
                              {item.priority} priority
                            </Badge>
                          </div>
                          <p className="text-[13px] text-muted-foreground leading-relaxed mb-2">{item.detail}</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="size-3" />
                            {item.timeline}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Progress checkpoint */}
              <div className="p-4 rounded-xl bg-secondary/50 border border-border flex items-center gap-3">
                <Zap className="size-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Next Check-in</p>
                  <p className="text-xs text-muted-foreground">
                    Sparky will reassess {student.name}&apos;s progress after 2 weeks and update this action plan with new recommendations.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ═══ TAB: Recommended Activities ═══ */}
          <TabsContent value="recommendations">
            <div className="max-w-3xl space-y-6">
              <div className="p-4 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Personalized Recommendations</p>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    Based on {student.name}&apos;s performance data, learning patterns, and growth areas, Sparky recommends these activities to support their success.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {recommendations.map((rec) => (
                  <Card key={rec.id} className="p-5 gap-4 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-sm font-semibold text-foreground">{rec.title}</h3>
                          <Badge variant="outline" className="text-[11px]">{rec.type}</Badge>
                          <Badge variant="secondary" className="text-[11px]">{rec.difficulty}</Badge>
                        </div>
                        <p className="text-[13px] text-muted-foreground leading-relaxed mb-3">
                          {rec.reason}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="size-3" />
                            {rec.subject}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3" />
                            {rec.estimatedTime}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <div className={cn(
                          'w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold',
                          rec.matchScore >= 90 ? 'bg-ui-green/10 text-ui-green' : rec.matchScore >= 80 ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'
                        )}>
                          {rec.matchScore}%
                        </div>
                        <span className="text-[11px] text-muted-foreground">Match</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-border">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
                        Assign to {student.name.split(' ')[0]}
                      </button>
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                        Preview
                      </button>
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                        <Lightbulb className="size-3" />
                        More like this
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              <button className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-sm font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                <Zap className="size-4 text-primary" />
                Ask Sparky for more recommendations
              </button>
            </div>
          </TabsContent>

          {/* ═══ TAB: Activity History ═══ */}
          <TabsContent value="history">
            <div className="space-y-6">
              {/* Summary cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="p-4 gap-1">
                  <span className="text-xs text-muted-foreground">Total Activities</span>
                  <span className="text-2xl font-semibold text-foreground">{studentEntries.length}</span>
                </Card>
                <Card className="p-4 gap-1">
                  <span className="text-xs text-muted-foreground">Completed</span>
                  <span className="text-2xl font-semibold text-ui-green">{studentEntries.filter((e) => e.status === 'completed').length}</span>
                </Card>
                <Card className="p-4 gap-1">
                  <span className="text-xs text-muted-foreground">In Progress</span>
                  <span className="text-2xl font-semibold text-ui-orange">{studentEntries.filter((e) => e.status === 'in-progress').length}</span>
                </Card>
                <Card className="p-4 gap-1">
                  <span className="text-xs text-muted-foreground">Not Started</span>
                  <span className="text-2xl font-semibold text-destructive">{studentEntries.filter((e) => e.status === 'not-started').length}</span>
                </Card>
              </div>

              {/* Full activity table */}
              <div className="rounded-xl border border-border overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Activity</th>
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Class</th>
                      <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Score</th>
                      <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Class Avg</th>
                      <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">vs Class</th>
                      <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Status</th>
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {studentEntries.map((entry, i) => {
                      const activity = mockActivities.find((a) => a.id === entry.activityId)
                      const actClassAvg = activity?.averageScore || 75
                      const diff = entry.score !== null ? entry.score - actClassAvg : null
                      return (
                        <tr key={i} className="transition-colors hover:bg-secondary/30">
                          <td className="px-4 py-3">
                            <Link href={`/activities/${entry.activityId}`} className="text-sm font-medium text-foreground no-underline hover:underline">
                              {activity?.title || entry.activityId}
                            </Link>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs text-muted-foreground">{activity?.subject}</span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {entry.score !== null ? (
                              <span className={cn('text-sm font-semibold', getScoreColor(entry.score))}>
                                {entry.score}%
                              </span>
                            ) : (
                              <span className="text-sm text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="text-sm text-muted-foreground">{actClassAvg}%</span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {diff !== null ? (
                              <span className={cn('text-xs font-semibold', diff >= 0 ? 'text-ui-green' : 'text-destructive')}>
                                {diff >= 0 ? '+' : ''}{diff}
                              </span>
                            ) : (
                              <span className="text-sm text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={cn(
                              'text-[11px] font-semibold px-2 py-0.5 rounded-full',
                              entry.status === 'completed' ? 'bg-ui-green/10 text-ui-green' : entry.status === 'in-progress' ? 'bg-ui-orange/10 text-ui-orange' : 'bg-secondary text-muted-foreground'
                            )}>
                              {entry.status === 'completed' ? 'Completed' : entry.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {entry.submittedAt ? new Date(entry.submittedAt).toLocaleDateString() : '—'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </ContentArea>
    </>
  )
}
