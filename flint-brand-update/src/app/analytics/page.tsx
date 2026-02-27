'use client'

import Link from 'next/link'
import { IconChevronRight } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { InsightCard } from '@/client/components/cards/insight-card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockClasses } from '@/common/constants'
import { teacherInsights } from '@/common/mock-data'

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

export default function AnalyticsPage() {
  const { isStudent, isAdmin } = useRole()
  if (isStudent) return <StudentBlockedPage />

  return (
    <>
      <PageHeader
        title="Analytics"
        description={isAdmin ? 'School-wide performance data.' : 'Track student performance across your classes.'}
      />
      <ContentArea>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard label="Active Activities" value={12} />
          <MetricCard label="Avg. Class Score" value="84%" />
          <MetricCard label="Students Needing Help" value={5} />
          <MetricCard label="Sessions This Week" value={218} />
        </div>

        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Class Performance</h2>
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

        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Key Insights</h2>
        <div className="space-y-3">
          {teacherInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </ContentArea>
    </>
  )
}
