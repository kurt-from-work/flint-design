'use client'

import Link from 'next/link'
import { TrendingUp, TrendingDown, Minus, ArrowRight, Table2 } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useRole } from '@/client/components/role-context'
import { useGradebook } from '@/client/components/gradebook-context'
import { mockClasses, studentClassIds } from '@/common/constants'
import { mockStudents, mockActivities, studentAssignments } from '@/common/mock-data'
import { cn } from '@/lib/utils'

export default function ProfilePage() {
  const { isStudent, user, role } = useRole()
  const gradebook = useGradebook()

  // This page is student-only for now
  if (!isStudent) {
    return (
      <>
        <PageHeader
          title="My Profile"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'My Profile' },
          ]}
        />
        <ContentArea>
          <Card className="p-6 gap-4 max-w-lg">
            <div className="flex items-center gap-4">
              {user.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xl font-semibold flex-shrink-0">
                  {user.initials}
                </div>
              )}
              <div>
                <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <Badge variant="secondary" className="mt-1.5 text-[11px] capitalize">{role}</Badge>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <Link href="/settings" className="text-sm text-primary font-medium no-underline hover:underline">
                Manage settings →
              </Link>
            </div>
          </Card>
        </ContentArea>
      </>
    )
  }

  const studentData = mockStudents.find((s) => s.id === 'stu-1')!
  const studentClasses = mockClasses.filter((cls) => studentClassIds.includes(cls.id))

  // Get recent completed assignments
  const recentGrades = studentAssignments
    .filter((a) => a.status === 'completed')
    .sort((a, b) => new Date(b.submittedAt!).getTime() - new Date(a.submittedAt!).getTime())

  return (
    <>
      <PageHeader
        title="My Profile"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'My Profile' },
        ]}
      />
      <ContentArea>
        {/* ═══ Profile header ═══ */}
        <Card className="p-6 gap-4 mb-8">
          <div className="flex items-center gap-4">
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ui-violet to-ui-violet-hover text-white flex items-center justify-center text-xl font-semibold flex-shrink-0">
                {user.initials}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-semibold text-foreground">{studentData.overallScore}%</span>
                  {studentData.trend === 'up' && <TrendingUp className="size-4 text-ui-green" />}
                  {studentData.trend === 'down' && <TrendingDown className="size-4 text-destructive" />}
                  {studentData.trend === 'stable' && <Minus className="size-4 text-muted-foreground" />}
                </div>
                <span className="text-xs text-muted-foreground">Overall Score</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 pt-2 border-t border-border">
            <div>
              <span className="text-[11px] font-medium text-muted-foreground block mb-1">Strengths</span>
              <div className="flex flex-wrap gap-1">
                {studentData.strengths?.map((s) => (
                  <Badge key={s} variant="secondary" className="text-[11px]">{s}</Badge>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[11px] font-medium text-muted-foreground block mb-1">Areas of Growth</span>
              <div className="flex flex-wrap gap-1">
                {studentData.areasOfGrowth?.map((a) => (
                  <Badge key={a} variant="outline" className="text-[11px]">{a}</Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* ═══ Two-column layout ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ── Recent Grades ── */}
          <div>
            <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
              Recent Grades
            </h3>
            {recentGrades.length > 0 ? (
              <Card className="p-0 gap-0 divide-y divide-border">
                {recentGrades.map((assignment) => (
                  <Link
                    key={assignment.id}
                    href={`/activities/${assignment.activityId}`}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary no-underline group"
                  >
                    <span className="text-base">{assignment.classEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-foreground">{assignment.title}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {assignment.className} · Submitted {new Date(assignment.submittedAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                    <div className={cn(
                      'text-lg font-semibold',
                      (assignment.score ?? 0) >= 80 ? 'text-ui-green' : (assignment.score ?? 0) >= 60 ? 'text-ui-orange' : 'text-destructive'
                    )}>
                      {assignment.score}%
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </Card>
            ) : (
              <Card className="p-8 gap-2">
                <Table2 className="size-8 text-muted-foreground mx-auto" />
                <p className="text-sm font-medium text-foreground text-center">No graded assignments yet</p>
                <p className="text-sm text-muted-foreground text-center">Your grades will appear here as assignments are returned.</p>
              </Card>
            )}
          </div>

          {/* ── Term Grades by Class ── */}
          <div>
            <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
              Term Grades by Class
            </h3>
            <div className="space-y-4">
              {studentClasses.map((cls) => {
                const classActivities = mockActivities.filter((a) => a.classIds.includes(cls.id) && a.status !== 'draft')
                const scores = classActivities.map((act) => {
                  const score = gradebook.getScore('stu-1', act.id)
                  return { activity: act, score }
                })
                const gradedScores = scores.filter((s) => s.score !== null && s.score !== undefined)
                const classAvg = gradedScores.length > 0
                  ? Math.round(gradedScores.reduce((sum, s) => sum + (s.score ?? 0), 0) / gradedScores.length)
                  : null

                return (
                  <Card key={cls.id} className="p-0 gap-0 overflow-hidden">
                    {/* Class header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-secondary/30 border-b border-border">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{cls.emoji}</span>
                        <h4 className="text-sm font-semibold text-foreground">{cls.name}</h4>
                      </div>
                      {classAvg !== null && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-muted-foreground">Avg:</span>
                          <span className={cn(
                            'text-sm font-semibold',
                            classAvg >= 80 ? 'text-ui-green' : classAvg >= 60 ? 'text-ui-orange' : 'text-destructive'
                          )}>
                            {classAvg}%
                          </span>
                        </div>
                      )}
                    </div>
                    {/* Activity scores */}
                    <div className="divide-y divide-border">
                      {scores.map(({ activity, score }) => (
                        <div key={activity.id} className="flex items-center justify-between px-4 py-2.5">
                          <div className="flex-1 min-w-0">
                            <span className="text-[13px] text-foreground">{activity.title}</span>
                          </div>
                          {score !== null && score !== undefined ? (
                            <span className={cn(
                              'text-sm font-semibold tabular-nums',
                              score >= 80 ? 'text-ui-green' : score >= 60 ? 'text-ui-orange' : 'text-destructive'
                            )}>
                              {score}%
                            </span>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </div>
                      ))}
                      {scores.length === 0 && (
                        <div className="px-4 py-3 text-xs text-muted-foreground">No activities yet</div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
