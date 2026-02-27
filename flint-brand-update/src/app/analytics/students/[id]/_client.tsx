'use client'

import { IconTrendingUp, IconTrendingDown, IconMinus } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { useGradebook } from '@/client/components/gradebook-context'
import { mockClasses } from '@/common/constants'
import { beaconActivities, mockStudents } from '@/common/mock-data'
import { getScoreColor } from '@/lib/score-utils'
import { cn } from '@/lib/utils'

interface Props { studentId: string }

export default function StudentAnalyticsClient({ studentId }: Props) {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const student = mockStudents.find((s) => s.id === studentId) || mockStudents[0]
  const gradebook = useGradebook()
  const enrolledClasses = mockClasses.filter((c) => student.classIds.includes(c.id))

  const classPerformance = enrolledClasses.map((cls) => {
    const acts = beaconActivities.filter((a) => a.classIds.includes(cls.id))
    const avg = gradebook.getStudentAverage(student.id, acts.map(a => a.id))
    return { cls, avg, activityCount: acts.length }
  })

  const scoredClasses = classPerformance.filter(c => c.avg !== null)
  const overallAvg = scoredClasses.length > 0
    ? Math.round(scoredClasses.reduce((s, c) => s + (c.avg ?? 0), 0) / scoredClasses.length)
    : null

  const TrendIcon = student.trend === 'up' ? IconTrendingUp : student.trend === 'down' ? IconTrendingDown : IconMinus

  return (
    <>
      <PageHeader
        title={student.name}
        description={`${student.grade} · ${student.email || ''}`}
        breadcrumbs={[
          { label: 'Analytics', href: '/analytics' },
          { label: 'Students' },
          { label: student.name },
        ]}
      />
      <ContentArea>
        {/* Student header */}
        <div className="flex items-center gap-4 mb-8">
          {student.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-xl font-semibold text-muted-foreground border border-black/[0.03] dark:border-white/[0.03]">
              {student.initials}
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold text-foreground">{student.name}</h2>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              {student.grade}
              {student.trend && (
                <>
                  <span>&middot;</span>
                  <TrendIcon className="size-4" stroke={1.75} />
                  <span className="capitalize">{student.trend}</span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard label="Overall Average" value={overallAvg !== null ? `${overallAvg}%` : '\u2014'} />
          <MetricCard label="Classes Enrolled" value={enrolledClasses.length} />
          <MetricCard label="Trend" value={student.trend || 'stable'} />
          <MetricCard label="Last Active" value={student.lastActive || '\u2014'} />
        </div>

        {/* Performance by class */}
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Performance by Class</h2>
        <div className="rounded-xl border border-border overflow-hidden mb-8">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Activities</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Average</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {classPerformance.map(({ cls, avg, activityCount }) => (
                <tr key={cls.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{cls.emoji}</span>
                      <span className="text-sm font-medium text-foreground">{cls.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-muted-foreground">{activityCount}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn('text-sm font-semibold inline-block px-2 py-0.5 rounded', getScoreColor(avg))}>
                      {avg !== null ? `${avg}%` : '\u2014'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Strengths & Growth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {student.strengths && student.strengths.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Strengths</h2>
              <div className="space-y-2">
                {student.strengths.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 py-2 px-3 rounded-lg bg-status-green/[0.04] border border-border">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-green flex-shrink-0" />
                    <span className="text-sm text-foreground">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {student.areasOfGrowth && student.areasOfGrowth.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Areas of Growth</h2>
              <div className="space-y-2">
                {student.areasOfGrowth.map((a, i) => (
                  <div key={i} className="flex items-center gap-2 py-2 px-3 rounded-lg bg-destructive/[0.03] border border-border">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive flex-shrink-0" />
                    <span className="text-sm text-foreground">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ContentArea>
    </>
  )
}
