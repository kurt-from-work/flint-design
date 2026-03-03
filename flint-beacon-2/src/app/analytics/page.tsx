'use client'

import Link from 'next/link'
import {
  IconChevronRight,
  IconDownload,
  IconArrowRight,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { MetricCard } from '@/client/components/cards/metric-card'
import { InsightCard } from '@/client/components/cards/insight-card'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { EmptyState } from '@/client/components/empty-state'
import { mockClasses } from '@/common/constants'
import { teacherInsights, adminSchoolMetrics } from '@/common/mock-data'
import { cn } from '@/lib/utils'

const classScores: Record<string, number> = {
  'honors-chemistry-10': 84,
  'ap-chemistry-11': 79,
  'ap-chemistry-12': 88,
  'biology-9': 76,
  'honors-biology-10': 82,
  'ap-biology-11': 91,
  'ap-biology-12': 85,
  'ap-english-10': 87,
  'world-history-10': 78,
  'precalculus-honors-10': 81,
}

/* ── Teacher: Curriculum goals progress ── */

const teacherCurriculumGoals = [
  { name: 'AP Chemistry', coverage: 78, covered: 33, total: 42 },
  { name: 'AP Biology', coverage: 68, covered: 26, total: 38 },
  { name: 'Honors Biology', coverage: 85, covered: 23, total: 27 },
]

/* ── Admin: Department performance data ── */

const departments = [
  { name: 'Science', avgScore: 85, classes: 7, teachers: 3, trend: 'up' as const },
  { name: 'English', avgScore: 82, classes: 2, teachers: 1, trend: 'stable' as const },
  { name: 'Math', avgScore: 84, classes: 2, teachers: 1, trend: 'up' as const },
  { name: 'Social Studies', avgScore: 78, classes: 1, teachers: 1, trend: 'down' as const },
]

/* ── Admin: Curriculum frameworks coverage ── */

const curriculumGoals = [
  { name: 'AP Chemistry', coverage: 81, covered: 34, total: 42 },
  { name: 'AP Biology', coverage: 74, covered: 28, total: 38 },
  { name: 'Common Core English', coverage: 55, covered: 31, total: 56 },
]

/* ── Admin: School-wide insights ── */

const adminInsightList = [
  { id: 'ai-1', type: 'success' as const, title: 'Chemistry leads engagement', description: 'Chemistry department has a 92% average session completion rate — highest in the school.' },
  { id: 'ai-2', type: 'warning' as const, title: 'Inactive teachers', description: '3 teachers haven\'t created new activities in 2+ weeks. Consider reaching out.' },
  { id: 'ai-3', type: 'warning' as const, title: '7th grade engagement gap', description: '7th grade classes show 15% lower engagement than the school average.' },
  { id: 'ai-4', type: 'success' as const, title: 'Mastery rate climbing', description: 'AP Biology has the highest mastery rate at 89% — up 6% from last month.' },
]

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') return <IconTrendingUp className="size-3.5 text-status-green" stroke={2} />
  if (trend === 'down') return <IconTrendingDown className="size-3.5 text-status-red" stroke={2} />
  return <IconMinus className="size-3.5 text-muted-foreground" stroke={2} />
}

export default function AnalyticsPage() {
  const { isStudent, isAdmin, isParent, isNewUser, isTeacher } = useRole()
  if (isStudent || isParent) return <StudentBlockedPage />

  if (isNewUser) {
    return (
      <>
        <PageHeader
          title="Analytics"
          description={isAdmin ? 'School-wide performance analytics.' : 'Track student performance across your classes.'}
        />
        <ContentArea>
          <EmptyState
            icon={<IconTrendingUp className="size-5 text-muted-foreground" stroke={1.75} />}
            title="Analytics will appear here"
            description={
              isAdmin
                ? 'Once teachers create activities and students begin using them, performance data will populate this dashboard.'
                : 'Create your first activity and assign it to a class. Analytics will appear once students start working on it.'
            }
            actions={
              isAdmin
                ? [{ label: 'Invite Teachers', href: '/staff' }, { label: 'View Curriculum', href: '/curriculum', variant: 'outline' as const }]
                : [{ label: 'Create Activity', href: '/activities' }]
            }
          />
        </ContentArea>
      </>
    )
  }

  if (isAdmin) return <AdminAnalytics />
  return <TeacherAnalytics />
}

/* ══════════════════════════════════════════════
   TEACHER ANALYTICS — Class-level performance
   ══════════════════════════════════════════════ */

function TeacherAnalytics() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Track student performance across your classes."
      />
      <ContentArea>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <MetricCard label="Active Activities" value={12} />
          <MetricCard label="Avg. Class Score" value="84%" />
          <MetricCard label="Students Needing Help" value={5} />
          <MetricCard label="Sessions This Week" value={218} />
        </div>

        <h2 className="text-section-header mb-3">Class Performance</h2>
        <div className="rounded-xl border border-border divide-y divide-border mb-8">
          {mockClasses.map((cls) => (
            <Link
              key={cls.id}
              href={`/analytics/${cls.id}`}
              className="flex items-center gap-3 px-4 py-3 no-underline hover:bg-secondary/50 transition-colors group"
            >
              <span className="text-lg flex-shrink-0">{cls.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{cls.name}</p>
                <p className="text-xs text-muted-foreground">{cls.studentCount} students</p>
              </div>
              <span className="text-sm font-semibold text-foreground">{classScores[cls.id] || 80}%</span>
              <IconChevronRight className="size-4 text-muted-foreground" stroke={1.75} />
            </Link>
          ))}
        </div>

        {/* Curriculum Goals Progress */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-section-header">Curriculum Goals</h2>
          <Link href="/curriculum" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline no-underline">
            View full analysis
            <IconArrowRight className="size-3" stroke={1.75} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {teacherCurriculumGoals.map((goal) => (
            <Card key={goal.name}>
              <CardContent>
                <p className="text-sm font-semibold text-foreground mb-1">{goal.name}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>{goal.covered}/{goal.total} standards</span>
                  <span className="font-semibold text-foreground">{goal.coverage}%</span>
                </div>
                <Progress value={goal.coverage} />
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="text-section-header mb-3">Key Insights</h2>
        <div className="space-y-4">
          {teacherInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </ContentArea>
    </>
  )
}

/* ══════════════════════════════════════════════
   ADMIN ANALYTICS — School-wide dashboard
   ══════════════════════════════════════════════ */

function AdminAnalytics() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="School-wide performance analytics and department trends."
      >
        <Button variant="secondary" size="sm">
          <IconDownload className="size-4" stroke={1.75} />
          Export Report
        </Button>
      </PageHeader>
      <ContentArea>
        {/* School metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <MetricCard label="Total Students" value={adminSchoolMetrics.totalStudents} />
          <MetricCard label="Active Teachers" value={adminSchoolMetrics.activeTeachers} />
          <MetricCard label="Avg. Engagement" value={`${adminSchoolMetrics.avgEngagement}%`} />
          <MetricCard label="Curriculum Coverage" value={`${adminSchoolMetrics.curriculumCoverage}%`} />
        </div>

        {/* Department Performance */}
        <h2 className="text-section-header mb-3">Department Performance</h2>
        <div className="rounded-xl border border-border overflow-hidden mb-8">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left px-4 py-3 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Department</th>
                <th className="text-center px-4 py-3 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Avg Score</th>
                <th className="text-center px-4 py-3 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] hidden sm:table-cell">Classes</th>
                <th className="text-center px-4 py-3 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] hidden sm:table-cell">Teachers</th>
                <th className="text-center px-4 py-3 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {departments.map((dept) => (
                <tr key={dept.name} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{dept.name}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground text-center">{dept.avgScore}%</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground text-center hidden sm:table-cell">{dept.classes}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground text-center hidden sm:table-cell">{dept.teachers}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center">
                      <TrendIcon trend={dept.trend} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Curriculum Goals Progress */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-section-header">Curriculum Goals</h2>
          <Link href="/curriculum" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline no-underline">
            View full analysis
            <IconArrowRight className="size-3" stroke={1.75} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {curriculumGoals.map((goal) => (
            <Card key={goal.name}>
              <CardContent>
                <p className="text-sm font-semibold text-foreground mb-1">{goal.name}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>{goal.covered}/{goal.total} standards</span>
                  <span className="font-semibold text-foreground">{goal.coverage}%</span>
                </div>
                <Progress value={goal.coverage} />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* School-wide Insights */}
        <h2 className="text-section-header mb-3">School-wide Insights</h2>
        <div className="space-y-4 mb-8">
          {adminInsightList.map((insight) => (
            <Card key={insight.id}>
              <CardContent className="flex items-start gap-3">
                <div className={cn(
                  'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                  insight.type === 'success' ? 'bg-status-green' : 'bg-status-yellow'
                )} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{insight.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{insight.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-section-header mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link href="/staff" className="no-underline">
            <Card variant="interactive">
              <CardContent className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">View Staff Activity</span>
                <IconArrowRight className="size-4 text-muted-foreground" stroke={1.75} />
              </CardContent>
            </Card>
          </Link>
          <Link href="/curriculum" className="no-underline">
            <Card variant="interactive">
              <CardContent className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Manage Curriculum</span>
                <IconArrowRight className="size-4 text-muted-foreground" stroke={1.75} />
              </CardContent>
            </Card>
          </Link>
          <Card variant="interactive" className="cursor-pointer">
            <CardContent className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Export School Report</span>
              <IconDownload className="size-4 text-muted-foreground" stroke={1.75} />
            </CardContent>
          </Card>
        </div>
      </ContentArea>
    </>
  )
}
