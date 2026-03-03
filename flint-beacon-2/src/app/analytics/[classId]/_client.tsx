'use client'

import Link from 'next/link'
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

interface Props { classId: string }

export default function ClassAnalyticsClient({ classId }: Props) {
  const { isStudent } = useRole()
  const gradebook = useGradebook()

  if (isStudent) return <StudentBlockedPage />

  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const classStudents = mockStudents.filter((s) => s.classIds.includes(classId))
  const classActivities = beaconActivities.filter((a) => a.classIds.includes(classId))
  const activityIds = classActivities.map((a) => a.id)

  const studentData = classStudents.map((s) => ({
    student: s,
    average: gradebook.getStudentAverage(s.id, activityIds),
  })).sort((a, b) => (b.average ?? 0) - (a.average ?? 0))

  const scoredStudents = studentData.filter(d => d.average !== null)
  const avgScore = scoredStudents.length > 0
    ? Math.round(scoredStudents.reduce((sum, d) => sum + (d.average ?? 0), 0) / scoredStudents.length)
    : null

  const distribution = {
    high: studentData.filter(d => d.average !== null && d.average >= 80).length,
    mid: studentData.filter(d => d.average !== null && d.average >= 60 && d.average < 80).length,
    low: studentData.filter(d => d.average !== null && d.average < 60).length,
    missing: studentData.filter(d => d.average === null).length,
  }

  return (
    <>
      <PageHeader
        title={`${cls.emoji} ${cls.name}`}
        description={`${cls.grade} · ${cls.subject}`}
        breadcrumbs={[
          { label: 'Analytics', href: '/analytics' },
          { label: cls.name },
        ]}
      />
      <ContentArea>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard label="Class Average" value={avgScore !== null ? `${avgScore}%` : '\u2014'} />
          <MetricCard label="Students" value={classStudents.length} />
          <MetricCard label="Activities" value={classActivities.length} />
          <MetricCard label="Completion Rate" value="87%" />
        </div>

        {/* Score Distribution */}
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Score Distribution</h2>
        <div className="flex items-end gap-2 h-24 mb-8">
          {[
            { label: '80%+', count: distribution.high, color: 'bg-status-green' },
            { label: '60-79%', count: distribution.mid, color: 'bg-secondary' },
            { label: '<60%', count: distribution.low, color: 'bg-destructive' },
            { label: 'Missing', count: distribution.missing, color: 'bg-border' },
          ].map((bar) => {
            const maxCount = Math.max(distribution.high, distribution.mid, distribution.low, distribution.missing, 1)
            const height = Math.max((bar.count / maxCount) * 100, 4)
            return (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-semibold text-foreground">{bar.count}</span>
                <div className={cn('w-full rounded-t-md', bar.color)} style={{ height: `${height}%` }} />
                <span className="text-[0.625rem] text-muted-foreground">{bar.label}</span>
              </div>
            )
          })}
        </div>

        {/* Student Table */}
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Student Performance</h2>
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grade</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Average</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {studentData.map(({ student, average }) => (
                <tr key={student.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/analytics/students/${student.id}`} className="flex items-center gap-2.5 no-underline">
                      {student.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-[11px] font-semibold text-muted-foreground border border-black/[0.03] dark:border-white/[0.03]">
                          {student.initials}
                        </div>
                      )}
                      <span className="text-sm font-medium text-foreground">{student.name}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{student.grade || '\u2014'}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn('text-sm font-semibold inline-block px-2 py-0.5 rounded', getScoreColor(average))}>
                      {average !== null ? `${average}%` : '\u2014'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentArea>
    </>
  )
}
