'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  IconMessageCircle,
  IconBolt,
  IconClock,
  IconCheck,
  IconArrowRight,
  IconUsers,
  IconChartBar,
  IconBook,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
  IconSchool,
  IconSparkles,
  IconMessageCircle2,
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
  studentAssignments,
  sparkyRecommendations,
  professionalDev,
  adminProfessionalDev,
  adminSchoolMetrics,
  parentChildSummaries,
  parentUpcomingDeadlines,
  parentTeacherFeedback,
} from '@/common/mock-data'

/* ── Mock upcoming calendar events ── */
const upcomingEvents = [
  { title: 'Cell Division Lab Report Due', date: 'Tomorrow', emoji: '🧬', className: 'Honors Biology', urgent: true },
  { title: 'Periodic Table Trends Quiz Due', date: 'Feb 25', emoji: '⚗️', className: 'Honors Chemistry', urgent: true },
  { title: 'Stoichiometry Problem Set Due', date: 'Feb 26', emoji: '🧪', className: 'Honors Chemistry', urgent: false },
  { title: 'Midterm Exam — Chemistry', date: 'Mar 5', emoji: '📝', className: 'Honors Chemistry', urgent: false },
  { title: 'Spring Science Fair', date: 'Mar 15', emoji: '🔬', className: 'All classes', urgent: false },
]

/* ── Contextual suggestion chips per persona ── */
interface Suggestion {
  label: string
  icon: string
  color: string
}

const suggestionColors = [
  'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'bg-purple-500/10 text-purple-600 dark:text-purple-400',
] as const

const homeSuggestions: Record<string, Suggestion[]> = {
  teacher: [
    { label: "Grade the Cell Division lab reports for Honors Bio", icon: "\u270f\ufe0f", color: suggestionColors[0] },
    { label: "Create a stoichiometry practice quiz for tomorrow", icon: "\ud83e\uddea", color: suggestionColors[1] },
    { label: "Write report card comments for AP Chemistry", icon: "\ud83d\udcdd", color: suggestionColors[2] },
    { label: "Differentiate my worksheet for ESL students", icon: "\ud83c\udfaf", color: suggestionColors[3] },
  ],
  teacherNew: [
    { label: "Help me plan my first chemistry lesson", icon: "\ud83e\uddea", color: suggestionColors[0] },
    { label: "Create a grading rubric for lab reports", icon: "\ud83d\udccb", color: suggestionColors[1] },
    { label: "What activities work well for 10th graders?", icon: "\ud83d\udca1", color: suggestionColors[2] },
    { label: "Import my curriculum standards", icon: "\ud83d\udce5", color: suggestionColors[3] },
  ],
  admin: [
    { label: "Which teachers haven\u2019t created activities this week?", icon: "\ud83d\udcca", color: suggestionColors[0] },
    { label: "Summarize student engagement trends for February", icon: "\ud83d\udcc8", color: suggestionColors[1] },
    { label: "Draft a parent newsletter about our AI program", icon: "\u2709\ufe0f", color: suggestionColors[2] },
    { label: "Show me classes with declining test scores", icon: "\ud83d\uddd3\ufe0f", color: suggestionColors[3] },
  ],
  adminNew: [
    { label: "Help me configure our school grading policy", icon: "\u2699\ufe0f", color: suggestionColors[0] },
    { label: "What reports can I generate for the school board?", icon: "\ud83d\udcca", color: suggestionColors[1] },
    { label: "How do I invite teachers to the workspace?", icon: "\ud83d\udc65", color: suggestionColors[2] },
    { label: "Show me a sample analytics dashboard", icon: "\ud83d\udcc8", color: suggestionColors[3] },
  ],
  student: [
    { label: "Quiz me on periodic table trends for Friday", icon: "\u269b\ufe0f", color: suggestionColors[0] },
    { label: "Help me outline my AP English essay", icon: "\ud83d\udcdd", color: suggestionColors[1] },
    { label: "Explain cell division for tomorrow\u2019s lab report", icon: "\ud83e\uddec", color: suggestionColors[2] },
    { label: "Create a study plan for my chemistry midterm", icon: "\ud83d\udcc5", color: suggestionColors[3] },
  ],
  studentNew: [
    { label: "Quiz me on what I learned in chemistry today", icon: "\ud83e\uddea", color: suggestionColors[0] },
    { label: "Help me organize my study schedule this week", icon: "\ud83d\udcc5", color: suggestionColors[1] },
    { label: "Explain how Flint activities work", icon: "\ud83d\udca1", color: suggestionColors[2] },
    { label: "What can you help me with?", icon: "\u2728", color: suggestionColors[3] },
  ],
  parent: [
    { label: "How did Paris do on her biology lab this week?", icon: "\ud83e\uddec", color: suggestionColors[0] },
    { label: "What\u2019s Eli struggling with in 7th grade math?", icon: "\ud83d\udcca", color: suggestionColors[1] },
    { label: "Summarize both kids\u2019 grades for February", icon: "\ud83d\udccb", color: suggestionColors[2] },
    { label: "Are there any deadlines I should know about?", icon: "\ud83d\udcc5", color: suggestionColors[3] },
  ],
  parentNew: [
    { label: "How is Paris doing in her classes overall?", icon: "\ud83c\udf93", color: suggestionColors[0] },
    { label: "What assignments does Eli have coming up?", icon: "\ud83d\udcc5", color: suggestionColors[1] },
    { label: "Show me Paris\u2019s recent teacher feedback", icon: "\ud83d\udcac", color: suggestionColors[2] },
    { label: "What can Sparky tell me as a parent?", icon: "\u2728", color: suggestionColors[3] },
  ],
}

function SuggestionCards({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-5">
      {suggestions.map((s) => (
        <button
          key={s.label}
          className="flex items-center gap-3 rounded-xl border border-border p-3.5
            hover:border-border-hover hover:bg-secondary/40
            transition-colors cursor-pointer bg-transparent text-left"
        >
          <span className={cn(
            'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-base',
            s.color
          )}>
            {s.icon}
          </span>
          <span className="text-sm text-muted-foreground leading-snug line-clamp-2">
            {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}

export default function HomePage() {
  const { role, user, isNewUser } = useRole()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const greeting = getGreeting()
  const firstName = user.name.split(' ')[0]

  if (role === 'parent') {
    return isNewUser
      ? <ParentNewHomepage greeting={greeting} userName={firstName} />
      : <ParentHomepage greeting={greeting} userName={firstName} />
  }

  if (role === 'student') {
    return isNewUser
      ? <StudentNewHomepage greeting={greeting} userName={firstName} />
      : <StudentHomepage greeting={greeting} userName={firstName} />
  }

  if (role === 'admin') {
    return isNewUser
      ? <AdminNewHomepage greeting={greeting} userName={firstName} />
      : <AdminHomepage greeting={greeting} userName={firstName} />
  }

  return isNewUser
    ? <TeacherNewHomepage greeting={greeting} userName={firstName} />
    : <TeacherHomepage greeting={greeting} userName={firstName} />
}

/* ══════════════════════════════════════════════
   TEACHER HOMEPAGE — Returning user
   ══════════════════════════════════════════════ */

function TeacherHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const activeActivities = beaconActivities.filter((a) => a.status === 'active')
  const assignedToGroups = activeActivities.filter((a) => a.classIds.length > 0).slice(0, 4)

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-20 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-6 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>

            <ChatBox placeholder="Ask Sparky to create a lesson plan, rubric, or worksheet..." />
            <SuggestionCards suggestions={homeSuggestions.teacher} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="space-y-8">
            {teacherInsights.filter((i) => i.type === 'celebration').length > 0 && (
              <div>
                <SectionHeader label="Celebrations" seeAllHref="/activities" />
                <div className="flex flex-col gap-3">
                  {teacherInsights.filter((i) => i.type === 'celebration').map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </div>
            )}

            {teacherInsights.filter((i) => i.type === 'needs-attention').length > 0 && (
              <div>
                <SectionHeader label="What needs your attention" seeAllHref="/activities" />
                <div className="flex flex-col gap-3">
                  {teacherInsights.filter((i) => i.type === 'needs-attention').map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <SectionHeader label="Activities assigned to classes" seeAllHref="/activities" />
              <div className="flex flex-col gap-3">
                {assignedToGroups.map((activity) => {
                  const classes = activity.classIds.map((id) => mockClasses.find((c) => c.id === id)).filter(Boolean)
                  const totalStudents = classes.reduce((sum, c) => sum + (c?.studentCount || 0), 0)
                  const completedCount = Math.floor(totalStudents * (activity.sessionCount / (totalStudents * 1.5 + 10)))
                  return (
                    <Link key={activity.id} href={`/activities/${activity.id}/overview`} className="no-underline">
                      <Card variant="interactive" className="gap-2">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-foreground">{activity.title}</h3>
                          {activity.dueDate && <span className="text-xs text-muted-foreground">Due {activity.dueDate}</span>}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                          {classes.map((c, ci) => (
                            <span key={c?.id || ci} className="flex items-center gap-1"><span>{c?.emoji}</span><span>{c?.name}</span></span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-status-green" style={{ width: `${Math.round((completedCount / totalStudents) * 100)}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-foreground">{completedCount}/{totalStudents}</span>
                        </div>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>

            <div>
              <SectionHeader label="Professional development" seeAllHref="/libraries" />
              <div className="flex flex-col gap-3">
                {professionalDev.map((pd, i) => (
                  <Link key={i} href="/libraries" className="no-underline">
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

          <div className="space-y-8">
            <div>
              <SectionHeader label="Recent" />
              <div>
                {recentItems.map((item, i) => (
                  <Link key={i} href={item.href} className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl cursor-pointer no-underline hover:bg-secondary/60 transition-colors">
                    <span className="text-2xl flex-shrink-0 leading-none">{item.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{item.type} · {item.time}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <SectionHeader label="Coming up" />
              <div>
                {upcomingEvents.map((ev, i) => {
                  const endsWithDue = ev.title.endsWith(' Due')
                  const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                  return (
                    <Link key={i} href="/calendar" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-2xl flex-shrink-0 leading-none">{ev.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground truncate">
                          <span className="font-medium">{activityName}</span>
                          {endsWithDue && <span className="font-normal text-muted-foreground"> Due</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">{ev.className}</div>
                      </div>
                      <span className={cn('text-xs font-semibold flex-shrink-0', ev.urgent ? 'text-status-red' : 'text-muted-foreground')}>{ev.date}</span>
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
   TEACHER HOMEPAGE — New user (empty state)
   ══════════════════════════════════════════════ */

function TeacherNewHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const onboardingCards = [
    { emoji: '📚', title: 'Create your first class', desc: 'Set up a class and invite students to get started.', href: '/classes', cta: 'Create class' },
    { emoji: '📋', title: 'Upload your curriculum', desc: 'Add curriculum standards so Sparky can align activities.', href: '/curriculum', cta: 'Upload curriculum' },
    { emoji: '🔬', title: 'Try an activity from the library', desc: 'Browse ready-made activities created by other teachers.', href: '/libraries', cta: 'Explore library' },
    { emoji: '📊', title: 'Set up your gradebook', desc: 'Configure grading categories and weights for your classes.', href: '/gradebook', cta: 'Set up grades' },
  ]

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-16 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight">
              Welcome to Flint, {userName}! 🎉
            </h1>
            <p className="text-base text-muted-foreground mb-6">You&apos;ve been invited to Chilton Preparatory. Let&apos;s get you set up.</p>
            <ChatBox placeholder="Ask Sparky to help you create a lesson plan, rubric, or worksheet..." />
            <SuggestionCards suggestions={homeSuggestions.teacherNew} />
          </div>
        </div>

        <div className="max-w-[700px] mx-auto animate-fade-up" style={{ animationDelay: '100ms' }}>
          <SectionHeader label="Get started" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {onboardingCards.map((card) => (
              <Link key={card.href} href={card.href} className="no-underline">
                <Card variant="interactive" className="h-full gap-3">
                  <span className="text-3xl">{card.emoji}</span>
                  <h3 className="text-sm font-semibold text-foreground">{card.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
                  <span className="text-xs font-semibold text-primary mt-auto flex items-center gap-1">
                    {card.cta} <IconArrowRight className="size-3" stroke={2} />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN HOMEPAGE — Returning user
   ══════════════════════════════════════════════ */

function AdminHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const metrics = [
    { label: 'Total Students', value: adminSchoolMetrics.totalStudents, icon: IconUsers },
    { label: 'Active Teachers', value: adminSchoolMetrics.activeTeachers, icon: IconSchool },
    { label: 'Activities This Week', value: adminSchoolMetrics.activitiesThisWeek, icon: IconBolt },
    { label: 'Avg Engagement', value: `${adminSchoolMetrics.avgEngagement}%`, icon: IconChartBar },
  ]

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-12 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-5 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>
            <ChatBox placeholder="Ask Sparky about school performance, generate reports..." />
            <SuggestionCards suggestions={homeSuggestions.admin} />
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-fade-up" style={{ animationDelay: '80ms' }}>
          {metrics.map((m) => {
            const MIcon = m.icon
            return (
              <Link key={m.label} href="/analytics" className="no-underline">
                <Card variant="interactive" className="gap-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MIcon className="size-4 text-muted-foreground" stroke={1.75} />
                    <span className="text-xs font-medium text-muted-foreground">{m.label}</span>
                  </div>
                  <span className="text-2xl font-bold text-foreground">{m.value}</span>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="space-y-8">
            <div>
              <SectionHeader label="Areas needing attention" seeAllHref="/analytics" />
              <div className="flex flex-col gap-3">
                {adminInsights.filter((i) => i.type !== 'celebration').map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            </div>

            {adminInsights.filter((i) => i.type === 'celebration').length > 0 && (
              <div>
                <SectionHeader label="Celebrations" seeAllHref="/analytics" />
                <div className="flex flex-col gap-3">
                  {adminInsights.filter((i) => i.type === 'celebration').map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <SectionHeader label="Staff activity" seeAllHref="/staff" />
              <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
                {adminRecentActivity.map((item, i) => {
                  const initials = item.teacher.split(' ').map((n: string) => n[0]).join('').slice(0, 2)
                  return (
                    <div key={i} className="flex items-start gap-3 px-4 py-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-foreground flex-shrink-0 mt-0.5 border border-black/[0.03] dark:border-white/[0.03]">{initials}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground leading-[1.4]">
                          <span className="font-semibold">{item.teacher}</span>{' '}{item.action}{' '}<span className="font-medium">{item.item}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                          <IconClock className="size-3" stroke={1.75} />{item.time}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Card>
            </div>

            <div>
              <SectionHeader label="Professional development" seeAllHref="/libraries" />
              <div className="flex flex-col gap-3">
                {adminProfessionalDev.map((pd, i) => (
                  <Link key={i} href="/libraries" className="no-underline">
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

          <div className="space-y-8">
            <div>
              <SectionHeader label="Curriculum progress" />
              <Card className="gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Standards covered</span>
                  <span className="text-sm font-bold text-foreground">{adminSchoolMetrics.curriculumCoverage}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${adminSchoolMetrics.curriculumCoverage}%` }} />
                </div>
                <Link href="/curriculum" className="text-xs font-medium text-primary no-underline hover:underline flex items-center gap-1">
                  View curriculum gaps <IconArrowRight className="size-3" stroke={2} />
                </Link>
              </Card>
            </div>

            <div>
              <SectionHeader label="Coming up" />
              <div>
                {upcomingEvents.slice(0, 3).map((ev, i) => {
                  const endsWithDue = ev.title.endsWith(' Due')
                  const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                  return (
                    <Link key={i} href="/calendar" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-2xl flex-shrink-0 leading-none">{ev.emoji}</span>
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

            <div>
              <SectionHeader label="Quick actions" />
              <div className="flex flex-col gap-2">
                {[
                  { label: 'View analytics', href: '/analytics', icon: IconChartBar },
                  { label: 'Manage curriculum', href: '/curriculum', icon: IconBook },
                  { label: 'Review staff', href: '/staff', icon: IconUsers },
                ].map((a) => {
                  const AIcon = a.icon
                  return (
                    <Link key={a.href} href={a.href} className="flex items-center gap-2.5 py-2.5 px-3 -mx-3 rounded-xl no-underline text-sm font-medium text-foreground hover:bg-secondary/60 transition-colors">
                      <AIcon className="size-4 text-muted-foreground" stroke={1.75} />
                      {a.label}
                      <IconArrowRight className="size-3 text-muted-foreground ml-auto" stroke={1.75} />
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
   ADMIN HOMEPAGE — New user (empty state)
   ══════════════════════════════════════════════ */

function AdminNewHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const steps = [
    { emoji: '🏫', title: 'Set up your workspace', desc: 'Configure your school name, term dates, and grade levels.', href: '/settings', cta: 'Configure workspace', done: true },
    { emoji: '🔗', title: 'Connect your LMS', desc: 'Link your learning management system for automatic data sync.', href: '/settings', cta: 'Connect LMS', done: false },
    { emoji: '📋', title: 'Upload curriculum standards', desc: 'Upload AP, IB, or Common Core standards for alignment tracking.', href: '/curriculum', cta: 'Upload curriculum', done: false },
    { emoji: '👥', title: 'Invite teachers', desc: 'Add teachers and staff to your workspace so they can start creating.', href: '/staff', cta: 'Invite teachers', done: false },
  ]

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-16 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight">
              Welcome to Flint, {userName}! 🎉
            </h1>
            <p className="text-base text-muted-foreground mb-6">Your workspace is ready. Let&apos;s get Chilton Preparatory set up.</p>
            <ChatBox placeholder="Ask Sparky about school setup, generating reports..." />
            <SuggestionCards suggestions={homeSuggestions.adminNew} />
          </div>
        </div>

        <div className="max-w-[700px] mx-auto animate-fade-up" style={{ animationDelay: '100ms' }}>
          <SectionHeader label="Setup checklist" />
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <Link key={i} href={step.href} className="no-underline">
                <Card variant="interactive" className="gap-2">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">{step.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={cn('text-sm font-semibold', step.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{step.title}</h3>
                        {step.done && (
                          <div className="w-5 h-5 rounded-full bg-status-green/15 flex items-center justify-center">
                            <IconCheck className="size-3 text-status-green" stroke={2} />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{step.desc}</p>
                      {!step.done && (
                        <span className="text-xs font-semibold text-primary mt-1 flex items-center gap-1">
                          {step.cta} <IconArrowRight className="size-3" stroke={2} />
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   STUDENT HOMEPAGE — Returning user
   ══════════════════════════════════════════════ */

function StudentHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const activeAssignments = studentAssignments.filter((a) => a.status !== 'completed')
  const completedAssignments = studentAssignments.filter((a) => a.status === 'completed')

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-24 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-5 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>
            <ChatBox placeholder="Ask Sparky for help with homework, explain a concept, or quiz you..." />
            <SuggestionCards suggestions={homeSuggestions.student} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="space-y-8">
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
                            <Badge className="text-xs">{assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}</Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>{assignment.className}</span>
                            <span>·</span>
                            <span className={cn(isUrgent ? 'text-status-red font-semibold' : '')}>Due in {daysUntilDue} days</span>
                          </div>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {completedAssignments.length > 0 && (
              <div>
                <SectionHeader label="Recently completed" seeAllHref="/gradebook" />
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

          <div className="space-y-8">
            <div>
              <SectionHeader label="Class mastery" seeAllHref="/gradebook" />
              <div className="flex flex-col gap-2">
                {[
                  { id: 'honors-chemistry-10', emoji: '⚗️', name: 'Honors Chemistry', grade: 87 },
                  { id: 'honors-biology-10', emoji: '🧬', name: 'Honors Biology', grade: 82 },
                  { id: 'ap-english-10', emoji: '📝', name: 'AP English', grade: 91 },
                  { id: 'world-history-10', emoji: '🌍', name: 'World History', grade: 78 },
                  { id: 'precalculus-honors-10', emoji: '📐', name: 'Precalculus Honors', grade: 84 },
                ].map((cls) => (
                  <Link key={cls.id} href={`/gradebook/${cls.id}`} className="no-underline">
                    <div className="flex items-center gap-3 py-2 px-3 -mx-3 rounded-xl hover:bg-secondary/60 transition-colors">
                      <span className="text-base flex-shrink-0">{cls.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-foreground truncate">{cls.name}</span>
                          <span className="text-xs font-semibold text-foreground ml-2">{cls.grade}%</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={cn(
                              'h-full rounded-full',
                              cls.grade >= 90 ? 'bg-status-green' : cls.grade >= 80 ? 'bg-primary' : cls.grade >= 70 ? 'bg-status-yellow' : 'bg-status-red'
                            )}
                            style={{ width: `${cls.grade}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <SectionHeader label="Sparky recommends" />
              <p className="text-xs text-muted-foreground -mt-1 mb-3">Based on your recent work and areas of growth.</p>
              <div className="flex flex-col gap-3">
                {sparkyRecommendations.map((rec) => (
                  <Card key={rec.id} variant="interactive" className="gap-2">
                    <div className="flex items-start gap-3">
                      <GradientIcon icon={IconBolt} from="#E8A817" to="#F2C94C" size={22} className="mt-0.5" />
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
   STUDENT HOMEPAGE — New user (empty state)
   ══════════════════════════════════════════════ */

function StudentNewHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const enrolledClasses = mockClasses.filter((c) =>
    ['honors-chemistry-10', 'honors-biology-10', 'ap-english-10', 'world-history-10', 'precalculus-honors-10'].includes(c.id)
  )

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-16 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight">
              Welcome to Flint, {userName}! 🎉
            </h1>
            <p className="text-base text-muted-foreground mb-6">
              You&apos;re enrolled in {enrolledClasses.length} classes. No assignments yet — your teachers will add them soon.
            </p>
            <ChatBox placeholder="Ask Sparky for help with homework, explain a concept, or quiz you..." />
            <SuggestionCards suggestions={homeSuggestions.studentNew} />
          </div>
        </div>

        <div className="max-w-[700px] mx-auto space-y-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div>
            <SectionHeader label="Your classes" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {enrolledClasses.map((cls) => (
                <Link key={cls.id} href={`/classes/${cls.id}`} className="no-underline">
                  <Card variant="interactive" className="gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cls.emoji}</span>
                      <h3 className="text-sm font-semibold text-foreground">{cls.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">{cls.teacher} · No assignments yet</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader label="Try chatting with Sparky" />
            <Card className="gap-3 bg-learning-peach/10 dark:bg-learning-peach/5">
              <div className="flex items-start gap-3">
                <IconSparkles className="size-6 text-primary flex-shrink-0 mt-0.5" stroke={1.75} />
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">Sparky is your AI study buddy</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                    Ask Sparky to help with homework, explain tricky concepts, quiz you on material, or create study plans.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Explain photosynthesis to me', 'Quiz me on the periodic table', 'Help me outline my essay', 'Create a study plan'].map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => document.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt } }))}
                        className="px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-card text-foreground cursor-pointer transition-all hover:bg-secondary hover:border-muted-foreground"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   PARENT HOMEPAGE — Returning user
   ══════════════════════════════════════════════ */

function ParentHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  const TrendIcon = { up: IconTrendingUp, down: IconTrendingDown, stable: IconMinus }

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-12 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-5 leading-tight tracking-tight">
              {greeting}, {userName}
            </h1>
            <ChatBox placeholder="Ask Sparky about your children's progress, upcoming deadlines..." />
            <SuggestionCards suggestions={homeSuggestions.parent} />
          </div>
        </div>

        {/* Children summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 animate-fade-up" style={{ animationDelay: '80ms' }}>
          {parentChildSummaries.map((child) => {
            const Trend = TrendIcon[child.trend]
            return (
              <Link key={child.studentId} href={`/students/${child.studentId}`} className="no-underline">
                <Card variant="interactive" className="gap-3">
                  <div className="flex items-center gap-3">
                    {child.avatar && (
                      <Image src={child.avatar} alt={child.name} width={40} height={40} className="rounded-full object-cover flex-shrink-0" unoptimized />
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{child.name}</h3>
                      <p className="text-xs text-muted-foreground">{child.grade} grade · {child.classCount} classes</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">Average</div>
                      <div className="flex items-center gap-1">
                        <span className="text-lg font-bold text-foreground">{child.gradeAvg}%</span>
                        <Trend className={cn('size-3.5', child.trend === 'up' ? 'text-status-green' : child.trend === 'down' ? 'text-status-red' : 'text-muted-foreground')} stroke={2} />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">This week</div>
                      <span className="text-lg font-bold text-foreground">{child.activitiesThisWeek}</span>
                      <span className="text-xs text-muted-foreground ml-1">activities</span>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">Upcoming</div>
                      <span className="text-lg font-bold text-foreground">{child.upcomingDeadlines}</span>
                      <span className="text-xs text-muted-foreground ml-1">due</span>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="space-y-8">
            <div>
              <SectionHeader label="Upcoming deadlines" />
              <div className="flex flex-col gap-3">
                {parentUpcomingDeadlines.map((d, i) => (
                  <Card key={i} variant="interactive" className="gap-1 py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{d.emoji}</span>
                        <h3 className="text-sm font-semibold text-foreground">{d.title}</h3>
                      </div>
                      <span className={cn('text-xs font-semibold flex-shrink-0', d.urgent ? 'text-status-red' : 'text-muted-foreground')}>{d.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground ml-7">
                      <Badge variant="outline" className="text-xs py-0">{d.child}</Badge>
                      <span>{d.className}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <SectionHeader label="Recent teacher feedback" />
              <div className="flex flex-col gap-3">
                {parentTeacherFeedback.map((fb, i) => (
                  <Card key={i} className="gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{fb.teacher}</span>
                        <Badge variant="outline" className="text-xs py-0">{fb.child}</Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">{fb.time}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">&ldquo;{fb.comment}&rdquo;</p>
                    <span className="text-xs text-muted-foreground">{fb.subject}</span>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <SectionHeader label="Quick actions" />
              <div className="flex flex-col gap-2">
                {[
                  { label: "View Paris's profile", href: '/students/stu-1', icon: IconUsers },
                  { label: "View Eli's profile", href: '/students/eli-1', icon: IconUsers },
                  { label: 'Message a teacher', href: '/messages', icon: IconMessageCircle2 },
                ].map((a) => {
                  const AIcon = a.icon
                  return (
                    <Link key={a.href} href={a.href} className="flex items-center gap-2.5 py-2.5 px-3 -mx-3 rounded-xl no-underline text-sm font-medium text-foreground hover:bg-secondary/60 transition-colors">
                      <AIcon className="size-4 text-muted-foreground" stroke={1.75} />
                      {a.label}
                      <IconArrowRight className="size-3 text-muted-foreground ml-auto" stroke={1.75} />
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
   PARENT HOMEPAGE — New user (empty state)
   ══════════════════════════════════════════════ */

function ParentNewHomepage({ greeting, userName }: { greeting: string; userName: string }) {
  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-14 max-w-[1100px] mx-auto">
        <div className="mb-16 animate-fade-up">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight">
              Welcome to Flint, {userName}! 🎉
            </h1>
            <p className="text-base text-muted-foreground mb-6">
              You&apos;re connected to Paris and Eli&apos;s accounts at Chilton Preparatory.
            </p>
            <ChatBox placeholder="Ask Sparky about your children's progress, upcoming deadlines..." />
            <SuggestionCards suggestions={homeSuggestions.parentNew} />
          </div>
        </div>

        <div className="max-w-[700px] mx-auto space-y-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div>
            <SectionHeader label="Your children" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {parentChildSummaries.map((child) => (
                <Link key={child.studentId} href={`/students/${child.studentId}`} className="no-underline">
                  <Card variant="interactive" className="gap-3">
                    <div className="flex items-center gap-3">
                      {child.avatar && (
                        <Image src={child.avatar} alt={child.name} width={40} height={40} className="rounded-full object-cover flex-shrink-0" unoptimized />
                      )}
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{child.name}</h3>
                        <p className="text-xs text-muted-foreground">{child.grade} grade · {child.classCount} classes</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <div className="text-xs text-muted-foreground mb-0.5">Average</div>
                        <span className="text-lg font-bold text-muted-foreground/50">—</span>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-0.5">This week</div>
                        <span className="text-lg font-bold text-muted-foreground/50">0</span>
                        <span className="text-xs text-muted-foreground ml-1">activities</span>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-0.5">Upcoming</div>
                        <span className="text-lg font-bold text-muted-foreground/50">0</span>
                        <span className="text-xs text-muted-foreground ml-1">due</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader label="Getting started" />
            <Card className="gap-3 bg-learning-peach/10 dark:bg-learning-peach/5">
              <div className="flex items-start gap-3">
                <IconSparkles className="size-6 text-primary flex-shrink-0 mt-0.5" stroke={1.75} />
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">Ask Sparky about your children</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Sparky can tell you how Paris and Eli are doing, summarize upcoming deadlines, and share teacher feedback. Click the Sparky icon in the top-right to start a conversation.
                  </p>
                </div>
              </div>
            </Card>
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
      <span className="text-section-header">{label}</span>
      {seeAllHref && (
        <Link href={seeAllHref} className="text-xs text-muted-foreground font-medium no-underline hover:text-foreground hover:underline">
          See all
        </Link>
      )}
    </div>
  )
}
