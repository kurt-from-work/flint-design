'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { toast } from 'sonner'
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
  IconPencil,
  IconFlask,
  IconWriting,
  IconTarget,
  IconClipboard,
  IconBulb,
  IconFileImport,
  IconMail,
  IconCalendarEvent,
  IconSettings,
  IconPresentation,
  IconAtom,
  IconDna,
  IconCalendar,
  IconMessage,
  IconLink,
  IconUpload,
  IconVideo,
  IconNotebook,
  IconRocket,
  IconWaveSine,
  IconBinaryTree,
  IconCards,
  IconQuestionMark,
  IconChartInfographic,
  IconTable,
  IconFileAnalytics,
  IconAlertTriangle,
  IconCircleDashedCheck,
  IconFileReport,
  IconRefresh,
  IconChevronDown,
  IconChevronUp,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { InsightCard } from '@/client/components/cards/insight-card'
import { GradientIcon } from '@/client/components/ui/gradient-icon'
import { ChatBox } from '@/client/components/chat/chat-box'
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
  adminTeacherMetrics,
  adminStudentMetrics,
  adminWorkspaceHealth,
  suggestedActivityIdeas,
  adminSetupChecklist,
} from '@/common/mock-data'

/* ── Mock upcoming calendar events ── */
const upcomingEvents = [
  { title: 'Cell Division Lab Report Due', date: 'Tomorrow', emoji: '🧬', className: 'Honors Biology', urgent: true },
  { title: 'Periodic Table Trends Quiz Due', date: 'Feb 25', emoji: '⚗️', className: 'Honors Chemistry', urgent: true },
  { title: 'Stoichiometry Problem Set Due', date: 'Feb 26', emoji: '🧪', className: 'Honors Chemistry', urgent: false },
  { title: 'Midterm Exam — Chemistry', date: 'Mar 5', emoji: '📝', className: 'Honors Chemistry', urgent: false },
  { title: 'Spring Science Fair', date: 'Mar 15', emoji: '🔬', className: 'All classes', urgent: false },
]

/* ── Quick start suggestion cards per persona ── */
interface Suggestion {
  label: string
  icon: TablerIcon
  iconColor: string
}

const quickStartIconColors = [
  'text-primary',         // orange-red
  'text-status-blue',     // indigo
  'text-status-green',    // teal
  'text-status-yellow',   // amber
] as const

const homeSuggestions: Record<string, Suggestion[]> = {
  teacher: [
    { label: "Grade the Cell Division lab reports for Honors Bio", icon: IconPencil, iconColor: quickStartIconColors[0] },
    { label: "Create a stoichiometry practice quiz for tomorrow", icon: IconFlask, iconColor: quickStartIconColors[1] },
    { label: "Write report card comments for AP Chemistry", icon: IconWriting, iconColor: quickStartIconColors[2] },
    { label: "Differentiate my worksheet for ESL students", icon: IconTarget, iconColor: quickStartIconColors[3] },
  ],
  teacherNew: [
    { label: "Help me build my first activity for class", icon: IconRocket, iconColor: quickStartIconColors[0] },
    { label: "Add my classes and import student rosters", icon: IconUsers, iconColor: quickStartIconColors[1] },
    { label: "Upload my syllabus so Sparky knows my curriculum", icon: IconNotebook, iconColor: quickStartIconColors[2] },
    { label: "Show me what Sparky can create for teachers", icon: IconSparkles, iconColor: quickStartIconColors[3] },
  ],
  admin: [
    { label: "Which teachers haven\u2019t created activities this week?", icon: IconChartBar, iconColor: quickStartIconColors[0] },
    { label: "Summarize student engagement trends for February", icon: IconTrendingUp, iconColor: quickStartIconColors[1] },
    { label: "Draft a parent newsletter about our AI program", icon: IconMail, iconColor: quickStartIconColors[2] },
    { label: "Show me classes with declining test scores", icon: IconCalendarEvent, iconColor: quickStartIconColors[3] },
  ],
  adminNew: [
    { label: "Connect our LMS so Flint can sync rosters automatically", icon: IconLink, iconColor: quickStartIconColors[0] },
    { label: "Upload our curriculum and pedagogy documents", icon: IconUpload, iconColor: quickStartIconColors[1] },
    { label: "Invite teachers to the Chilton workspace", icon: IconUsers, iconColor: quickStartIconColors[2] },
    { label: "Walk me through configuring the workspace", icon: IconSettings, iconColor: quickStartIconColors[3] },
  ],
  student: [
    { label: "Quiz me on periodic table trends for Friday", icon: IconAtom, iconColor: quickStartIconColors[0] },
    { label: "Help me outline my AP English essay", icon: IconWriting, iconColor: quickStartIconColors[1] },
    { label: "Explain cell division for tomorrow\u2019s lab report", icon: IconDna, iconColor: quickStartIconColors[2] },
    { label: "Create a study plan for my chemistry midterm", icon: IconCalendar, iconColor: quickStartIconColors[3] },
  ],
  studentNew: [
    { label: "Create a video overview of how Flint works", icon: IconVideo, iconColor: quickStartIconColors[0] },
    { label: "Help me with my homework \u2014 I'll upload it", icon: IconUpload, iconColor: quickStartIconColors[1] },
    { label: "Build a study guide and quiz me on it", icon: IconClipboard, iconColor: quickStartIconColors[2] },
    { label: "What cool things can you do, Sparky?", icon: IconSparkles, iconColor: quickStartIconColors[3] },
  ],
  parent: [
    { label: "How did Paris do on her biology lab this week?", icon: IconDna, iconColor: quickStartIconColors[0] },
    { label: "What\u2019s Eli struggling with in 7th grade math?", icon: IconChartBar, iconColor: quickStartIconColors[1] },
    { label: "Summarize both kids\u2019 grades for February", icon: IconClipboard, iconColor: quickStartIconColors[2] },
    { label: "Are there any deadlines I should know about?", icon: IconCalendar, iconColor: quickStartIconColors[3] },
  ],
  parentNew: [
    { label: "How is Paris doing in her classes overall?", icon: IconSchool, iconColor: quickStartIconColors[0] },
    { label: "What assignments does Eli have coming up?", icon: IconCalendar, iconColor: quickStartIconColors[1] },
    { label: "Show me Paris\u2019s recent teacher feedback", icon: IconMessage, iconColor: quickStartIconColors[2] },
    { label: "What can Sparky tell me as a parent?", icon: IconSparkles, iconColor: quickStartIconColors[3] },
  ],
}

function VideoWalkthroughCard() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: 'Create a custom video walkthrough of Flint for me', isVideoRequest: true } }))}
      className={cn(
        'flex items-center gap-4 rounded-xl px-5 py-4 w-full mb-4',
        'border border-transparent hover:border-brand-dark-hover',
        'transition-all cursor-pointer bg-brand-deep-brown text-left'
      )}
    >
      <IconVideo className="size-8 text-primary flex-shrink-0" stroke={1.5} />
      <span className="text-sm font-medium text-brand-cream">Ask Sparky to create a custom video walkthrough of Flint for me</span>
    </button>
  )
}

function HomeChatBox() {
  return (
    <div className="mb-6 max-w-2xl mx-auto">
      <ChatBox
        placeholder="What would you like to do today?"
        onSend={(msg) => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: msg } }))}
      />
    </div>
  )
}

/* ── AlertBanner — persistent inline alert for urgent/actionable items ── */

type AlertVariant = 'urgent' | 'info' | 'celebration'

const alertVariantConfig: Record<AlertVariant, { icon: TablerIcon; bgClass: string; gradientFrom: string; gradientTo: string }> = {
  urgent: { icon: IconAlertTriangle, bgClass: 'bg-status-red/8 border-status-red/20', gradientFrom: '#BE123C', gradientTo: '#E94060' },
  info: { icon: IconBulb, bgClass: 'bg-status-blue/8 border-status-blue/20', gradientFrom: '#5658F1', gradientTo: '#818CF8' },
  celebration: { icon: IconSparkles, bgClass: 'bg-status-green/8 border-status-green/20', gradientFrom: '#0D9488', gradientTo: '#5EEAD4' },
}

function AlertBanner({ variant, message, actionLabel, actionHref }: {
  variant: AlertVariant
  message: string
  actionLabel?: string
  actionHref?: string
}) {
  const config = alertVariantConfig[variant]
  const BIcon = config.icon
  return (
    <div className={cn('flex items-center gap-3 rounded-xl border px-4 py-3 mb-6 animate-alert-banner-enter max-w-2xl mx-auto', config.bgClass)}>
      <GradientIcon icon={BIcon} from={config.gradientFrom} to={config.gradientTo} size={20} />
      <span className="text-sm text-foreground flex-1">{message}</span>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="text-xs font-semibold text-primary no-underline hover:underline flex items-center gap-1 flex-shrink-0">
          {actionLabel} <IconArrowRight className="size-3" stroke={2} />
        </Link>
      )}
    </div>
  )
}

/* ── ChatVsActivityCard — explains chats vs activities for new users ── */

function ChatVsActivityCard() {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <button
        onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: 'Help me get started' } }))}
        className={cn(
          'flex flex-col items-start gap-3 rounded-xl p-5',
          'border border-transparent hover:border-brand-dark-hover',
          'transition-all cursor-pointer bg-brand-deep-brown text-left'
        )}
      >
        <IconMessageCircle className="size-7 text-primary" stroke={1.5} />
        <div>
          <h3 className="text-sm font-semibold text-brand-cream mb-1">Chats</h3>
          <p className="text-xs text-brand-cream/70 leading-relaxed">Quick conversations with Sparky. Ask anything, get instant help.</p>
        </div>
      </button>
      <Link href="/activities/new" className="no-underline">
        <div className={cn(
          'flex flex-col items-start gap-3 rounded-xl p-5 h-full',
          'border border-transparent hover:border-brand-dark-hover',
          'transition-all cursor-pointer bg-brand-deep-brown text-left'
        )}>
          <IconClipboard className="size-7 text-status-blue" stroke={1.5} />
          <div>
            <h3 className="text-sm font-semibold text-brand-cream mb-1">Activities</h3>
            <p className="text-xs text-brand-cream/70 leading-relaxed">Structured learning experiences. Build lessons, quizzes, and assignments for students.</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

/* ── useHomepageToast — fires a toast once on mount ── */

function useHomepageToast(message: string, options?: { type?: 'success' | 'info' | 'default' }) {
  const hasFired = useRef(false)
  useEffect(() => {
    if (hasFired.current) return
    hasFired.current = true
    const timer = setTimeout(() => {
      if (options?.type === 'success') toast.success(message)
      else if (options?.type === 'info') toast.info(message)
      else toast(message)
    }, 2000)
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

function SuggestionCards({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <div>
      <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Quick start</span>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
        {suggestions.map((s) => {
          const SIcon = s.icon
          return (
            <button
              key={s.label}
              onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: s.label } }))}
              className={cn(
                'flex flex-col items-start gap-3 rounded-xl p-4 pt-5 min-h-[120px]',
                'border border-transparent hover:border-brand-dark-hover',
                'transition-all cursor-pointer bg-brand-deep-brown text-left'
              )}
            >
              <SIcon className={cn('size-7', s.iconColor)} stroke={1.5} />
              <span className="text-sm text-brand-cream/80 leading-snug line-clamp-3">
                {s.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ── Capability cards — what Sparky can create ── */
interface CapabilityItem {
  label: string
  icon: TablerIcon
  teacherPrompt: string
  studentPrompt: string
}

const capabilityCards: CapabilityItem[] = [
  { label: 'Audio Overview', icon: IconWaveSine, teacherPrompt: 'Create an audio overview for my class about ', studentPrompt: 'Create an audio overview about ' },
  { label: 'Video Overview', icon: IconVideo, teacherPrompt: 'Create a video overview for my class about ', studentPrompt: 'Create a video overview about ' },
  { label: 'Mind Map', icon: IconBinaryTree, teacherPrompt: 'Create a mind map for my students about ', studentPrompt: 'Create a mind map about ' },
  { label: 'Reports', icon: IconFileAnalytics, teacherPrompt: 'Generate a report on ', studentPrompt: 'Help me write a report about ' },
  { label: 'Flashcards', icon: IconCards, teacherPrompt: 'Create flashcards for my students on ', studentPrompt: 'Create flashcards to help me study ' },
  { label: 'Quiz', icon: IconQuestionMark, teacherPrompt: 'Create a quiz for my class on ', studentPrompt: 'Quiz me on ' },
  { label: 'Infographic', icon: IconChartInfographic, teacherPrompt: 'Create an infographic for my class about ', studentPrompt: 'Create an infographic about ' },
  { label: 'Slide Deck', icon: IconPresentation, teacherPrompt: 'Create a slide deck for my class on ', studentPrompt: 'Create a slide deck about ' },
  { label: 'Data Table', icon: IconTable, teacherPrompt: 'Create a data table about ', studentPrompt: 'Create a data table about ' },
]

function CapabilityCards({ role }: { role: 'student' | 'teacher' }) {
  return (
    <div className="mt-6">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        Sparky can create
      </span>
      <div className="grid grid-cols-3 gap-2 mt-3">
        {capabilityCards.map((item) => {
          const CIcon = item.icon
          const prompt = role === 'student' ? item.studentPrompt : item.teacherPrompt
          return (
            <button
              key={item.label}
              onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: `${prompt}[topic]` } }))}
              className={cn(
                'flex items-center gap-2.5 rounded-xl px-3.5 py-3',
                'border border-transparent hover:border-brand-dark-hover',
                'transition-all cursor-pointer bg-brand-deep-brown text-left'
              )}
            >
              <CIcon className="size-5 text-brand-cream/60 flex-shrink-0" stroke={1.5} />
              <span className="text-xs text-brand-cream/80 leading-tight">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const SUGGESTED_BATCH_SIZE = 4
const SUGGESTED_MAX_REFRESHES = 5

function SuggestedActivities() {
  const [refreshCount, setRefreshCount] = useState(0)
  const batch = suggestedActivityIdeas.slice(refreshCount * SUGGESTED_BATCH_SIZE, refreshCount * SUGGESTED_BATCH_SIZE + SUGGESTED_BATCH_SIZE)
  const exhausted = refreshCount >= SUGGESTED_MAX_REFRESHES

  return (
    <div>
      <SectionHeader label="Suggested activities" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {batch.map((idea) => (
          <button
            key={idea.title}
            onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: idea.prompt } }))}
            className={cn(
              'flex flex-col items-start gap-2 rounded-xl p-4',
              'border border-transparent hover:border-brand-dark-hover',
              'transition-all cursor-pointer bg-brand-deep-brown text-left'
            )}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg leading-none">{idea.emoji}</span>
              <span className="text-sm font-semibold text-brand-cream">{idea.title}</span>
            </div>
            <span className="text-xs text-brand-cream/60 leading-relaxed">{idea.description}</span>
            <div className="flex items-center justify-between w-full mt-1">
              <span className="text-[11px] text-brand-cream/40">{idea.className}</span>
              <span className="text-xs font-medium text-primary flex items-center gap-1">
                Build this <IconArrowRight className="size-3" stroke={2} />
              </span>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-3 flex justify-center">
        {exhausted ? (
          <Link
            href="/activities/new"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary no-underline hover:underline"
          >
            <IconRocket className="size-4" stroke={1.75} />
            Let&apos;s build a new activity
          </Link>
        ) : (
          <button
            onClick={() => setRefreshCount((c) => c + 1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <IconRefresh className="size-4" stroke={1.75} />
            Show me more ideas
            <span className="text-xs text-muted-foreground/60">({SUGGESTED_MAX_REFRESHES - refreshCount} left)</span>
          </button>
        )}
      </div>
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
  const needsGrading = activeActivities.filter((a) => a.needsAttention > 0).slice(0, 4)
  const thisWeekEvents = upcomingEvents.slice(0, 3)
  useHomepageToast('Paris Geller just completed the Cell Division Lab Report', { type: 'success' })

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        {/* Full-width hero: greeting + chatbox + alert */}
        <div className="animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-6 leading-tight tracking-tight max-w-2xl mx-auto">
            {greeting}, {userName}
          </h1>
          <HomeChatBox />
          <AlertBanner
            variant="urgent"
            message="3 lab reports are overdue for Honors Biology"
            actionLabel="Grade now"
            actionHref="/gradebook"
          />
        </div>

        {/* 2-column layout: everything below hero */}
        <div className="grid grid-cols-1 min-[1400px]:grid-cols-[minmax(0,1fr)_280px] gap-8 mt-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
          {/* ── Left column (main) ── */}
          <div className="space-y-8">
            {/* Priority #1: Suggested activities */}
            <SuggestedActivities />

            {/* Quick start prompts */}
            <SuggestionCards suggestions={homeSuggestions.teacher} />

            {/* Action items for student needs */}
            {teacherInsights.filter((i) => i.type === 'needs-attention').length > 0 && (
              <div>
                <SectionHeader label="Action items" seeAllHref="/activities" />
                <div className="flex flex-col gap-3">
                  {teacherInsights.filter((i) => i.type === 'needs-attention').map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </div>
            )}

            {/* Student progress: activities assigned */}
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
                        <h3 className="text-sm font-semibold text-foreground">{activity.title}</h3>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                          {classes.map((c, ci) => (
                            <span key={c?.id || ci} className="flex items-center gap-1"><span>{c?.emoji}</span><span>{c?.name}</span></span>
                          ))}
                          {activity.dueDate && <><span>·</span><span>Due {activity.dueDate}</span></>}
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

            {/* Celebrations */}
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

            {/* Professional development */}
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

          {/* ── Right column (280px, no card containers) ── */}
          <div className="space-y-8">
            {/* Needs grading */}
            {needsGrading.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-section-header">Needs grading</span>
                  <span className="text-xs font-semibold text-status-red">{needsGrading.reduce((sum, a) => sum + a.needsAttention, 0)}</span>
                </div>
                <div>
                  {needsGrading.map((activity) => {
                    const cls = activity.classIds.map((id) => mockClasses.find((c) => c.id === id)).filter(Boolean)
                    const className = cls[0]?.name || 'Unknown'
                    const emoji = cls[0]?.emoji || '📄'
                    return (
                      <Link key={activity.id} href="/gradebook" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                        <span className="text-lg flex-shrink-0 leading-none">{emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground truncate">{activity.title}</div>
                          <div className="text-xs text-muted-foreground">{className} · {activity.needsAttention} ungraded</div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}

            {/* This week */}
            <div>
              <SectionHeader label="This week" />
              <div>
                {thisWeekEvents.map((ev, i) => {
                  const endsWithDue = ev.title.endsWith(' Due')
                  const activityName = endsWithDue ? ev.title.slice(0, -4) : ev.title
                  return (
                    <Link key={i} href="/calendar" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-lg flex-shrink-0 leading-none">{ev.emoji}</span>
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

            {/* Recent */}
            <div>
              <SectionHeader label="Recent" />
              <div>
                {recentItems.map((item, i) => (
                  <Link key={i} href={item.href} className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl cursor-pointer no-underline hover:bg-secondary/60 transition-colors">
                    <span className="text-lg flex-shrink-0 leading-none">{item.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{item.type} · {item.time}</div>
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
                    <Link key={i} href="/calendar" className="flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-lg flex-shrink-0 leading-none">{ev.emoji}</span>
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
  const onboardingCards: { icon: TablerIcon; iconColor: string; title: string; desc: string; href: string; cta: string }[] = [
    { icon: IconUsers, iconColor: 'text-primary', title: 'Create your first class', desc: 'Set up a class and invite students to get started.', href: '/classes', cta: 'Create class' },
    { icon: IconBook, iconColor: 'text-status-blue', title: 'Upload your curriculum', desc: 'Add curriculum standards so Sparky can align activities.', href: '/curriculum', cta: 'Upload curriculum' },
    { icon: IconFlask, iconColor: 'text-status-green', title: 'Try an activity from the library', desc: 'Browse ready-made activities created by other teachers.', href: '/libraries', cta: 'Explore library' },
    { icon: IconChartBar, iconColor: 'text-status-yellow', title: 'Set up your gradebook', desc: 'Configure grading categories and weights for your classes.', href: '/gradebook', cta: 'Set up grades' },
  ]

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-16 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            Welcome to Flint, {userName}! 🎉
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">You&apos;ve been invited to Chilton Preparatory. Let&apos;s get you set up.</p>
          <HomeChatBox />
          <ChatVsActivityCard />
          <VideoWalkthroughCard />
          <SuggestionCards suggestions={homeSuggestions.teacherNew} />
          <CapabilityCards role="teacher" />
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '100ms' }}>
          <SectionHeader label="Get started" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {onboardingCards.map((card) => {
              const CIcon = card.icon
              return (
                <Link key={card.href} href={card.href} className="no-underline">
                  <div className={cn(
                    'flex flex-col items-start gap-3 rounded-xl p-4 pt-5 min-h-[140px]',
                    'border border-transparent hover:border-brand-dark-hover',
                    'transition-all cursor-pointer bg-brand-deep-brown'
                  )}>
                    <CIcon className={cn('size-7', card.iconColor)} stroke={1.5} />
                    <h3 className="text-sm font-semibold text-brand-cream">{card.title}</h3>
                    <p className="text-xs text-brand-cream/60 leading-relaxed">{card.desc}</p>
                  </div>
                </Link>
              )
            })}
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
  useHomepageToast('Weekly usage report is ready to view', { type: 'info' })
  const [checklistExpanded, setChecklistExpanded] = useState(false)

  const doneCount = adminSetupChecklist.filter((s) => s.done).length
  const checklistProgress = Math.round((doneCount / adminSetupChecklist.length) * 100)
  const firstIncompleteStep = adminSetupChecklist.find((s) => !s.done)
  const CHECKLIST_COLLAPSED_COUNT = 4
  const visibleSteps = checklistExpanded ? adminSetupChecklist : adminSetupChecklist.slice(0, CHECKLIST_COLLAPSED_COUNT)
  const hiddenCount = adminSetupChecklist.length - CHECKLIST_COLLAPSED_COUNT

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-20 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            {greeting}, {userName}
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">{adminTeacherMetrics.activeTeachers} teachers active · {adminStudentMetrics.sessionsThisWeek.toLocaleString()} student sessions this week · {adminInsights.filter((i) => i.type === 'needs-attention').length} areas need attention</p>
          <HomeChatBox />
          <AlertBanner
            variant="info"
            message={`${adminTeacherMetrics.totalTeachers - adminTeacherMetrics.activeTeachers} teachers haven't created activities in 2 weeks`}
            actionLabel="View staff"
            actionHref="/staff"
          />
          <SuggestionCards suggestions={homeSuggestions.admin} />
        </div>

        <div className="grid grid-cols-1 min-[1400px]:grid-cols-[minmax(0,1fr)_280px] gap-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="space-y-8">
            {/* Setup checklist — top priority for admin */}
            <div>
              <SectionHeader label="Setup checklist" />
              <Card className="gap-0 overflow-hidden">
                {/* Progress bar */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Setup completion</span>
                  <span className="text-sm font-bold text-foreground">{checklistProgress}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                  <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${checklistProgress}%` }} />
                </div>

                {/* Checklist items */}
                <div className="space-y-1">
                  {visibleSteps.map((step, i) => (
                    <Link key={i} href={step.href} className="flex items-start gap-3 py-2.5 px-3 -mx-3 rounded-xl no-underline hover:bg-secondary/60 transition-colors">
                      <span className="text-lg flex-shrink-0 leading-none mt-0.5">{step.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={cn('text-sm font-medium', step.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{step.title}</span>
                          {step.done && (
                            <div className="w-5 h-5 rounded-full bg-status-green/15 flex items-center justify-center flex-shrink-0">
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
                    </Link>
                  ))}
                </div>

                {/* Expand/collapse toggle */}
                {hiddenCount > 0 && (
                  <button
                    onClick={() => setChecklistExpanded(!checklistExpanded)}
                    className="flex items-center justify-center gap-1.5 w-full py-2 mt-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors border-none bg-transparent cursor-pointer"
                  >
                    {checklistExpanded ? (
                      <>Show fewer <IconChevronUp className="size-3" stroke={2} /></>
                    ) : (
                      <>Show {hiddenCount} more items <IconChevronDown className="size-3" stroke={2} /></>
                    )}
                  </button>
                )}

                {/* CTA button */}
                {firstIncompleteStep && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <Link href={firstIncompleteStep.href} className="no-underline">
                      <Button className="w-full" size="sm">
                        {doneCount > 0 ? 'Continue setup' : 'Begin setup'} <IconArrowRight className="size-3.5 ml-1" stroke={2} />
                      </Button>
                    </Link>
                  </div>
                )}
              </Card>
            </div>

            {/* PM Priority #1: How teachers use Flint */}
            <div>
              <SectionHeader label="Teacher usage" seeAllHref="/staff" />
              <div className="grid grid-cols-3 gap-3 mb-4">
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Active teachers</span>
                  <span className="text-2xl font-bold text-foreground">{adminTeacherMetrics.activeTeachers}<span className="text-sm font-normal text-muted-foreground">/{adminTeacherMetrics.totalTeachers}</span></span>
                </Card>
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Activities this week</span>
                  <span className="text-2xl font-bold text-foreground">{adminTeacherMetrics.activitiesCreatedThisWeek}</span>
                </Card>
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Avg sessions / teacher</span>
                  <span className="text-2xl font-bold text-foreground">{adminTeacherMetrics.avgSessionsPerTeacher}</span>
                </Card>
              </div>
              <Card className="p-0 gap-0 divide-y divide-border overflow-hidden">
                {adminTeacherMetrics.topTeachers.map((teacher, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-2.5">
                    <Image src={teacher.avatar} alt={teacher.name} width={28} height={28} className="rounded-full flex-shrink-0" unoptimized />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-foreground">{teacher.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{teacher.activities} activities · {teacher.sessions} sessions</span>
                  </div>
                ))}
              </Card>
            </div>

            {/* PM Priority #2: How students use Flint */}
            <div>
              <SectionHeader label="Student engagement" seeAllHref="/analytics" />
              <div className="grid grid-cols-3 gap-3 mb-4">
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Active students</span>
                  <span className="text-2xl font-bold text-foreground">{adminStudentMetrics.activeStudents}<span className="text-sm font-normal text-muted-foreground">/{adminStudentMetrics.totalStudents}</span></span>
                </Card>
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Sessions this week</span>
                  <span className="text-2xl font-bold text-foreground">{adminStudentMetrics.sessionsThisWeek.toLocaleString()}</span>
                </Card>
                <Card className="gap-1">
                  <span className="text-xs text-muted-foreground">Completion rate</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xl font-bold text-foreground">{adminStudentMetrics.completionRate}%</span>
                    <div className="flex items-center gap-0.5 text-status-green">
                      <IconTrendingUp className="size-3.5" stroke={2} />
                      <span className="text-xs font-semibold">+{adminStudentMetrics.trendDelta}%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* PM Priority #4: Anything concerning */}
            <div>
              <SectionHeader label="Areas needing attention" seeAllHref="/analytics" />
              <div className="flex flex-col gap-3">
                {adminInsights.filter((i) => i.type !== 'celebration').map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            </div>

            {/* PM Priority #5: Create reports */}
            <div>
              <SectionHeader label="Generate reports" />
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: 'Generate a usage report for parents and stakeholders covering this month\'s engagement, student progress, and teacher activity at Chilton Preparatory' } }))}
                className={cn(
                  'flex items-center gap-4 rounded-xl px-5 py-4 w-full',
                  'border border-transparent hover:border-brand-dark-hover',
                  'transition-all cursor-pointer bg-brand-deep-brown text-left'
                )}
              >
                <IconFileReport className="size-7 text-primary flex-shrink-0" stroke={1.5} />
                <div>
                  <span className="text-sm font-medium text-brand-cream block">Ask Sparky to generate a report</span>
                  <span className="text-xs text-brand-cream/60">Usage summaries, engagement trends, and progress reports for parents and stakeholders</span>
                </div>
              </button>
            </div>

            {/* Pushed down: Celebrations */}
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

            {/* Pushed down: Staff activity detail */}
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

            {/* Pushed down: Professional development */}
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
  const newDoneCount = adminSetupChecklist.filter((s) => s.done).length
  const newProgress = Math.round((newDoneCount / adminSetupChecklist.length) * 100)
  const newFirstIncomplete = adminSetupChecklist.find((s) => !s.done)

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-16 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            Welcome to Flint, {userName}! 🎉
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">Your workspace is ready. Let&apos;s get Chilton Preparatory set up.</p>
          <HomeChatBox />
          <VideoWalkthroughCard />
          <SuggestionCards suggestions={homeSuggestions.adminNew} />
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '100ms' }}>
          <SectionHeader label="Setup checklist" />

          {/* Progress bar */}
          <Card className="gap-0 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">{newDoneCount} of {adminSetupChecklist.length} complete</span>
              <span className="text-sm font-bold text-foreground">{newProgress}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${newProgress}%` }} />
            </div>
          </Card>

          <div className="flex flex-col gap-3">
            {adminSetupChecklist.map((step, i) => (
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

          {/* Begin setup CTA */}
          {newFirstIncomplete && (
            <div className="mt-4">
              <Link href={newFirstIncomplete.href} className="no-underline">
                <Button className="w-full" size="sm">
                  {newDoneCount > 0 ? 'Continue setup' : 'Begin setup'} <IconArrowRight className="size-3.5 ml-1" stroke={2} />
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* What you'll unlock — preview of dashboard features */}
        <div className="mt-10 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <SectionHeader label="What you'll unlock" />
          <p className="text-xs text-muted-foreground -mt-1 mb-3">Complete your setup to access these insights.</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: IconUsers, label: 'Teacher usage', desc: 'See which teachers are most active and how they use Flint' },
              { icon: IconChartBar, label: 'Student engagement', desc: 'Track student sessions, completion rates, and trends' },
              { icon: IconFileReport, label: 'Reports', desc: 'Generate usage reports for parents and stakeholders' },
            ].map((item) => {
              const UIcon = item.icon
              return (
                <Card key={item.label} className="gap-2 opacity-60">
                  <UIcon className="size-6 text-muted-foreground" stroke={1.75} />
                  <h3 className="text-sm font-semibold text-foreground">{item.label}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </Card>
              )
            })}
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
  useHomepageToast('Reminder: Cell Division Lab Report due tomorrow')

  return (
    <div>
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-24 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            {greeting}, {userName}
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">{activeAssignments.length} assignment{activeAssignments.length !== 1 ? 's' : ''} due this week · Chemistry grade trending up ↑</p>
          <HomeChatBox />
          <AlertBanner
            variant="urgent"
            message="Cell Division Lab Report is due tomorrow"
            actionLabel="Start now"
            actionHref="/activities/ba-3/overview"
          />

          {/* PM Priority #1: What's expected of me — elevated to hero area */}
          {activeAssignments.length > 0 && (
            <div className="mb-6">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Assigned to you</span>
              <div className="flex flex-col gap-2 mt-3">
                {activeAssignments.map((assignment) => {
                  const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                  const isUrgent = daysUntilDue <= 2
                  return (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                      <Card variant="interactive" className="gap-2">
                        <div className="flex items-center justify-between">
                          <Badge variant={assignment.status === 'in-progress' ? 'default' : 'outline'} className="text-xs">{assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}</Badge>
                          <span className={cn('text-xs flex-shrink-0', isUrgent ? 'text-status-red font-semibold' : 'text-muted-foreground')}>Due in {daysUntilDue} days</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-base flex-shrink-0">{assignment.classEmoji}</span>
                          <h3 className="text-sm font-semibold text-foreground">{assignment.title}</h3>
                        </div>
                        <span className="text-xs text-muted-foreground">{assignment.className}</span>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          <SuggestionCards suggestions={homeSuggestions.student} />
          <CapabilityCards role="student" />
        </div>

        <div className="grid grid-cols-1 min-[1400px]:grid-cols-[minmax(0,1fr)_280px] gap-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="space-y-8">
            {completedAssignments.length > 0 && (
              <div>
                <SectionHeader label="Recently completed" seeAllHref="/gradebook" />
                <div className="flex flex-col gap-2">
                  {completedAssignments.map((assignment) => (
                    <Link key={assignment.id} href={`/activities/${assignment.activityId}/overview`} className="no-underline">
                      <Card variant="interactive" className="py-3 gap-0">
                        <div className="flex items-start gap-2">
                          <div className="w-5 h-5 rounded-full bg-status-green/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <IconCheck className="size-3 text-status-green" stroke={2} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm flex-shrink-0">{assignment.classEmoji}</span>
                              <span className="text-sm font-medium text-foreground truncate">{assignment.title}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-muted-foreground">{assignment.className}</span>
                              <span className="text-xs font-medium text-status-green">· Completed</span>
                            </div>
                          </div>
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
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-16 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            Welcome to Flint, {userName}! 🎉
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
            You&apos;re enrolled in {enrolledClasses.length} classes. No assignments yet — your teachers will add them soon.
          </p>
          <HomeChatBox />

          {/* PM Priority #1: What's expected — classes elevated to hero */}
          <div className="mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Your classes</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {enrolledClasses.map((cls) => (
                <Link key={cls.id} href={`/classes/${cls.id}`} className="no-underline">
                  <Card variant="interactive" className="gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cls.emoji}</span>
                      <h3 className="text-sm font-semibold text-foreground">{cls.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">{cls.teacher} · No assignments yet — check back soon!</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <ChatVsActivityCard />
          <VideoWalkthroughCard />
          <SuggestionCards suggestions={homeSuggestions.studentNew} />
          <CapabilityCards role="student" />
        </div>

        <div className="space-y-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div>
            <SectionHeader label="Try chatting with Sparky" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([
                { icon: IconDna, iconColor: 'text-primary', label: 'Explain photosynthesis to me' },
                { icon: IconAtom, iconColor: 'text-status-blue', label: 'Quiz me on the periodic table' },
                { icon: IconWriting, iconColor: 'text-status-green', label: 'Help me outline my essay' },
                { icon: IconCalendar, iconColor: 'text-status-yellow', label: 'Create a study plan' },
              ] as const).map((item) => {
                const SIcon = item.icon
                return (
                  <button
                    key={item.label}
                    onClick={() => window.dispatchEvent(new CustomEvent('open-sparky', { detail: { prompt: item.label } }))}
                    className={cn(
                      'flex flex-col items-start gap-3 rounded-xl p-4 pt-5 min-h-[120px]',
                      'border border-transparent hover:border-brand-dark-hover',
                      'transition-all cursor-pointer bg-brand-deep-brown text-left'
                    )}
                  >
                    <SIcon className={cn('size-7', item.iconColor)} stroke={1.5} />
                    <span className="text-sm text-brand-cream/80 leading-snug line-clamp-3">{item.label}</span>
                  </button>
                )
              })}
            </div>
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
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-12 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-6 leading-tight tracking-tight max-w-2xl mx-auto">
            {greeting}, {userName}
          </h1>
          <HomeChatBox />
          <SuggestionCards suggestions={homeSuggestions.parent} />
        </div>

        {/* Children summary cards */}
        <div className="grid grid-cols-1 min-[1400px]:grid-cols-2 gap-4 mb-10 animate-fade-up" style={{ animationDelay: '80ms' }}>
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

        <div className="grid grid-cols-1 min-[1400px]:grid-cols-[minmax(0,1fr)_280px] gap-8 animate-fade-up" style={{ animationDelay: '150ms' }}>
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
      <div className="pt-20 pb-6 px-6 md:pt-28 md:pb-8 md:px-10 lg:px-8 mx-auto">
        <div className="mb-16 animate-fade-up">
          <h1 className="font-display text-[28px] md:text-[32px] font-semibold text-foreground mb-2 leading-tight tracking-tight max-w-2xl mx-auto">
            Welcome to Flint, {userName}! 🎉
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
            You&apos;re connected to Paris and Eli&apos;s accounts at Chilton Preparatory.
          </p>
          <HomeChatBox />
          <VideoWalkthroughCard />
          <SuggestionCards suggestions={homeSuggestions.parentNew} />
        </div>

        <div className="space-y-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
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
