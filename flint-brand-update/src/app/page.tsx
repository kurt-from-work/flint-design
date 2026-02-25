'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import {
  IconTable,
  IconFileText,
  IconBookmark,
  IconCalculator,
  IconMessage,
  IconChevronLeft,
  IconChevronRight,
  IconRobot,
  IconBulb,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
  IconClock,
  IconArrowRight,
  IconAlertCircle,
  IconBolt,
  IconCheck,
  IconStarFilled,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { ChatBox } from '@/client/components/chat/chat-box'
import { InsightCard } from '@/client/components/cards/insight-card'
import { useRole } from '@/client/components/role-context'
import { mockClasses } from '@/common/constants'
import {
  teacherInsights,
  adminInsights,
  adminMetrics,
  recentItems,
  adminRecentActivity,
  beaconActivities,
  mockStudents,
  studentAssignments,
  sparkyRecommendations,
  professionalDev,
  adminProfessionalDev,
  funWithSparky,
} from '@/common/mock-data'

/* ── Icon maps ── */
const recentIconMap: Record<string, TablerIcon> = {
  table: IconTable,
  bookmarked: IconBookmark,
  message: IconMessage,
  calculator: IconCalculator,
  file: IconFileText,
  flask: IconBolt,
}

const recentColorMap: Record<string, string> = {
  peach: 'bg-learning-peach/60 text-ui-red',
  blue: 'bg-learning-blue/60 text-ui-blue',
  green: 'bg-learning-green/60 text-ui-green',
  purple: 'bg-learning-mauve/60 text-ui-violet',
}

const devIconMap: Record<string, TablerIcon> = {
  bot: IconRobot,
  lightbulb: IconBulb,
  trending: IconTrendingUp,
}

const devColorMap: Record<string, string> = {
  blue: 'bg-learning-blue text-ui-blue',
  green: 'bg-learning-green text-ui-green',
  purple: 'bg-learning-lavender text-ui-violet',
}

/* ── Mock upcoming calendar events for homepage ── */
const upcomingEvents = [
  { title: 'Cell Division Lab Report Due', date: 'Tomorrow', emoji: '🧬', classEmoji: '🔬', className: 'Honors Biology', type: 'due-date' as const, urgent: true },
  { title: 'Periodic Table Trends Quiz Due', date: 'Feb 25', emoji: '⚗️', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'due-date' as const, urgent: true },
  { title: 'Stoichiometry Problem Set Due', date: 'Feb 26', emoji: '🧪', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'due-date' as const, urgent: false },
  { title: 'Midterm Exam — Chemistry', date: 'Mar 5', emoji: '📝', classEmoji: '⚗️', className: 'Honors Chemistry', type: 'assessment' as const, urgent: false },
  { title: 'Spring Science Fair', date: 'Mar 15', emoji: '🔬', classEmoji: '', className: 'All classes', type: 'event' as const, urgent: false },
]

/* ── Library activities for carousel ── */
const libraryActivities = [
  { title: 'Ecosystem Interactions Simulation', emoji: '🌿', subject: 'Biology', type: 'Simulation' },
  { title: 'Shakespearean Sonnet Analysis', emoji: '📜', subject: 'English', type: 'Activity' },
  { title: 'Quadratic Equations Challenge', emoji: '📐', subject: 'Math', type: 'Practice Set' },
  { title: 'Civil Rights Movement Timeline', emoji: '✊', subject: 'History', type: 'Interactive' },
  { title: 'Chemical Bonding Models', emoji: '⚛️', subject: 'Chemistry', type: 'Lab' },
  { title: 'Persuasive Essay Workshop', emoji: '✍️', subject: 'English', type: 'Writing' },
  { title: 'Plate Tectonics Explorer', emoji: '🌍', subject: 'Earth Science', type: 'Simulation' },
  { title: 'Statistics & Probability', emoji: '📊', subject: 'Math', type: 'Practice Set' },
  { title: 'French Revolution Debate', emoji: '🏛️', subject: 'History', type: 'Discussion' },
  { title: 'Photosynthesis Deep Dive', emoji: '🌱', subject: 'Biology', type: 'Activity' },
  { title: 'Poetry Slam Prep', emoji: '🎤', subject: 'English', type: 'Creative' },
]

const libraryColorMap = [
  'bg-learning-green/60',
  'bg-learning-peach/60',
  'bg-learning-blue/60',
  'bg-learning-mauve/60',
  'bg-learning-lavender/60',
  'bg-learning-buttercup/60',
]

export default function HomePage() {
  const { role, user } = useRole()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return { text: 'Good morning', emoji: '🌅' }
    if (hour < 17) return { text: 'Good afternoon', emoji: '☀️' }
    return { text: 'Good evening', emoji: '🌙' }
  }

  const greetingData = getGreeting()

  if (role === 'student') {
    return <StudentHomepage greeting={greetingData.text} greetingEmoji={greetingData.emoji} userName={user.name.split(' ')[0]} />
  }

  return role === 'teacher' ? (
    <TeacherHomepage greeting={greetingData.text} greetingEmoji={greetingData.emoji} userName={user.name.split(' ')[0]} />
  ) : (
    <AdminHomepage greeting={greetingData.text} greetingEmoji={greetingData.emoji} userName={user.name.split(' ')[0]} />
  )
}

/* ══════════════════════════════════════════════
   TEACHER HOMEPAGE — Clean digest
   ══════════════════════════════════════════════ */

function TeacherHomepage({ greeting, greetingEmoji, userName }: { greeting: string; greetingEmoji: string; userName: string }) {
  const activeActivities = beaconActivities.filter((a) => a.status === 'active')
  const studentsNeedingAttention = mockStudents.filter((s) => s.trend === 'down')

  /* Activities assigned to groups with completion counters */
  const assignedToGroups = activeActivities.filter((a) => a.classIds.length > 0).slice(0, 4)

  return (
    <div>
      <div className="pt-20 pb-6 px-4 md:pt-28 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
        {/* ═══ Greeting + ChatBox ═══ */}
        <div className="mb-24">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-5 tracking-tight">
              {greeting}, {userName} {greetingEmoji}
            </h1>
            <ChatBox placeholder="Ask Sparky to create a lesson plan, rubric, or worksheet..." className="shadow-[0_1px_12px_rgba(240,80,35,0.14),0_1px_8px_rgba(99,102,241,0.10)] focus-within:shadow-[0_3px_28px_rgba(240,80,35,0.28),0_3px_18px_rgba(99,102,241,0.18)]" />
          </div>
        </div>
      {/* ═══ Main 2-column digest ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-8">
        {/* ── Left: Primary content ── */}
        <div className="space-y-8">
          {/* Recent work */}
          <div>
            <SectionHeader label="Pick up where you left off" seeAllHref="/activities" />
            <Card className="p-0 gap-0 divide-y divide-border overflow-hidden bg-card">
              {recentItems.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer no-underline group"
                  >
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-lg', recentColorMap[item.color] || 'bg-secondary')}>
                      {item.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground group-hover:underline">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.type} · {item.time}
                      </div>
                    </div>
                    <IconArrowRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" stroke={1.75} />
                  </Link>
                ))}
            </Card>
          </div>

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

          {/* What needs your attention */}
          {teacherInsights.filter((i) => i.type === 'needs-attention').length > 0 && (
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

          {/* Assigned to groups with completion */}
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
                    <Card className="p-4 gap-2 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-foreground">{activity.title}</h3>
                        {activity.dueDate && (
                          <span className="text-[11px] text-muted-foreground">Due {activity.dueDate}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          {classes.map((c) => c?.emoji).join(' ')} {classes.map((c) => c?.name).join(', ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-ui-green"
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
            <SectionHeader label="Professional Development" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {professionalDev.map((item, i) => (
                  <Card key={i} className="p-4 gap-2 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-lg', devColorMap[item.color] || 'bg-secondary')}>
                      {item.emoji}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </Card>
                ))}
            </div>
          </div>

          {/* New in the library — carousel */}
          <div>
            <SectionHeader label="New in the library" seeAllHref="/library" />
            <LibraryCarousel />
          </div>

        </div>

        {/* ── Right sidebar ── */}
        <div className="space-y-6">
          {/* Coming up */}
          <div>
            <SectionHeader label="Coming up" />
            <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
              {upcomingEvents.map((ev, i) => {
                const endsWithDue = ev.title.endsWith(' Due')
                const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                return (
                <Link key={i} href="/activities" className="no-underline">
                <div className="flex items-center gap-3 px-4 py-3 cursor-pointer group">
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] text-foreground truncate">
                      {ev.emoji && <span className="mr-1">{ev.emoji}</span>}
                      <span className="font-semibold group-hover:underline">{activityName}</span>
                      {endsWithDue && <span className="font-normal text-muted-foreground"> Due</span>}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {ev.className}
                    </div>
                  </div>
                  <span className={cn(
                    'text-[11px] font-semibold flex-shrink-0',
                    ev.urgent ? 'text-destructive' : 'text-muted-foreground'
                  )}>
                    {ev.date}
                    {ev.urgent && <IconAlertCircle className="size-3 inline ml-0.5" stroke={1.75} />}
                  </span>
                </div>
                </Link>
                )
              })}
            </Card>
          </div>

          {/* Students needing attention */}
          {studentsNeedingAttention.length > 0 && (
            <div>
              <SectionHeader label="Students to check in on" seeAllHref="/analytics" />
              <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
                {studentsNeedingAttention.map((student, idx) => {
                  const gradeLabel = idx === 0 ? 'D-' : idx === 1 ? 'Incomplete' : `${student.overallScore}%`
                  return (
                  <Link key={student.id} href="/analytics" className="no-underline">
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer group">
                    {student.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3730A3] to-[#6366F1] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0 ring-1 ring-sidebar-border">
                        {student.initials}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-foreground group-hover:underline">{student.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {student.areasOfGrowth?.[0] || 'Performance declining'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-destructive">
                      <IconTrendingDown className="size-3" stroke={1.75} />
                      <span className="text-xs font-semibold">{gradeLabel}</span>
                    </div>
                  </div>
                  </Link>
                  )
                })}
              </Card>
            </div>
          )}

          {/* Quick stats — small metric cards */}
          <div>
            <SectionHeader label="At a glance" />
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Active activities', value: `${activeActivities.length}`, trend: 'up' as const, change: 3 },
                { label: 'Students to check on', value: `${studentsNeedingAttention.length}`, trend: studentsNeedingAttention.length > 0 ? 'down' as const : 'stable' as const, change: studentsNeedingAttention.length > 0 ? studentsNeedingAttention.length : 0 },
                { label: 'Avg. class score', value: '84%', trend: 'up' as const, change: 2 },
                { label: 'Sessions this week', value: '218', trend: 'up' as const, change: 34 },
              ].map((stat, i) => {
                const TrendIcon = stat.trend === 'up' ? IconTrendingUp : stat.trend === 'down' ? IconTrendingDown : IconMinus
                const trendColor = stat.trend === 'up' ? 'text-ui-green' : stat.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                return (
                  <Card key={i} className="p-3 gap-1 border-border/60">
                    <span className="text-[11px] text-muted-foreground font-medium">{stat.label}</span>
                    <div className="flex items-end gap-1.5">
                      <span className="text-lg font-semibold text-foreground">{stat.value}</span>
                      {stat.change !== 0 && (
                        <span className={cn('flex items-center gap-0.5 text-[11px] font-semibold mb-0.5', trendColor)}>
                          <TrendIcon className="size-2.5" stroke={1.75} />
                          {stat.trend !== 'down' && '+'}{stat.trend === 'down' ? '' : ''}{stat.change}
                        </span>
                      )}
                    </div>
                  </Card>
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

function AdminHomepage({ greeting, greetingEmoji, userName }: { greeting: string; greetingEmoji: string; userName: string }) {
  return (
    <div>
      <div className="pt-20 pb-6 px-4 md:pt-28 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
        {/* Greeting + ChatBox */}
        <div className="mb-24">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-5 tracking-tight">
              {greeting}, {userName} {greetingEmoji}
            </h1>
            <ChatBox placeholder="Ask Sparky about school performance, generate reports..." className="shadow-[0_1px_12px_rgba(240,80,35,0.14),0_1px_8px_rgba(99,102,241,0.10)] focus-within:shadow-[0_3px_28px_rgba(240,80,35,0.28),0_3px_18px_rgba(99,102,241,0.18)]" />
          </div>
        </div>
      {/* ═══ Key metrics row ═══ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {adminMetrics.slice(0, 4).map((metric, i) => {
          const TrendIcon = metric.trend === 'up' ? IconTrendingUp : metric.trend === 'down' ? IconTrendingDown : IconMinus
          const trendColor = metric.trend === 'up' ? 'text-ui-green' : metric.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
          return (
            <Link key={i} href="/analytics" className="no-underline">
            <Card className="p-4 gap-1 border-border/60 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)] h-full">
              <span className="text-xs text-muted-foreground font-medium">{metric.label}</span>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-semibold text-foreground">{metric.value}{metric.unit || ''}</span>
                {metric.change !== undefined && (
                  <span className={cn('flex items-center gap-0.5 text-xs font-semibold mb-1', trendColor)}>
                    <TrendIcon className="size-3" stroke={1.75} />
                    {metric.change >= 0 ? '+' : ''}{metric.change}
                  </span>
                )}
              </div>
            </Card>
            </Link>
          )
        })}
      </div>

      {/* ═══ 2-column layout ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-8">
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
            <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
              {adminRecentActivity.map((item, i) => {
                const initials = item.teacher.split(' ').map((n: string) => n[0]).join('').slice(0, 2)
                const teacherSlug = item.teacher.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '')
                const avatarColors = [
                  'from-[#3730A3] to-[#6366F1]',
                  'from-[#047857] to-[#10B981]',
                  'from-[#BE123C] to-[#E11D48]',
                  'from-[#D4431A] to-[#F05023]',
                  'from-[#6B665C] to-[#908A7D]',
                ]
                return (
                  <div key={i} className="flex items-start gap-3 px-4 py-3">
                    <Link href={`/staff/${teacherSlug}`} className="flex-shrink-0 mt-0.5">
                      <div className={cn('w-8 h-8 rounded-full bg-gradient-to-br text-white flex items-center justify-center text-[11px] font-semibold ring-1 ring-border/30', avatarColors[i % avatarColors.length])}>
                        {initials}
                      </div>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] text-foreground leading-[1.4]">
                        <Link href={`/staff/${teacherSlug}`} className="font-semibold text-foreground no-underline hover:underline">
                          {item.teacher}
                        </Link>{' '}
                        {item.action}{' '}
                        <Link href="/activities" className="font-medium text-foreground no-underline hover:underline">
                          {item.item}
                        </Link>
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
            <SectionHeader label="Professional Development" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {adminProfessionalDev.map((item, i) => (
                  <Card key={i} className="p-4 gap-2 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-lg', devColorMap[item.color] || 'bg-secondary')}>
                      {item.emoji}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </Card>
                ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Coming up */}
          <div>
            <SectionHeader label="Coming up" />
            <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
              {upcomingEvents.slice(0, 3).map((ev, i) => {
                const endsWithDue = ev.title.endsWith(' Due')
                const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                return (
                <Link key={i} href="/activities" className="no-underline">
                <div className="flex items-center gap-3 px-4 py-3 cursor-pointer group">
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] text-foreground truncate">
                      {ev.emoji && <span className="mr-1">{ev.emoji}</span>}
                      <span className="font-semibold group-hover:underline">{activityName}</span>
                      {endsWithDue && <span className="font-normal text-muted-foreground"> Due</span>}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{ev.className}</div>
                  </div>
                  <span className="text-[11px] font-semibold text-muted-foreground flex-shrink-0">{ev.date}</span>
                </div>
                </Link>
                )
              })}
            </Card>
          </div>

          {/* Department overview */}
          <Link href="/analytics" className="no-underline">
          <Card className="p-4 gap-3 border-border/60 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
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
                const TrendIcon = dept.trend === 'up' ? IconTrendingUp : dept.trend === 'down' ? IconTrendingDown : IconMinus
                const trendColor = dept.trend === 'up' ? 'text-ui-green' : dept.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                return (
                  <div key={dept.dept} className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground w-20">{dept.dept}</span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={cn('h-full rounded-full', dept.avg >= 80 ? 'bg-ui-green' : dept.avg >= 70 ? 'bg-ui-gold' : 'bg-destructive')}
                        style={{ width: `${dept.avg}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground w-10 text-right">{dept.avg}%</span>
                    <TrendIcon className={cn('size-3', trendColor)} stroke={1.75} />
                  </div>
                )
              })}
            </div>
          </Card>
          </Link>

        </div>
      </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   STUDENT HOMEPAGE — Task-focused, minimal
   ══════════════════════════════════════════════ */

function StudentHomepage({ greeting, greetingEmoji, userName }: { greeting: string; greetingEmoji: string; userName: string }) {
  /* Split assignments into active/completed */
  const activeAssignments = studentAssignments.filter((a) => a.status !== 'completed')
  const completedAssignments = studentAssignments.filter((a) => a.status === 'completed')

  return (
    <div>
      <div className="pt-20 pb-6 px-4 md:pt-28 md:pb-8 md:px-6 max-w-[1100px] mx-auto">
        {/* ═══ Greeting + ChatBox ═══ */}
        <div className="mb-24">
          <div className="max-w-[700px] mx-auto">
            <h1 className="font-display text-2xl md:text-[28px] font-semibold text-foreground mb-5 tracking-tight">
              {greeting}, {userName} {greetingEmoji}
            </h1>
            <ChatBox placeholder="Ask Sparky for help with homework, explain a concept, or quiz you..." className="shadow-[0_1px_12px_rgba(240,80,35,0.14),0_1px_8px_rgba(99,102,241,0.10)] focus-within:shadow-[0_3px_28px_rgba(240,80,35,0.28),0_3px_18px_rgba(99,102,241,0.18)]" />
          </div>
        </div>
      {/* ═══ Main 2-column digest ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-8">
        {/* ── Left: Primary content ── */}
        <div className="space-y-8">
          {/* Due soon / assigned */}
          <div>
            <SectionHeader label="Assigned to you" seeAllHref="/activities" />
            {activeAssignments.length === 0 ? (
              <Card className="p-8 gap-2 text-center border-border/80 hover:border-muted-foreground transition-all bg-card">
                <IconCheck className="size-10 text-ui-green mx-auto mb-2" stroke={1.75} />
                <h3 className="text-sm font-semibold text-foreground">You&apos;re all caught up!</h3>
                <p className="text-xs text-muted-foreground">No assignments due right now. Check back later or explore Sparky for some extra practice.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-3">
                {activeAssignments.map((assignment) => {
                  const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                  const isUrgent = daysUntilDue <= 2
                  return (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                    <Card className="p-4 gap-2 cursor-pointer border-border/80 transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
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

          {/* Recently completed — with checkmark + "Completed" label, no percentages */}
          {completedAssignments.length > 0 && (
            <div>
              <SectionHeader label="Recently completed" seeAllHref="/activities" />
              <div className="flex flex-col gap-2">
                {completedAssignments.map((assignment) => (
                  <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                  <Card className="p-3 gap-0 cursor-pointer border-border/80 transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-ui-green/15 flex items-center justify-center flex-shrink-0">
                          <IconCheck className="size-3 text-ui-green" stroke={2} />
                        </div>
                        <span className="text-sm">{assignment.classEmoji}</span>
                        <span className="text-sm font-medium text-foreground">{assignment.title}</span>
                        <span className="text-xs text-muted-foreground">· {assignment.className}</span>
                      </div>
                      <span className="text-[11px] font-medium text-ui-green">Completed</span>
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
          {/* Sparky Recommends — with brief explanation */}
          <div>
            <SectionHeader label="Sparky recommends" />
            <p className="text-xs text-muted-foreground -mt-1 mb-3">
              Based on your recent work and areas of growth, Sparky picked these to help you level up.
            </p>
            <div className="flex flex-col gap-3">
              {sparkyRecommendations.map((rec) => (
                <Link key={rec.id} href="/chats/new" className="no-underline">
                <Card className="p-4 gap-2 border-border/80 cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-sparky-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconBolt className="size-4 text-sparky" stroke={1.75} />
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

          {/* Master AI with Sparky — with progress + filled star */}
          <div>
            <SectionHeader label="Master AI with Sparky" />
            <div className="grid grid-cols-1 gap-3">
              {funWithSparky.map((item, i) => (
                  <Link key={i} href="/chats/new" className="no-underline">
                  <Card className="p-4 gap-2 cursor-pointer border-border/80 transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)] h-full">
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-lg', devColorMap[item.color] || 'bg-secondary')}>
                      {item.emoji}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </Card>
                  </Link>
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
    <div className="flex items-baseline gap-2.5 mb-3">
      <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
        {label}
      </span>
      {seeAllHref && (
        <Link href={seeAllHref} className="text-xs text-ui-blue font-medium no-underline hover:underline">
          See all
        </Link>
      )}
    </div>
  )
}

function StatRow({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className={cn('text-sm font-semibold', warn ? 'text-destructive' : 'text-foreground')}>
        {value}
      </span>
    </div>
  )
}

function LibraryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    return () => el.removeEventListener('scroll', updateScrollState)
  }, [updateScrollState])

  /* Scroll by exactly 3 cards (full container width) — snaps to page boundaries */
  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    /* Each card = (containerWidth - 2 gaps of 12px) / 3, gap = 12px
       Full page = 3 cards + 2 gaps = containerWidth */
    const pageWidth = el.clientWidth
    const currentScroll = el.scrollLeft
    /* Snap to nearest page boundary */
    const currentPage = Math.round(currentScroll / pageWidth)
    const targetPage = dir === 'left' ? currentPage - 1 : currentPage + 1
    el.scrollTo({ left: targetPage * pageWidth, behavior: 'smooth' })
  }

  return (
    <div className="relative group/carousel overflow-hidden">
      {/* Scroll arrows */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border shadow-md flex items-center justify-center cursor-pointer opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          aria-label="Scroll left"
        >
          <IconChevronLeft className="size-4 text-foreground" stroke={1.75} />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-1 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card border border-border shadow-md flex items-center justify-center cursor-pointer opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          aria-label="Scroll right"
        >
          <IconChevronRight className="size-4 text-foreground" stroke={1.75} />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {libraryActivities.map((activity, i) => (
          <Link key={i} href="/library" className={cn('no-underline', i % 3 === 0 && 'snap-start')} style={{ flex: '0 0 calc((100% - 1.5rem) / 3)' }}>
            <Card className="p-4 gap-2 h-[140px] cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)]">
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-lg', libraryColorMap[i % libraryColorMap.length])}>
                {activity.emoji}
              </div>
              <h4 className="text-[13px] font-semibold text-foreground leading-tight line-clamp-2">{activity.title}</h4>
              <span className="text-[11px] text-muted-foreground">{activity.subject} · {activity.type}</span>
            </Card>
          </Link>
        ))}

        {/* See more card — snaps as start of its group */}
        <Link href="/library" className={cn('no-underline', libraryActivities.length % 3 === 0 && 'snap-start')} style={{ flex: '0 0 calc((100% - 1.5rem) / 3)' }}>
          <Card className="p-4 gap-2 h-[140px] cursor-pointer transition-all hover:shadow-lg dark:hover:border-[rgba(255,255,255,0.18)] flex items-center justify-center">
            <div className="text-center">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mx-auto mb-2">
                <IconArrowRight className="size-5 text-muted-foreground" stroke={1.75} />
              </div>
              <span className="text-[13px] font-semibold text-ui-blue">See more in the public library</span>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

