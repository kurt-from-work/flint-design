'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockClasses } from '@/common/constants'
import { mockStudents, mockActivities } from '@/common/mock-data'
import { ScoreKeyLegend } from '@/client/components/score-key-legend'

export default function ClassAnalyticsPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const params = useParams()
  const classId = params.classId as string
  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const classStudents = mockStudents.filter((s) => s.classIds.includes(cls.id))
  const classActivities = mockActivities.filter((a) => a.classIds.includes(cls.id))

  return (
    <>
      <PageHeader
        title={`Analytics — ${cls.name}`}
        breadcrumbs={[
          { label: 'Analytics', href: '/analytics' },
          { label: cls.name },
        ]}
      />
      <ContentArea>
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <Card className="p-4 gap-1">
            <div className="text-xs text-muted-foreground">Students</div>
            <div className="text-2xl font-semibold text-foreground">{cls.studentCount}</div>
          </Card>
          <Card className="p-4 gap-1">
            <div className="text-xs text-muted-foreground">Avg Score</div>
            <div className="text-2xl font-semibold text-ui-orange">74%</div>
          </Card>
          <Card className="p-4 gap-1">
            <div className="text-xs text-muted-foreground">Activities</div>
            <div className="text-2xl font-semibold text-foreground">{classActivities.length}</div>
          </Card>
          <Card className="p-4 gap-1">
            <div className="text-xs text-muted-foreground">Completion</div>
            <div className="text-2xl font-semibold text-foreground">87%</div>
          </Card>
        </div>

        <ScoreKeyLegend className="mb-6" />

        {/* Student performance table */}
        <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
          Student Performance
        </h2>
        <div className="rounded-xl border border-border overflow-hidden mb-8">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Student</th>
                <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Overall</th>
                <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Trend</th>
                <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Strengths</th>
                <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Growth Areas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {classStudents.map((student) => (
                <tr key={student.id} className="transition-colors hover:bg-secondary/30">
                  <td className="px-4 py-3">
                    <Link href={`/analytics/students/${student.id}`} className="flex items-center gap-2.5 no-underline">
                      {student.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                          {student.initials}
                        </div>
                      )}
                      <span className="text-sm font-medium text-foreground">{student.name}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn(
                      'text-sm font-semibold',
                      (student.overallScore || 0) >= 80 ? 'text-ui-green' : (student.overallScore || 0) >= 60 ? 'text-ui-orange' : 'text-destructive'
                    )}>
                      {student.overallScore || '—'}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {student.trend === 'up' && <TrendingUp className="size-4 text-ui-green mx-auto" />}
                    {student.trend === 'down' && <TrendingDown className="size-4 text-destructive mx-auto" />}
                    {student.trend === 'stable' && <Minus className="size-4 text-muted-foreground mx-auto" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {student.strengths?.map((s) => (
                        <span key={s} className="text-[11px] px-1.5 py-0.5 rounded bg-ui-green/10 text-ui-green font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {student.areasOfGrowth?.map((a) => (
                        <span key={a} className="text-[11px] px-1.5 py-0.5 rounded bg-ui-orange/10 text-ui-orange font-medium">
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart placeholder */}
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <BarChart3 className="size-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">
            Score trends over time, activity completion rates, and engagement patterns for {cls.name}.
          </p>
        </div>
      </ContentArea>
    </>
  )
}
