'use client'

import Link from 'next/link'
import { BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { InsightCard } from '@/client/components/cards/insight-card'
import { Card } from '@/components/ui/card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { RoleGate } from '@/client/components/role-gate'
import { cn } from '@/lib/utils'
import { mockClasses } from '@/common/constants'
import { teacherMetrics, adminMetrics, adminInsights, mockStudents } from '@/common/mock-data'
import { ScoreKeyLegend } from '@/client/components/score-key-legend'

export default function AnalyticsPage() {
  const { isAdmin, isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle={isAdmin ? 'School-wide insights and performance data.' : 'Insights into student learning and class performance.'}
      />
      <ContentArea>
        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {(isAdmin ? adminMetrics.slice(0, 4) : teacherMetrics).map((metric, i) => (
            <MetricCard key={i} metric={metric} />
          ))}
        </div>

        <ScoreKeyLegend className="mb-6" />

        <RoleGate allow="teacher">
          {/* Teacher: Class Performance Cards */}
          <div className="mb-8">
            <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
              Your Classes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockClasses.filter((c) => c.teacher === 'Max Medina').slice(0, 6).map((cls, idx) => {
                const avgScore = [86, 79, 82, 81, 83, 89][idx] || 82
                const completionRate = [92, 85, 88, 90, 87, 94][idx] || 88
                return (
                  <Link key={cls.id} href={`/analytics/${cls.id}`} className="no-underline">
                    <Card className="p-4 gap-3 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{cls.emoji}</span>
                        <h3 className="text-sm font-semibold text-foreground">{cls.name}</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-[11px] text-muted-foreground mb-0.5">Avg Score</div>
                          <div className={cn(
                            'text-lg font-semibold',
                            avgScore >= 80 ? 'text-ui-green' : avgScore >= 60 ? 'text-ui-orange' : 'text-destructive'
                          )}>
                            {avgScore}%
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] text-muted-foreground mb-0.5">Completion</div>
                          <div className="text-lg font-semibold text-foreground">{completionRate}%</div>
                        </div>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full',
                            avgScore >= 80 ? 'bg-ui-green' : avgScore >= 60 ? 'bg-ui-orange' : 'bg-destructive'
                          )}
                          style={{ width: `${avgScore}%` }}
                        />
                      </div>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Teacher: Students Needing Attention */}
          <div className="mb-8">
            <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
              Students needing attention
            </h2>
            <div className="flex flex-col gap-2">
              {mockStudents
                .filter((s) => s.trend === 'down')
                .map((student) => (
                  <Link
                    key={student.id}
                    href={`/analytics/students/${student.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card transition-all hover:border-muted-foreground hover:shadow-sm no-underline"
                  >
                    {student.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={student.avatar} alt={student.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                        {student.initials}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground">{student.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {student.areasOfGrowth?.join(', ')}
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-destructive">{student.overallScore}%</span>
                    <TrendingDown className="size-4 text-destructive" />
                  </Link>
                ))}
            </div>
          </div>
        </RoleGate>

        <RoleGate allow="admin">
          {/* Admin: School-wide drill-down */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-3">
              <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
                Areas of Opportunity
              </h2>
              <div className="flex flex-col gap-3">
                {adminInsights.map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
                Department Overview
              </h2>
              <div className="flex flex-col gap-2">
                {[
                  { dept: 'Science', avg: 84, teachers: 6, trend: 'up' as const },
                  { dept: 'English', avg: 82, teachers: 8, trend: 'up' as const },
                  { dept: 'Math', avg: 79, teachers: 7, trend: 'stable' as const },
                  { dept: 'Social Studies', avg: 81, teachers: 5, trend: 'up' as const },
                  { dept: 'Arts', avg: 88, teachers: 4, trend: 'stable' as const },
                  { dept: 'World Languages', avg: 85, teachers: 6, trend: 'up' as const },
                ].map((dept) => (
                  <Card key={dept.dept} className="p-3 gap-0 cursor-pointer transition-all hover:border-muted-foreground">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-foreground">{dept.dept}</div>
                        <div className="text-xs text-muted-foreground">{dept.teachers} teachers</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          'text-lg font-semibold',
                          dept.avg >= 80 ? 'text-ui-green' : dept.avg >= 60 ? 'text-ui-orange' : 'text-destructive'
                        )}>
                          {dept.avg}%
                        </span>
                        {dept.trend === 'up' && <TrendingUp className="size-4 text-ui-green" />}
                        {dept.trend === 'down' && <TrendingDown className="size-4 text-destructive" />}
                        {dept.trend === 'stable' && <Minus className="size-4 text-muted-foreground" />}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </RoleGate>

        {/* Charts placeholder */}
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <BarChart3 className="size-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">
            Performance trend charts, score distributions, and engagement graphs.
          </p>
        </div>
      </ContentArea>
    </>
  )
}
