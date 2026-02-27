'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconMessageCircle,
  IconLayoutGrid,
  IconBolt,
  IconClock,
  IconCheck,
  IconNotes,
  IconTable,
  IconTextCaption,
  IconArrowRight,
} from '@tabler/icons-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { ChatBox } from '@/client/components/chat/chat-box'
import { InsightCard } from '@/client/components/cards/insight-card'
import { GradientIcon } from '@/client/components/ui/gradient-icon'
import { useRole } from '@/client/components/role-context'
import { mockClasses } from '@/common/constants'
import {
  teacherInsights,
  adminInsights,
  recentItems,
  adminRecentActivity,
  beaconActivities,
  mockStudents,
  studentAssignments,
  sparkyRecommendations,
  funWithSparky,
  professionalDev,
  adminProfessionalDev,
} from '@/common/mock-data'

/* ── Mock upcoming calendar events ── */
const upcomingEvents = [
  { title: 'Cell Division Lab Report Due', date: 'Tomorrow', emoji: '🧬', className: 'Honors Biology', urgent: true },
  { title: 'Periodic Table Trends Quiz Due', date: 'Feb 25', emoji: '⚗️', className: 'Honors Chemistry', urgent: true },
  { title: 'Stoichiometry Problem Set Due', date: 'Feb 26', emoji: '🧪', className: 'Honors Chemistry', urgent: false },
  { title: 'Midterm Exam — Chemistry', date: 'Mar 5', emoji: '📝', className: 'Honors Chemistry', urgent: false },
  { title: 'Spring Science Fair', date: 'Mar 15', emoji: '🔬', className: 'All classes', urgent: false },
]

export default function HomePage() {
  const { role, user } = useRole()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const greeting = getGreeting()
  const firstName = user.name.split(' ')[0]

  if (role === 'student') {
    return <StudentHomepage greeting={greeting} userName={firstName} />
  }

  return role === 'teacher' ? (
    <TeacherHomepage greeting={greeting} userName={firstName} />
  ) : (
    <AdminHomepage greeting={greeting} userName={firstName} />
  )
}

/* ══════════════════════════════════════════════
   TEACHER HOMEPAGE — v2 Zapier-clean
   ══════════════════════════════════════════════ */

function TeacherHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const [activeTab, setActiveTab] = useState('brainstorms')

  const tabs = [
    { id: 'brainstorms', label: 'Brainstorms', icon: IconMessageCircle },
    { id: 'activities', label: 'Activities', icon: IconLayoutGrid },
  ]

  const quickActions = [
    { label: 'Lesson plan', icon: IconNotes },
    { label: 'Rubric', icon: IconTable },
    { label: 'Worksheet', icon: IconLayoutGrid },
    { label: 'Simplify text', icon: IconTextCaption },
  ]

  const activeActivities = beaconActivities.filter((a) => a.status === 'active')
  const assignedToGroups = activeActivities.filter((a) => a.classIds.length > 0).slice(0, 4)

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        {/* ═══ Greeting + Tabs + ChatBox ═══ */}
        <div className="mb-20 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            {/* GT Super — ONLY place it appears */}
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-6 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>

            {/* Tab bar — orange underline for active */}
            <div className="flex gap-5 mb-0">
              {tabs.map((tab) => {
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex items-center gap-1.5 pb-2.5 text-sm font-medium transition-colors border-b-[3px] -mb-px bg-transparent cursor-pointer',
                      activeTab === tab.id
                        ? 'border-primary text-foreground'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <TabIcon className="size-4" stroke={1.75} />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* ChatBox — square top corners (tabs above) */}
            <ChatBox
              placeholder="Ask Sparky to create a lesson plan, rubric, or worksheet..."
              className="rounded-t-none"
            />

            {/* Quick-action chips — outline only */}
            <div className="flex flex-wrap gap-2 mt-4">
              {quickActions.map((action) => {
                const ChipIcon = action.icon
                return (
                  <button
                    key={action.label}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-muted-foreground border border-border hover:border-border-hover hover:text-foreground transition-colors cursor-pointer bg-transparent"
                  >
                    <ChipIcon className="size-3.5" stroke={1.75} />
                    {action.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ═══ Main 2-column digest ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          {/* ── Left: Primary content ── */}
          <div className="space-y-8">
            {/* Celebrations */}
            {teacherInsights.filter((i) => i.type === 'celebration').length > 0 && (
              <div>
                <SectionHeader label="Celebrations" seeAllHref="/activities" />
                <div className="flex flex-col gap-3">
                  {teacherInsights
                    .filter((i) => i.type === 'celebration')
                    .map((insight) => (
                      <InsightCard key={insight.id} insight={insight} />
                    ))}
                </div>
              </div>
            )}

            {/* What needs your attention */}
            {teacherInsights.filter((i) => i.type === 'needs-attention').length > 0 && (
              <div>
                <SectionHeader label="What needs your attention" seeAllHref="/activities" />
                <div className="flex flex-col gap-3">
                  {teacherInsights
                    .filter((i) => i.type === 'needs-attention')
                    .map((insight) => (
                      <InsightCard key={insight.id} insight={insight} />
                    ))}
                </div>
              </div>
            )}

            {/* Activities assigned to classes */}
            <div>
              <SectionHeader label="Activities assigned to classes" seeAllHref="/activities" />
              <div className="flex flex-col gap-3">
                {assignedToGroups.map((activity) => {
                  const classes = activity.classIds
                    .map((id) => mockClasses.find((c) => c.id === id))
                    .filter(Boolean)
                  const totalStudents = classes.reduce((sum, c) => sum + (c?.studentCount || 0), 0)
                  const completedCount = Math.floor(totalStudents * (activity.sessionCount / (totalStudents * 1.5 + 10)))

                  return (
                    <Link key={activity.id} href="/activities" className="no-underline">
                      <Card variant="interactive" className="gap-2">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-foreground">{activity.title}</h3>
                          {activity.dueDate && (
                            <span className="text-xs text-muted-foreground">Due {activity.dueDate}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                          {classes.map((c, ci) => (
                            <span key={c?.id || ci} className="flex items-center gap-1">
                              <span>{c?.emoji}</span>
                              <span>{c?.name}</span>
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-status-green"
                              style={{ width: `${Math.round((completedCount / totalStudents) * 100)}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-foreground">
                            {completedCount}/{totalStudents}
                          </span>
                        </div>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Professional Development */}
            <div>
              <SectionHeader label="Professional development" seeAllHref="/activities" />
              <div className="flex flex-col gap-3">
                {professionalDev.map((pd, i) => (
                  <Link key={i} href="/activities" className="no-underline">
                    <Card variant="interactive" className="gap-2">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl flex-shrink-0 leading-none mt-px">{pd.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-foreground">{pd.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{pd.desc}</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right sidebar ── */}
          <div className="space-y-8">
            {/* Recent */}
            <div>
              <SectionHeader label="Recent" />
              <div>
                {recentItems.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl cursor-pointer no-underline hover:bg-secondary/60 transition-colors"
                  >
                    <span className="text-2xl flex-shrink-0 leading-none">
                      {item.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.type} · {item.time}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Coming up */}
            <div>
              <SectionHeader label="Coming up" />
              <div>
                {upcomingEvents.map((ev, i) => {
                  const endsWithDue = ev.title.endsWith(' Due')
                  const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                  return (
                    <Link key={i} href="/activities" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-2xl flex-shrink-0 leading-none">
                        {ev.emoji}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground truncate">
                          <span className="font-medium">{activityName}</span>
                          {endsWithDue && <span className="font-normal text-muted-foreground"> Due</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {ev.className}
                        </div>
                      </div>
                      <span className={cn(
                        'text-xs font-semibold flex-shrink-0',
                        ev.urgent ? 'text-status-red' : 'text-muted-foreground'
                      )}>
                        {ev.date}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN HOMEPAGE — Aggregate school view
   ══════════════════════════════════════════════ */

function AdminHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        {/* Greeting + ChatBox */}
        <div className="mb-24 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-5 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>
            <ChatBox
              placeholder="Ask Sparky about school performance, generate reports..."
              className=""
            />
          </div>
        </div>

        {/* ═══ 2-column layout ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          {/* Left: Insights + recent */}
          <div className="space-y-8">
            {/* Areas of opportunity */}
            <div>
              <SectionHeader label="Areas needing attention" seeAllHref="/activities" />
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
                <SectionHeader label="Celebrations" seeAllHref="/activities" />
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
              <SectionHeader label="Recent activity" seeAllHref="/activities" />
              <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
                {adminRecentActivity.map((item, i) => {
                  const initials = item.teacher.split(' ').map((n: string) => n[0]).join('').slice(0, 2)
                  return (
                    <div key={i} className="flex items-start gap-3 px-4 py-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-foreground flex-shrink-0 mt-0.5 border border-black/[0.03] dark:border-white/[0.03]">
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground leading-[1.4]">
                          <span className="font-semibold">{item.teacher}</span>{' '}
                          {item.action}{' '}
                          <span className="font-medium">{item.item}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                          <IconClock className="size-3" stroke={1.75} />
                          {item.time}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Card>
            </div>

            {/* Professional Development */}
            <div>
              <SectionHeader label="Professional development" seeAllHref="/activities" />
              <div className="flex flex-col gap-3">
                {adminProfessionalDev.map((pd, i) => (
                  <Link key={i} href="/activities" className="no-underline">
                    <Card variant="interactive" className="gap-2">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl flex-shrink-0 leading-none mt-px">{pd.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-foreground">{pd.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{pd.desc}</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-8">
            {/* Coming up */}
            <div>
              <SectionHeader label="Coming up" />
              <div>
                {upcomingEvents.slice(0, 3).map((ev, i) => {
                  const endsWithDue = ev.title.endsWith(' Due')
                  const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                  return (
                    <Link key={i} href="/activities" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-2xl flex-shrink-0 leading-none">
                        {ev.emoji}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground truncate">
                          <span className="font-medium">{activityName}</span>
                          {endsWithDue && <span className="font-normal text-muted-foreground"> Due</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">{ev.className}</div>
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground flex-shrink-0">{ev.date}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   STUDENT HOMEPAGE — Task-focused, minimal
   ══════════════════════════════════════════════ */

function StudentHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const activeAssignments = studentAssignments.filter((a) => a.status !== 'completed')
  const completedAssignments = studentAssignments.filter((a) => a.status === 'completed')

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        {/* Greeting + ChatBox */}
        <div className="mb-24 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-5 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>
            <ChatBox
              placeholder="Ask Sparky for help with homework, explain a concept, or quiz you..."
              className=""
            />
          </div>
        </div>

        {/* ═══ Main 2-column digest ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          {/* ── Left: Primary content ── */}
          <div className="space-y-8">
            {/* Due soon / assigned */}
            <div>
              <SectionHeader label="Assigned to you" seeAllHref="/activities" />
              {activeAssignments.length === 0 ? (
                <Card className="p-8 gap-2 text-center">
                  <IconCheck className="size-10 text-status-green mx-auto mb-2" stroke={1.75} />
                  <h3 className="text-sm font-semibold text-foreground">You&apos;re all caught up!</h3>
                  <p className="text-xs text-muted-foreground">No assignments due right now.</p>
                </Card>
              ) : (
                <div className="flex flex-col gap-3">
                  {activeAssignments.map((assignment) => {
                    const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                    const isUrgent = daysUntilDue <= 2
                    return (
                      <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                        <Card variant="interactive" className="gap-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{assignment.classEmoji}</span>
                              <h3 className="text-sm font-semibold text-foreground">{assignment.title}</h3>
                            </div>
                            <Badge className="text-xs">
                              {assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>{assignment.className}</span>
                            <span>·</span>
                            <span className={cn(isUrgent ? 'text-status-red font-semibold' : '')}>
                              Due in {daysUntilDue} days
                            </span>
                          </div>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Recently completed */}
            {completedAssignments.length > 0 && (
              <div>
                <SectionHeader label="Recently completed" seeAllHref="/activities" />
                <div className="flex flex-col gap-2">
                  {completedAssignments.map((assignment) => (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                      <Card variant="interactive" className="py-3 gap-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-status-green/15 flex items-center justify-center flex-shrink-0">
                              <IconCheck className="size-3 text-status-green" stroke={2} />
                            </div>
                            <span className="text-sm">{assignment.classEmoji}</span>
                            <span className="text-sm font-medium text-foreground">{assignment.title}</span>
                            <span className="text-xs text-muted-foreground">· {assignment.className}</span>
                          </div>
                          <span className="text-xs font-medium text-status-green">Completed</span>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right sidebar ── */}
          <div className="space-y-8">
            {/* Sparky Recommends */}
            <div>
              <SectionHeader label="Sparky recommends" />
              <p className="text-xs text-muted-foreground -mt-1 mb-3">
                Based on your recent work and areas of growth.
              </p>
              <div className="flex flex-col gap-3">
                {sparkyRecommendations.map((rec) => (
                  <Card key={rec.id} variant="interactive" className="gap-2">
                    <div className="flex items-start gap-3">
                      <GradientIcon
                        icon={IconBolt}
                        from="#E8A817"
                        to="#F2C94C"
                        size={22}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground mb-0.5">{rec.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className="text-xs">{rec.subject}</Badge>
                          <span className="text-xs text-muted-foreground">{rec.estimatedTime}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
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
    <div className="flex items-baseline justify-between mb-2">
      <span className="text-section-header">
        {label}
      </span>
      {seeAllHref && (
        <Link href={seeAllHref} className="text-xs text-muted-foreground font-medium no-underline hover:text-foreground hover:underline">
          See all
        </Link>
      )}
    </div>
  )
}
