'use client'

import { useState } from 'react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockClasses } from '@/common/constants'
import { beaconActivities, mockStudents } from '@/common/mock-data'
import { useGradebook } from '@/client/components/gradebook-context'

interface ClassDetailClientProps {
  classId: string
}

export default function ClassDetailClient({ classId }: ClassDetailClientProps) {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const classStudents = mockStudents.filter((s) => s.classIds.includes(classId))
  const classActivities = beaconActivities.filter((a) => a.classIds.includes(classId))
  const gradebook = useGradebook()

  const [tab, setTab] = useState<'overview' | 'students' | 'curriculum'>('overview')

  return (
    <>
      <PageHeader
        title={`${cls.emoji} ${cls.name}`}
        description={`${cls.grade} · ${cls.subject} · ${cls.teacher}`}
        breadcrumbs={[
          { label: 'Classes', href: '/classes' },
          { label: cls.name },
        ]}
      />
      <ContentArea>
        {/* Tab bar */}
        <div className="flex gap-1 mb-6">
          {(['overview', 'students', 'curriculum'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors ${
                tab === t
                  ? 'bg-sidebar-accent text-foreground'
                  : 'bg-transparent text-muted-foreground hover:bg-sidebar-hover hover:text-foreground'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MetricCard label="Students" value={classStudents.length} />
              <MetricCard label="Activities" value={classActivities.length} />
              <MetricCard label="Avg Score" value="84%" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recent Activities</h3>
              <div className="space-y-2">
                {classActivities.slice(0, 5).map((act) => (
                  <div key={act.id} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base">{act.icon || '\ud83d\udcdd'}</span>
                      <span className="text-sm text-foreground truncate">{act.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{act.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'students' && (
          <div className="space-y-1">
            {classStudents.map((student) => {
              const avg = gradebook.getStudentAverage(student.id, classActivities.map(a => a.id))
              return (
                <div key={student.id} className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-secondary/50 transition-colors">
                  {student.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-muted-foreground flex-shrink-0 border border-black/[0.03] dark:border-white/[0.03]">
                      {student.initials}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.grade}</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {avg !== null ? `${avg}%` : '\u2014'}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {tab === 'curriculum' && (
          <div className="space-y-2">
            {classActivities.map((act) => (
              <div key={act.id} className="flex items-center justify-between py-3 px-4 rounded-xl border border-border hover:border-border-hover transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-lg">{act.icon || '\ud83d\udcdd'}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{act.title}</p>
                    <p className="text-xs text-muted-foreground">{act.type} · {act.status}</p>
                  </div>
                </div>
                {act.averageScore !== undefined && (
                  <span className="text-sm font-semibold text-foreground flex-shrink-0">{act.averageScore}%</span>
                )}
              </div>
            ))}
            {classActivities.length === 0 && (
              <div className="rounded-xl border border-dashed border-border p-8 text-center">
                <p className="text-sm text-muted-foreground">No activities assigned to this class yet.</p>
              </div>
            )}
          </div>
        )}
      </ContentArea>
    </>
  )
}
