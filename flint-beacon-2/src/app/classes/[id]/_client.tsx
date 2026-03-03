'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconCalendar,
  IconChartBar,
  IconSettings,
  IconPlus,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconAlertTriangle,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
  IconBook,
  IconUsers,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockClasses } from '@/common/constants'
import { beaconActivities, mockStudents } from '@/common/mock-data'
import { useGradebook } from '@/client/components/gradebook-context'
import { cn } from '@/lib/utils'

interface ClassDetailClientProps {
  classId: string
}

/* ── Student mock data for class view ── */

const studentClassAssignments = [
  { title: 'Stoichiometry Practice', status: 'completed' as const, score: 98, dueDate: '2026-02-28' },
  { title: 'Lab Report: Acid-Base Titration', status: 'in-progress' as const, score: null, dueDate: '2026-03-05' },
  { title: 'Periodic Trends Quiz', status: 'not-started' as const, score: null, dueDate: '2026-03-08' },
  { title: 'Chemical Bonding Worksheet', status: 'completed' as const, score: 91, dueDate: '2026-02-20' },
  { title: 'Electrochemistry Review', status: 'not-started' as const, score: null, dueDate: '2026-03-12' },
]

const studentGrades = [
  { activity: 'Stoichiometry Practice', score: 98, date: '2026-02-28' },
  { activity: 'Chemical Bonding Worksheet', score: 91, date: '2026-02-20' },
  { activity: 'Moles & Molar Mass Quiz', score: 88, date: '2026-02-10' },
  { activity: 'Atomic Structure Lab', score: 95, date: '2026-02-03' },
]

export default function ClassDetailClient({ classId }: ClassDetailClientProps) {
  const { role, isStudent, isParent, isAdmin } = useRole()

  if (isParent) return <StudentBlockedPage />
  if (isStudent) return <StudentClassView classId={classId} />

  return <InstructorClassView classId={classId} isAdmin={isAdmin} />
}

/* ══════════════════════════════════════════════
   INSTRUCTOR VIEW (Teacher + Admin)
   ══════════════════════════════════════════════ */

type InstructorTab = 'overview' | 'activities' | 'students' | 'gradebook' | 'settings'

function InstructorClassView({ classId, isAdmin }: { classId: string; isAdmin: boolean }) {
  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const classStudents = mockStudents.filter((s) => s.classIds.includes(classId))
  const classActivities = beaconActivities.filter((a) => a.classIds.includes(classId))
  const gradebook = useGradebook()

  const availableTabs: InstructorTab[] = isAdmin
    ? ['overview', 'activities', 'students', 'gradebook']
    : ['overview', 'activities', 'students', 'gradebook', 'settings']

  const [tab, setTab] = useState<InstructorTab>('overview')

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
        {/* Admin notice */}
        {isAdmin && (
          <div className="bg-secondary/60 border border-border rounded-xl p-3 mb-5 text-sm text-muted-foreground">
            Viewing as administrator — data is read-only.
          </div>
        )}

        {/* Tab bar */}
        <div className="flex gap-1 mb-6">
          {availableTabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors',
                tab === t
                  ? 'bg-sidebar-accent text-foreground'
                  : 'bg-transparent text-muted-foreground hover:bg-sidebar-hover hover:text-foreground'
              )}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <MetricCard label="Students" value={classStudents.length} />
              <MetricCard label="Activities" value={classActivities.length} />
              <MetricCard label="Avg Score" value="84%" />
              <MetricCard label="Completion" value="76%" />
            </div>

            {/* Needs Attention alerts */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Needs Attention</h3>
              <div className="space-y-2">
                {[
                  { id: 'alert-1', text: `3 students haven't started the Stoichiometry assignment due tomorrow`, severity: 'high' as const },
                  { id: 'alert-2', text: 'Average score dropped 5% this week compared to last', severity: 'medium' as const },
                ].map((alert) => (
                  <div key={alert.id} className={cn(
                    'flex items-start gap-3 rounded-xl border p-3',
                    alert.severity === 'high' ? 'border-status-red/20 bg-status-red/[0.03]' : 'border-status-yellow/20 bg-status-yellow/[0.03]'
                  )}>
                    <IconAlertTriangle className={cn('size-4 mt-0.5 flex-shrink-0', alert.severity === 'high' ? 'text-status-red' : 'text-status-yellow')} stroke={1.75} />
                    <p className="text-sm text-foreground">{alert.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming deadlines */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Upcoming Deadlines</h3>
              <div className="space-y-2">
                {classActivities
                  .filter(a => a.dueDate && a.status === 'active')
                  .slice(0, 3)
                  .map((act) => {
                    const daysUntil = Math.ceil((new Date(act.dueDate!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                    return (
                      <Link key={act.id} href={`/activities/${act.id}/overview`} className="no-underline">
                        <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50 transition-colors">
                          <div className="flex items-center gap-2 min-w-0">
                            <IconCalendar className="size-4 text-muted-foreground flex-shrink-0" stroke={1.75} />
                            <span className="text-sm text-foreground truncate">{act.title}</span>
                          </div>
                          <span className={cn('text-xs font-medium flex-shrink-0', daysUntil <= 2 ? 'text-status-red' : 'text-muted-foreground')}>
                            {daysUntil <= 0 ? 'Overdue' : daysUntil === 1 ? 'Due tomorrow' : `Due in ${daysUntil} days`}
                          </span>
                        </div>
                      </Link>
                    )
                  })}
              </div>
            </div>

            {/* Recent activities */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recent Activities</h3>
              <div className="space-y-2">
                {classActivities.slice(0, 5).map((act) => (
                  <Link key={act.id} href={`/activities/${act.id}/overview`} className="no-underline">
                    <div className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-secondary/50 transition-colors">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-base">{act.icon || '📝'}</span>
                        <span className="text-sm text-foreground truncate">{act.title}</span>
                      </div>
                      <Badge variant={act.status === 'active' ? 'success' : 'default'} size="sm">
                        {act.status}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'activities' && (
          <div className="space-y-4">
            {!isAdmin && (
              <div className="flex justify-end">
                <Button size="sm">
                  <IconPlus className="size-3.5" stroke={1.75} />
                  Add Activity
                </Button>
              </div>
            )}
            <div className="space-y-2">
              {classActivities.map((act) => {
                const multiGroup = act.classIds.length > 1
                const otherGroupCount = act.classIds.length - 1
                const daysUntil = act.dueDate ? Math.ceil((new Date(act.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null
                const isRequired = act.status === 'active' // mock: all active are required
                return (
                  <Link key={act.id} href={`/activities/${act.id}/overview`} className="no-underline">
                    <div className="flex items-center justify-between py-3 px-4 rounded-xl border border-border hover:border-border-hover transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-lg">{act.icon || '📝'}</span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-foreground truncate">{act.title}</p>
                            {multiGroup && (
                              <Badge variant="outline" size="sm" className="text-[10px] flex-shrink-0">
                                +{otherGroupCount} group{otherGroupCount > 1 ? 's' : ''}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                            <span>{act.type} · {act.sessionCount} sessions</span>
                            {act.dueDate && (
                              <span className={cn(daysUntil !== null && daysUntil <= 2 ? 'text-status-red font-medium' : '')}>
                                · Due {act.dueDate}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge variant={isRequired ? 'default' : 'outline'} size="sm" className="text-[10px]">
                          {isRequired ? 'Required' : 'Optional'}
                        </Badge>
                        <Badge variant={act.status === 'active' ? 'success' : act.status === 'draft' ? 'warning' : 'default'} size="sm">
                          {act.status}
                        </Badge>
                        {act.averageScore !== undefined && (
                          <span className="text-sm font-semibold text-foreground">{act.averageScore}%</span>
                        )}
                      </div>
                    </div>
                  </Link>
                )
              })}
              {classActivities.length === 0 && (
                <div className="rounded-xl border border-dashed border-border p-8 text-center">
                  <p className="text-sm text-muted-foreground">No activities assigned to this class yet.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'students' && (
          <div className="space-y-1">
            {classStudents.map((student) => {
              const avg = gradebook.getStudentAverage(student.id, classActivities.map(a => a.id))
              const TrendIcon = student.trend === 'up' ? IconTrendingUp : student.trend === 'down' ? IconTrendingDown : IconMinus
              const trendColor = student.trend === 'up' ? 'text-status-green' : student.trend === 'down' ? 'text-status-red' : 'text-muted-foreground'
              return (
                <Link key={student.id} href={`/students/${student.id}`} className="no-underline">
                  <div className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-secondary/50 transition-colors">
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
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{student.grade}</span>
                        <span>·</span>
                        <span>{student.lastActive}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendIcon className={cn('size-3.5', trendColor)} stroke={2} />
                      <span className="text-sm font-semibold text-foreground w-10 text-right">
                        {avg !== null ? `${avg}%` : '\u2014'}
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {tab === 'gradebook' && (
          <div className="space-y-4">
            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Gradebook Summary</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{classStudents.length} students · {classActivities.length} activities</p>
                  </div>
                  <Link href={`/gradebook/${classId}`}>
                    <Button variant="secondary" size="sm">
                      <IconChartBar className="size-3.5" stroke={1.75} />
                      Open Full Gradebook
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-5">
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-foreground">84%</p>
                    <p className="text-xs text-muted-foreground">Class Average</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-foreground">96%</p>
                    <p className="text-xs text-muted-foreground">Highest</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-foreground">62%</p>
                    <p className="text-xs text-muted-foreground">Lowest</p>
                  </div>
                </div>

                {/* Grade distribution */}
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Grade Distribution</p>
                <div className="flex items-end gap-2 h-20">
                  {[
                    { label: 'A', count: 8, color: 'bg-status-green' },
                    { label: 'B', count: 12, color: 'bg-primary' },
                    { label: 'C', count: 5, color: 'bg-status-yellow' },
                    { label: 'D', count: 2, color: 'bg-status-red/60' },
                    { label: 'F', count: 1, color: 'bg-status-red' },
                  ].map((bar) => (
                    <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={cn('w-full rounded-t', bar.color)}
                        style={{ height: `${(bar.count / 12) * 100}%`, minHeight: bar.count > 0 ? '4px' : '0' }}
                      />
                      <span className="text-[10px] text-muted-foreground font-medium">{bar.label}</span>
                      <span className="text-[10px] text-foreground font-semibold">{bar.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="rounded-xl border border-border divide-y divide-border">
              {classStudents.slice(0, 5).map((student) => {
                const avg = gradebook.getStudentAverage(student.id, classActivities.map(a => a.id))
                return (
                  <div key={student.id} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      {student.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-[11px] font-semibold text-muted-foreground">
                          {student.initials}
                        </div>
                      )}
                      <span className="text-sm font-medium text-foreground">{student.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">{avg !== null ? `${avg}%` : '\u2014'}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {tab === 'settings' && !isAdmin && (
          <div className="space-y-6 max-w-lg">
            <div className="bg-secondary/40 border border-border rounded-xl p-3 text-xs text-muted-foreground flex items-center gap-2">
              <IconSettings className="size-3.5 flex-shrink-0" stroke={1.75} />
              These settings apply to this class only.
            </div>

            {/* Curriculum alignment */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Curriculum Alignment</h3>
              <Card>
                <CardContent className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <IconBook className="size-5 text-primary" stroke={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">AP Chemistry Standards</p>
                    <p className="text-xs text-muted-foreground mt-0.5">34 of 42 standards covered (81%)</p>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden mt-2 max-w-48">
                      <div className="h-full rounded-full bg-primary" style={{ width: '81%' }} />
                    </div>
                  </div>
                  <Link href="/curriculum" className="no-underline">
                    <Button variant="outline" size="sm">
                      View Gaps
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Class Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Default Deadline</label>
                  <input
                    type="date"
                    className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Default deadline for new activities in this class.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Grading Policy</label>
                  <select className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover">
                    <option>Standard (A-F)</option>
                    <option>Mastery-based</option>
                    <option>Pass/Fail</option>
                    <option>Standards-based</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Syllabus</label>
                  <div className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30">
                    <p className="text-sm text-muted-foreground">Drop a syllabus PDF here or click to upload</p>
                  </div>
                </div>
              </div>
            </div>
            <Button>Save Settings</Button>
          </div>
        )}
      </ContentArea>
    </>
  )
}

/* ══════════════════════════════════════════════
   STUDENT VIEW — Personal class experience
   ══════════════════════════════════════════════ */

type StudentTab = 'overview' | 'grades' | 'assignments'

function StudentClassView({ classId }: { classId: string }) {
  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const [tab, setTab] = useState<StudentTab>('overview')

  const completedCount = studentClassAssignments.filter(a => a.status === 'completed').length
  const avgScore = studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length
  const nextAssignment = studentClassAssignments.find(a => a.status !== 'completed')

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
          {(['overview', 'grades', 'assignments'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors',
                tab === t
                  ? 'bg-sidebar-accent text-foreground'
                  : 'bg-transparent text-muted-foreground hover:bg-sidebar-hover hover:text-foreground'
              )}
            >
              {t === 'grades' ? 'My Grades' : t === 'assignments' ? 'Assignments' : 'Overview'}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MetricCard label="My Average" value={`${Math.round(avgScore)}%`} />
              <MetricCard label="Completed" value={`${completedCount}/${studentClassAssignments.length}`} />
              <MetricCard label="Next Due" value={nextAssignment ? new Date(nextAssignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'None'} />
            </div>

            {/* Next assignment card */}
            {nextAssignment && (
              <Card>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <IconCalendar className="size-5 text-primary" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">Next Up: {nextAssignment.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Due {new Date(nextAssignment.dueDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                    <Badge variant={nextAssignment.status === 'in-progress' ? 'warning' : 'default'} size="sm">
                      {nextAssignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Class info */}
            <Card>
              <CardContent>
                <p className="text-sm font-semibold text-foreground mb-2">Class Info</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Teacher</span>
                    <span className="text-foreground font-medium">{cls.teacher}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subject</span>
                    <span className="text-foreground font-medium">{cls.subject}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Grade</span>
                    <span className="text-foreground font-medium">{cls.grade}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'grades' && (
          <div className="space-y-4">
            {/* Average banner */}
            <Card>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Overall Average</p>
                  <p className="text-3xl font-bold text-foreground">{Math.round(avgScore)}%</p>
                </div>
                <div className="w-16 h-16">
                  <Progress value={avgScore} className="h-3" />
                </div>
              </CardContent>
            </Card>

            {/* Grade list */}
            <div className="rounded-xl border border-border divide-y divide-border">
              {studentGrades.map((grade) => (
                <div key={grade.activity} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{grade.activity}</p>
                    <p className="text-xs text-muted-foreground">{new Date(grade.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                  <span className={cn(
                    'text-sm font-semibold',
                    grade.score >= 90 ? 'text-status-green' : grade.score >= 80 ? 'text-foreground' : 'text-status-yellow'
                  )}>
                    {grade.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'assignments' && (
          <div className="space-y-3">
            {studentClassAssignments.map((assignment) => {
              const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
              const isUrgent = daysUntilDue <= 3 && assignment.status !== 'completed'

              return (
                <Card key={assignment.title}>
                  <CardContent className="flex items-center gap-3">
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      assignment.status === 'completed' ? 'bg-status-green/15' : 'bg-secondary'
                    )}>
                      {assignment.status === 'completed' ? (
                        <IconCheck className="size-4 text-status-green" stroke={2} />
                      ) : assignment.status === 'in-progress' ? (
                        <IconClock className="size-4 text-muted-foreground" stroke={1.75} />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{assignment.title}</p>
                      <p className={cn(
                        'text-xs',
                        isUrgent ? 'text-status-red font-medium' : 'text-muted-foreground'
                      )}>
                        {assignment.status === 'completed'
                          ? `Completed · ${assignment.score}%`
                          : daysUntilDue > 0
                            ? `Due in ${daysUntilDue} days`
                            : 'Overdue'
                        }
                      </p>
                    </div>
                    <Badge
                      variant={
                        assignment.status === 'completed' ? 'success'
                          : assignment.status === 'in-progress' ? 'warning'
                            : 'default'
                      }
                      size="sm"
                    >
                      {assignment.status === 'completed' ? 'Done' : assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                    </Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </ContentArea>
    </>
  )
}
