'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Table2,
  FileText,
  BookMarked,
  Calculator,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ChevronRight as ChevronRightIcon,
  Bot,
  Lightbulb,
  TrendingUp,
  TrendingDown,
  Minus,
  BookOpen,
  Users,
  Clock,
  Plus,
  ArrowRight,
  CalendarDays,
  Megaphone,
  BarChart3,
  AlertCircle,
  Star,
  Zap,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { ChatBox } from '@/client/components/chat/chat-box'
import { InsightCard } from '@/client/components/cards/insight-card'
import { useRole } from '@/client/components/role-context'
import { mockClasses, studentClassIds } from '@/common/constants'
import {
  teacherInsights,
  adminInsights,
  recentItems,
  adminRecentActivity,
  mockActivities,
  mockStudents,
  studentAssignments,
  sparkyRecommendations,
} from '@/common/mock-data'

/* ── Icon maps ── */
const recentIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  table: Table2,
  bookmarked: BookMarked,
  message: MessageCircle,
  calculator: Calculator,
  file: FileText,
}

const recentColorMap = {
  peach: 'bg-learning-peach/60 text-learning-orange',
  blue: 'bg-learning-blue/60 text-learning-blue-text',
  green: 'bg-learning-green/60 text-learning-green-text',
  purple: 'bg-learning-mauve/60 text-learning-purple',
}

/* ── Quick create actions ── */
const quickCreateActions = [
  { label: 'Activity', icon: BookOpen, href: '/activities/new/edit' },
  { label: 'Brainstorm', icon: MessageCircle, href: '/brainstorms' },
  { label: 'Post', icon: Megaphone, href: '/bulletin-board' },
]

/* ── Mock upcoming calendar events for homepage ── */
const upcomingEvents = [
  { title: 'Cell Division Lab Report Due', date: 'Tomorrow', classEmoji: '🔬', className: 'Honors Biology', type: 'due-date' as const, urgent: true },
  { title: 'Periodic Table Trends Quiz Due', date: 'Feb 25', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'due-date' as const, urgent: true },
  { title: 'Stoichiometry Problem Set Due', date: 'Feb 26', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'due-date' as const, urgent: false },
  { title: 'Midterm Exam — Chemistry', date: 'Mar 5', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'assessment' as const, urgent: false },
  { title: 'Spring Science Fair', date: 'Mar 15', classEmoji: '', className: 'All classes', type: 'event' as const, urgent: false },
]

function getEventDotColor(type: string) {
  switch (type) {
    case 'due-date': return 'bg-primary'
    case 'assessment': return 'bg-destructive'
    case 'event': return 'bg-ui-orange'
    default: return 'bg-muted-foreground'
  }
}

export default function HomePage() {
  const { role, user } = useRole()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  if (role === 'student') {
    return <StudentHomepage greeting={getGreeting()} userName={user.name.split(' ')[0]} />
  }

  return role === 'teacher' ? (
    <TeacherHomepage greeting={getGreeting()} userName={user.name.split(' ')[0]} />
  ) : (
    <AdminHomepage greeting={getGreeting()} userName={user.name.split(' ')[0]} />
  )
}

/* ══════════════════════════════════════════════
   TEACHER HOMEPAGE — Clean digest
   ══════════════════════════════════════════════ */

function TeacherHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const studentsNeedingAttention = mockStudents.filter((s) => s.trend === 'down')

  return (
    <div className="pt-16 pb-6 px-4 md:pt-20 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
      {/* ═══ Greeting + ChatBox ═══ */}
      <div className="max-w-[700px] mx-auto mb-10">
        <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-1 tracking-tight">
          {greeting}, {userName}
        </h1>
        <p className="text-sm text-muted-foreground mb-5">
          Here&apos;s what&apos;s happening across your classes today.
        </p>

        <ChatBox
          placeholder="Ask Sparky to create a lesson plan, rubric, or worksheet..."
          chips={quickCreateActions.map((c) => ({ label: c.label, onClick: () => {} }))}
        />

        {/* Quick create row */}
        <div className="flex flex-wrap gap-2 mt-3 justify-center">
          {quickCreateActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-card border border-border rounded-full text-xs font-medium text-muted-foreground no-underline cursor-pointer transition-all hover:border-primary hover:text-primary hover:scale-[1.02]"
            >
              <Plus className="size-3" />
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ═══ Main 2-column digest ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* ── Left: Primary content ── */}
        <div className="space-y-8">
          {/* What needs your attention */}
          {(teacherInsights.filter((i) => i.type === 'needs-attention').length > 0 || studentsNeedingAttention.length > 0) && (
            <div>
              <SectionHeader label="What needs your attention" seeAllHref="/analytics" />
              <div className="flex flex-col gap-3">
                {teacherInsights
                  .filter((i) => i.type === 'needs-attention')
                  .map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
              </div>
            </div>
          )}

          {/* Celebrations */}
          {teacherInsights.filter((i) => i.type === 'celebration').length > 0 && (
            <div>
              <SectionHeader label="Celebrations" />
              <div className="flex flex-col gap-3">
                {teacherInsights
                  .filter((i) => i.type === 'celebration')
                  .map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
              </div>
            </div>
          )}

          {/* Recent work */}
          <div>
            <SectionHeader label="Pick up where you left off" seeAllHref="/activities" />
            <div className="flex flex-col gap-0.5">
              {recentItems.map((item, i) => {
                const Icon = recentIconMap[item.icon] || Table2
                return (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 p-2.5 px-3 rounded-lg cursor-pointer transition-all hover:bg-secondary no-underline group"
                  >
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', recentColorMap[item.color])}>
                      <Icon className="size-[18px]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground">{item.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.type} · {item.time}
                      </div>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Active classes at a glance */}
          <div>
            <SectionHeader label="Your classes" seeAllHref="/classes" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {mockClasses.filter((c) => c.teacher === 'Max Medina').slice(0, 4).map((cls) => {
                const classActivities = mockActivities.filter((a) => a.classIds.includes(cls.id) && a.status === 'active')
                const classStudents = mockStudents.filter((s) => s.classIds.includes(cls.id))
                const avgScore = classStudents.length > 0
                  ? Math.round(classStudents.reduce((sum, s) => sum + (s.overallScore || 0), 0) / classStudents.length)
                  : null
                return (
                  <Link key={cls.id} href={`/classes/${cls.id}`} className="no-underline">
                    <Card className="p-4 gap-2 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{cls.emoji}</span>
                        <h3 className="text-sm font-semibold text-foreground">{cls.name}</h3>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Users className="size-3" />{cls.studentCount}</span>
                        <span className="flex items-center gap-1"><BookOpen className="size-3" />{classActivities.length} active</span>
                        {avgScore && (
                          <span className={cn(
                            'font-semibold',
                            avgScore >= 80 ? 'text-ui-green' : avgScore >= 60 ? 'text-ui-orange' : 'text-destructive'
                          )}>
                            {avgScore}% avg
                          </span>
                        )}
                      </div>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* ── Right sidebar ── */}
        <div className="space-y-6">
          {/* Calendar overview */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <SectionHeader label="Coming up" />
              <Link href="/calendar" className="text-xs text-primary font-medium no-underline hover:underline">
                Full calendar →
              </Link>
            </div>
            <Card className="p-0 gap-0 divide-y divide-border">
              {upcomingEvents.map((ev, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <div className={cn('w-1.5 h-8 rounded-full flex-shrink-0', getEventDotColor(ev.type))} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-foreground truncate">{ev.title}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {ev.classEmoji && <span>{ev.classEmoji} </span>}{ev.className}
                    </div>
                  </div>
                  <span className={cn(
                    'text-[11px] font-semibold flex-shrink-0',
                    ev.urgent ? 'text-destructive' : 'text-muted-foreground'
                  )}>
                    {ev.date}
                    {ev.urgent && <AlertCircle className="size-3 inline ml-0.5" />}
                  </span>
                </div>
              ))}
            </Card>
          </div>

          {/* Mini calendar */}
          <CalendarWidget />

          {/* Students needing attention */}
          {studentsNeedingAttention.length > 0 && (
            <div>
              <SectionHeader label="Students to check in on" seeAllHref="/analytics" />
              <Card className="p-0 gap-0 divide-y divide-border">
                {studentsNeedingAttention.map((student) => (
                  <Link
                    key={student.id}
                    href={`/analytics/students/${student.id}`}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary no-underline"
                  >
                    {student.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0">
                        {student.initials}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-foreground">{student.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {student.areasOfGrowth?.[0] || 'Performance declining'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-destructive">
                      <TrendingDown className="size-3" />
                      <span className="text-xs font-semibold">{student.overallScore}%</span>
                    </div>
                  </Link>
                ))}
              </Card>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN HOMEPAGE — Clean digest
   ══════════════════════════════════════════════ */

function AdminHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  return (
    <div className="pt-16 pb-6 px-4 md:pt-20 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
      {/* Greeting */}
      <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-1 tracking-tight">
        {greeting}, {userName}
      </h1>
      <p className="text-sm text-muted-foreground mb-8">
        Here&apos;s your snapshot of Chilton Prep.
      </p>

      {/* ═══ 2-column layout ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* Left: Insights + recent */}
        <div className="space-y-8">
          {/* Areas of opportunity */}
          <div>
            <SectionHeader label="Areas needing attention" seeAllHref="/analytics" />
            <div className="flex flex-col gap-3">
              {adminInsights
                .filter((i) => i.type !== 'celebration')
                .map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
            </div>
          </div>

          {/* Celebrations */}
          {adminInsights.filter((i) => i.type === 'celebration').length > 0 && (
            <div>
              <SectionHeader label="Celebrations" />
              <div className="flex flex-col gap-3">
                {adminInsights
                  .filter((i) => i.type === 'celebration')
                  .map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
              </div>
            </div>
          )}

          {/* Recent school activity */}
          <div>
            <SectionHeader label="Recent activity" seeAllHref="/analytics" />
            <Card className="p-0 gap-0 divide-y divide-border">
              {adminRecentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] text-foreground leading-[1.4]">
                      <strong className="font-semibold">{item.teacher}</strong>{' '}
                      {item.action}{' '}
                      <span className="font-medium">{item.item}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock className="size-3" />
                      {item.time}
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Calendar overview */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <SectionHeader label="Coming up" />
              <Link href="/calendar" className="text-xs text-primary font-medium no-underline hover:underline">
                Full calendar →
              </Link>
            </div>
            <Card className="p-0 gap-0 divide-y divide-border">
              {upcomingEvents.slice(0, 3).map((ev, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <div className={cn('w-1.5 h-8 rounded-full flex-shrink-0', getEventDotColor(ev.type))} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-foreground truncate">{ev.title}</div>
                    <div className="text-[11px] text-muted-foreground">{ev.className}</div>
                  </div>
                  <span className="text-[11px] font-semibold text-muted-foreground flex-shrink-0">{ev.date}</span>
                </div>
              ))}
            </Card>
          </div>

          {/* Mini calendar */}
          <CalendarWidget />

          {/* Department overview */}
          <Card className="p-4 gap-3">
            <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Department overview</h3>
            <div className="space-y-2.5">
              {[
                { dept: 'Science', avg: 84, teachers: 6, trend: 'up' as const },
                { dept: 'English', avg: 82, teachers: 8, trend: 'up' as const },
                { dept: 'Math', avg: 79, teachers: 7, trend: 'stable' as const },
                { dept: 'Social Studies', avg: 81, teachers: 5, trend: 'up' as const },
                { dept: 'Arts', avg: 88, teachers: 4, trend: 'stable' as const },
                { dept: 'World Lang', avg: 85, teachers: 6, trend: 'up' as const },
              ].map((dept) => {
                const TrendIcon = dept.trend === 'up' ? TrendingUp : dept.trend === 'down' ? TrendingDown : Minus
                const trendColor = dept.trend === 'up' ? 'text-ui-green' : dept.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                return (
                  <div key={dept.dept} className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground w-16">{dept.dept}</span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={cn('h-full rounded-full', dept.avg >= 80 ? 'bg-ui-green' : dept.avg >= 70 ? 'bg-ui-orange' : 'bg-destructive')}
                        style={{ width: `${dept.avg}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground w-10 text-right">{dept.avg}%</span>
                    <TrendIcon className={cn('size-3', trendColor)} />
                  </div>
                )
              })}
            </div>
          </Card>

        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   STUDENT HOMEPAGE — Task-focused, minimal
   ══════════════════════════════════════════════ */

function StudentHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const studentClasses = mockClasses.filter((cls) => studentClassIds.includes(cls.id))
  const studentData = mockStudents.find((s) => s.id === 'stu-1')

  /* upcoming events for student's classes */
  const studentEvents = upcomingEvents.filter(
    (ev) => studentClassIds.some((id) => mockClasses.find((c) => c.id === id)?.name === ev.className) || ev.className === 'All classes'
  )

  return (
    <div className="pt-16 pb-6 px-4 md:pt-20 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
      {/* ═══ Greeting + ChatBox ═══ */}
      <div className="max-w-[700px] mx-auto mb-10">
        <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-1 tracking-tight">
          {greeting}, {userName}
        </h1>
        <p className="text-sm text-muted-foreground mb-5">
          Here&apos;s what&apos;s on your plate today.
        </p>

        <ChatBox
          placeholder="Ask Sparky for help with homework, explain a concept, or quiz you..."
          chips={[
            { label: 'Help with homework', onClick: () => {} },
            { label: 'Explain a concept', onClick: () => {} },
            { label: 'Quiz me', onClick: () => {} },
          ]}
        />
      </div>

      {/* ═══ Main 2-column digest ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* ── Left: Primary content ── */}
        <div className="space-y-8">
          {/* Due soon */}
          <div>
            <SectionHeader label="Due soon" seeAllHref="/activities" />
            <div className="flex flex-col gap-3">
              {studentAssignments
                .filter((a) => a.status !== 'completed')
                .map((assignment) => {
                  const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                  const isUrgent = daysUntilDue <= 2
                  return (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}`} className="no-underline">
                      <Card className="p-4 gap-2 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{assignment.classEmoji}</span>
                            <h3 className="text-sm font-semibold text-foreground">{assignment.title}</h3>
                          </div>
                          <Badge variant={assignment.status === 'in-progress' ? 'default' : 'secondary'} className="text-[11px]">
                            {assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{assignment.className}</span>
                          <span>·</span>
                          <span className={cn(isUrgent ? 'text-destructive font-semibold' : '')}>
                            Due {assignment.dueDate === new Date().toISOString().split('T')[0] ? 'today' : `in ${daysUntilDue} days`}
                            {isUrgent && <AlertCircle className="size-3 inline ml-0.5" />}
                          </span>
                        </div>
                      </Card>
                    </Link>
                  )
                })}
            </div>
          </div>

          {/* Recently completed */}
          {studentAssignments.filter((a) => a.status === 'completed').length > 0 && (
            <div>
              <SectionHeader label="Recently completed" seeAllHref="/activities" />
              <div className="flex flex-col gap-2">
                {studentAssignments
                  .filter((a) => a.status === 'completed')
                  .map((assignment) => (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}`} className="no-underline">
                      <Card className="p-3 gap-0 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{assignment.classEmoji}</span>
                            <span className="text-sm font-medium text-foreground">{assignment.title}</span>
                            <span className="text-xs text-muted-foreground">· {assignment.className}</span>
                          </div>
                          <span className={cn(
                            'text-sm font-semibold',
                            (assignment.score ?? 0) >= 80 ? 'text-ui-green' : (assignment.score ?? 0) >= 60 ? 'text-ui-orange' : 'text-destructive'
                          )}>
                            {assignment.score}%
                          </span>
                        </div>
                      </Card>
                    </Link>
                  ))}
              </div>
            </div>
          )}

          {/* Sparky Recommends */}
          <div>
            <SectionHeader label="Sparky recommends" seeAllHref="/activities/practice" />
            <div className="flex flex-col gap-3">
              {sparkyRecommendations.map((rec) => (
                <Link key={rec.id} href="/activities/practice" className="no-underline">
                  <Card className="p-4 gap-2 border-border cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-sparky/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Zap className="size-4 text-sparky" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground mb-0.5">{rec.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-[11px]">{rec.subject}</Badge>
                          <span className="text-[11px] text-muted-foreground">{rec.estimatedTime}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right sidebar ── */}
        <div className="space-y-6">
          {/* My Progress */}
          <Card className="p-4 gap-3">
            <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">My Progress</h3>
            <div className="flex items-center gap-3">
              <div className="text-3xl font-semibold text-foreground">{studentData?.overallScore}%</div>
              {studentData?.trend === 'up' && (
                <span className="flex items-center gap-0.5 text-xs font-semibold text-ui-green">
                  <TrendingUp className="size-3" /> Trending up
                </span>
              )}
            </div>
            {studentData?.strengths && studentData.strengths.length > 0 && (
              <div>
                <span className="text-[11px] font-medium text-muted-foreground">Strengths</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {studentData.strengths.map((s) => (
                    <Badge key={s} variant="secondary" className="text-[11px]">{s}</Badge>
                  ))}
                </div>
              </div>
            )}
            {studentData?.areasOfGrowth && studentData.areasOfGrowth.length > 0 && (
              <div>
                <span className="text-[11px] font-medium text-muted-foreground">Areas of growth</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {studentData.areasOfGrowth.map((a) => (
                    <Badge key={a} variant="outline" className="text-[11px]">{a}</Badge>
                  ))}
                </div>
              </div>
            )}
            <Link href="/profile" className="text-xs text-primary font-medium no-underline hover:underline mt-1">
              View full profile →
            </Link>
          </Card>

          {/* Calendar overview */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <SectionHeader label="Coming up" />
              <Link href="/calendar" className="text-xs text-primary font-medium no-underline hover:underline">
                Full calendar →
              </Link>
            </div>
            <Card className="p-0 gap-0 divide-y divide-border">
              {studentEvents.slice(0, 3).map((ev, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <div className={cn('w-1.5 h-8 rounded-full flex-shrink-0', getEventDotColor(ev.type))} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-foreground truncate">{ev.title}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {ev.classEmoji && <span>{ev.classEmoji} </span>}{ev.className}
                    </div>
                  </div>
                  <span className={cn(
                    'text-[11px] font-semibold flex-shrink-0',
                    ev.urgent ? 'text-destructive' : 'text-muted-foreground'
                  )}>
                    {ev.date}
                  </span>
                </div>
              ))}
            </Card>
          </div>

          {/* Mini calendar */}
          <CalendarWidget />

          {/* My Classes */}
          <Card className="p-4 gap-3">
            <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">My Classes</h3>
            <div className="space-y-2.5">
              {studentClasses.map((cls) => {
                const classAssignments = studentAssignments.filter((a) => a.classId === cls.id)
                const completedAssignments = classAssignments.filter((a) => a.status === 'completed')
                const avgScore = completedAssignments.length > 0
                  ? Math.round(completedAssignments.reduce((sum, a) => sum + (a.score ?? 0), 0) / completedAssignments.length)
                  : null
                return (
                  <Link key={cls.id} href={`/classes/${cls.id}`} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-secondary transition-colors no-underline">
                    <span className="text-base">{cls.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-foreground">{cls.name}</div>
                      <div className="text-[11px] text-muted-foreground">{classAssignments.length} assignments</div>
                    </div>
                    {avgScore !== null && (
                      <span className={cn(
                        'text-sm font-semibold',
                        avgScore >= 80 ? 'text-ui-green' : avgScore >= 60 ? 'text-ui-orange' : 'text-destructive'
                      )}>
                        {avgScore}%
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   SHARED SUB-COMPONENTS
   ══════════════════════════════════════════════ */

function SectionHeader({ label, seeAllHref }: { label: string; seeAllHref?: string }) {
  return (
    <div className="flex items-baseline gap-2.5 mb-3">
      <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
        {label}
      </span>
      {seeAllHref && (
        <Link href={seeAllHref} className="text-xs text-primary font-medium no-underline hover:underline">
          See all
        </Link>
      )}
    </div>
  )
}

function CalendarWidget() {
  const [monthOffset, setMonthOffset] = useState(0)

  const baseDate = new Date()
  baseDate.setMonth(baseDate.getMonth() + monthOffset)

  const today = new Date()
  const currentDay = today.getDate()
  const isCurrentMonth = monthOffset === 0

  const month = baseDate.toLocaleString('default', { month: 'long' })
  const year = baseDate.getFullYear()
  const daysInMonth = new Date(year, baseDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(year, baseDate.getMonth(), 1).getDay()

  const calendarDays: (number | null)[] = []
  for (let i = 0; i < firstDayOfMonth; i++) calendarDays.push(null)
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i)

  // Mock events
  const eventDays = [5, 12, 18, 20, 22, 24, 27]

  return (
    <Card className="p-4 gap-0">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-foreground">
          {month} {year}
        </span>
        <div className="flex gap-1">
          <button
            className="w-6 h-6 rounded-md flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-secondary hover:text-foreground"
            onClick={() => setMonthOffset((prev) => prev - 1)}
            aria-label="Previous month"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            className="w-6 h-6 rounded-md flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-all hover:bg-secondary hover:text-foreground"
            onClick={() => setMonthOffset((prev) => prev + 1)}
            aria-label="Next month"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} className="text-[11px] font-semibold text-muted-foreground py-1.5">
            {d}
          </div>
        ))}
        {calendarDays.map((day, i) => (
          <Link
            key={i}
            href={day ? '/calendar' : '#'}
            className={cn(
              'text-[11px] text-muted-foreground py-1.5 rounded-md cursor-pointer transition-all hover:bg-secondary relative no-underline',
              isCurrentMonth && day === currentDay && 'bg-foreground text-background font-semibold hover:bg-foreground',
              day && eventDays.includes(day) && !(isCurrentMonth && day === currentDay) && 'text-primary font-semibold'
            )}
          >
            {day}
            {day && eventDays.includes(day) && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
            )}
          </Link>
        ))}
      </div>
    </Card>
  )
}
