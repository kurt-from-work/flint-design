/**
 * v2 Activity Overview — Role-aware views
 *
 * Teacher: Metrics, AI analysis, needs-attention alert, sessions table,
 *          multi-group badges, per-group deadlines, mastery threshold
 * Admin:   Same as teacher (read-only, no Edit button) + admin notice
 * Student: Personal progress, mastery bar, sessions, feedback, submit
 * Parent:  Blocked page
 */

'use client'

import Link from 'next/link'
import {
  IconArrowLeft,
  IconSettings,
  IconUsers,
  IconAlertCircle,
  IconExternalLink,
  IconClock,
  IconMessageCircle,
  IconCheck,
  IconSend,
  IconInfoCircle,
  IconShieldCheck,
  IconBulb,
  IconPencil,
  IconX,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ContentArea } from '@/client/components/layout/content-area'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockActivities } from '@/common/mock-data'
import { cn } from '@/lib/utils'

/* ═══════════════════════════════════════════════
   Mock data — Teacher / Admin sessions
   ═══════════════════════════════════════════════ */

const mockSessions = [
  { id: 's-1', student: 'Lulu Gao', group: 'Honors Chemistry', startedAt: '2025-04-18T10:00:00Z', duration: '12m', messages: 8, status: 'completed' as const },
  { id: 's-2', student: 'James Park', group: 'AP Chemistry', startedAt: '2025-04-18T09:30:00Z', duration: '7m', messages: 5, status: 'active' as const },
  { id: 's-3', student: 'David Kim', group: 'Honors Chemistry', startedAt: '2025-04-17T14:15:00Z', duration: '15m', messages: 12, status: 'completed' as const },
  { id: 's-4', student: 'Rachel Chen', group: 'AP Chemistry Sr', startedAt: '2025-04-17T11:00:00Z', duration: '3m', messages: 2, status: 'needs_attention' as const },
  { id: 's-5', student: 'Maria Gonzalez', group: 'AP Chemistry', startedAt: '2025-04-16T16:30:00Z', duration: '9m', messages: 6, status: 'completed' as const },
]

/* ═══════════════════════════════════════════════
   Mock data — Multi-group assignments
   ═══════════════════════════════════════════════ */

const assignedGroups = [
  { id: 'g-1', emoji: '\u2697\uFE0F', name: 'Honors Chemistry', studentCount: 24, deadline: '2026-03-05' },
  { id: 'g-2', emoji: '\uD83E\uDDEA', name: 'AP Chemistry', studentCount: 22, deadline: '2026-03-07' },
  { id: 'g-3', emoji: '\uD83E\uDDEA', name: 'AP Chemistry Senior', studentCount: 18, deadline: '2026-03-10' },
]

const MASTERY_THRESHOLD = 75

/* ═══════════════════════════════════════════════
   Mock data — Student view
   ═══════════════════════════════════════════════ */

const studentMastery = 68
const studentStatus: 'in-progress' | 'submitted' | 'completed' = 'in-progress'

const studentSessions = [
  { id: 'ss-1', date: '2026-02-28T14:30:00Z', duration: '8m', score: 72 },
  { id: 'ss-2', date: '2026-02-26T10:15:00Z', duration: '11m', score: 65 },
  { id: 'ss-3', date: '2026-02-24T09:00:00Z', duration: '6m', score: 58 },
]

const teacherFeedback = [
  {
    id: 'fb-1',
    date: '2026-02-27',
    message: 'Great improvement on the molecular bonding questions. Focus on balancing equations next.',
  },
  {
    id: 'fb-2',
    date: '2026-02-25',
    message: 'Review the periodic table trends section -- you missed a few key relationships.',
  },
]

/* ═══════════════════════════════════════════════
   Main component — Route dispatcher by role
   ═══════════════════════════════════════════════ */

export default function ActivityDetailPage() {
  const { role, isStudent, isParent } = useRole()

  if (isParent) return <StudentBlockedPage />
  if (isStudent) return <StudentOverview />

  // Teacher and Admin share a layout
  return <InstructorOverview role={role} />
}

/* ═══════════════════════════════════════════════
   Instructor view (teacher + admin)
   ═══════════════════════════════════════════════ */

function InstructorOverview({ role }: { role: string }) {
  const activity = mockActivities[0]
  const isAdmin = role === 'admin'

  return (
    <div>
      {/* Header */}
      <div className="border-b border-border px-6 py-5 md:px-8">
        <div className="flex items-center gap-2 mb-3">
          <Link
            href="/activities"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconArrowLeft className="size-4" stroke={1.75} />
          </Link>
          <span className="text-xs text-muted-foreground">
            {isAdmin ? 'All Activities' : 'My Activities'}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-3xl flex-shrink-0">{activity.emoji}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-foreground tracking-tight truncate">
                  {activity.name}
                </h1>
                <Badge variant="outline" className="flex-shrink-0">
                  {assignedGroups.length} groups
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                {activity.description}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {!isAdmin && (
              <Button variant="secondary" size="sm" asChild>
                <Link href={`/activities/${activity.id}/settings`} className="gap-1.5">
                  <IconSettings className="size-3.5" stroke={1.75} />
                  <span className="hidden sm:inline">Edit</span>
                </Link>
              </Button>
            )}
            <Button size="sm" className="gap-1.5">
              <IconExternalLink className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </div>

      <ContentArea className="py-5 animate-fade-up">
        {/* Admin notice */}
        {isAdmin && (
          <div className="bg-secondary/60 border border-border rounded-xl p-4 mb-5 flex items-start gap-3">
            <IconShieldCheck className="size-5 text-muted-foreground flex-shrink-0 mt-0.5" stroke={1.75} />
            <p className="text-sm text-muted-foreground">
              You&apos;re viewing this activity as an administrator.
            </p>
          </div>
        )}

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Total Sessions</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">{activity.sessionCount}</p>
          </Card>
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Active Now</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">3</p>
          </Card>
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Avg. Duration</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">9m 12s</p>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-medium">Completion Rate</p>
              <span className="text-xs text-status-green font-medium">+5%</span>
            </div>
            <p className="text-3xl font-bold text-foreground tracking-tight">82%</p>
          </Card>
        </div>

        {/* Assigned groups */}
        <Card className="mb-5">
          <div className="flex items-center gap-2 mb-1">
            <IconUsers className="size-4 text-muted-foreground" stroke={1.75} />
            <h2 className="text-sm font-semibold text-foreground">Assigned Groups</h2>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {assignedGroups.map((group) => (
              <Badge key={group.id} variant="outline" className="gap-1.5 py-1">
                <span>{group.emoji}</span>
                {group.name}
                <span className="text-muted-foreground">({group.studentCount})</span>
              </Badge>
            ))}
          </div>
          <div className="space-y-3">
            {assignedGroups.map((group, i) => {
              const groupMetrics = [
                { completion: 78, avgScore: 82, sessions: 156 },
                { completion: 85, avgScore: 79, sessions: 132 },
                { completion: 72, avgScore: 88, sessions: 98 },
              ][i] || { completion: 80, avgScore: 84, sessions: 120 }
              return (
                <div key={group.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">
                      {group.emoji} {group.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Due {new Date(group.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="text-xs text-muted-foreground">Completion</p>
                      <p className="text-sm font-semibold text-foreground">{groupMetrics.completion}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Avg Score</p>
                      <p className="text-sm font-semibold text-foreground">{groupMetrics.avgScore}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Sessions</p>
                      <p className="text-sm font-semibold text-foreground">{groupMetrics.sessions}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Mastery threshold */}
        <Card className="mb-5">
          <div className="flex items-center gap-2">
            <IconCheck className="size-4 text-muted-foreground" stroke={1.75} />
            <h2 className="text-sm font-semibold text-foreground">Mastery Threshold</h2>
            <Badge variant="outline">{MASTERY_THRESHOLD}%</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Students must reach {MASTERY_THRESHOLD}% mastery before they can submit.
          </p>
        </Card>

        {/* Activity analysis */}
        <Card className="mb-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Activity Analysis</h2>
            <Badge variant="outline" className="text-xs">
              AI-generated
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Students are performing well on vocabulary recognition but struggling with sentence construction.
            Consider adding more guided practice for forming complete sentences.
            Engagement is highest during the first 5 minutes, then drops significantly — shorter sessions with varied question types may help retention.
          </p>
        </Card>

        {/* Needs attention alert */}
        <div className="bg-status-red/5 border border-status-red/20 rounded-xl p-4 mb-5 flex items-start gap-3">
          <IconAlertCircle className="size-5 text-status-red flex-shrink-0 mt-0.5" stroke={1.75} />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-foreground">Needs attention</p>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status-red" />
              </span>
              <span className="text-[0.625rem] text-status-red font-medium uppercase tracking-wider">LIVE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              1 student session may need your review — Rachel Chen appears to be off-topic.
            </p>
          </div>
        </div>

        {/* Additional alerts */}
        <div className="space-y-2 mb-5">
          <div className="bg-status-yellow/5 border border-status-yellow/20 rounded-xl p-4 flex items-start gap-3">
            <IconAlertCircle className="size-5 text-status-yellow flex-shrink-0 mt-0.5" stroke={1.75} />
            <div>
              <p className="text-sm font-semibold text-foreground">4 students below mastery threshold</p>
              <p className="text-sm text-muted-foreground">Marcus, Jordan, Noah, and Tyler are below {MASTERY_THRESHOLD}% mastery in this activity.</p>
            </div>
          </div>
          <div className="bg-status-yellow/5 border border-status-yellow/20 rounded-xl p-4 flex items-start gap-3">
            <IconAlertCircle className="size-5 text-status-yellow flex-shrink-0 mt-0.5" stroke={1.75} />
            <div>
              <p className="text-sm font-semibold text-foreground">Average score dropped 8% from last week</p>
              <p className="text-sm text-muted-foreground">Consider reviewing the hardest topics or adjusting the difficulty level.</p>
            </div>
          </div>
        </div>

        {/* Suggestion card */}
        <Card className="mb-5 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <IconBulb className="size-4 text-primary" stroke={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground mb-1">Suggestion from Sparky</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Students are struggling with sentence construction in this activity. Consider adding a scaffolding section with guided sentence frames before the open-ended prompts.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Button size="sm" variant="default" className="gap-1.5">
                  <IconPencil className="size-3.5" stroke={1.75} />
                  Edit Activity
                </Button>
                <Button size="sm" variant="outline" className="gap-1.5">
                  <IconX className="size-3.5" stroke={1.75} />
                  Dismiss
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Sessions table */}
        <Card className="p-0 gap-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">Recent Sessions</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead className="hidden sm:table-cell">Group</TableHead>
                  <TableHead className="hidden sm:table-cell">Started</TableHead>
                  <TableHead className="hidden sm:table-cell">Duration</TableHead>
                  <TableHead className="hidden md:table-cell">Messages</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium">
                      <div>
                        {session.student}
                        <p className="text-[0.625rem] text-muted-foreground sm:hidden">
                          {session.group} · {session.duration}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm hidden sm:table-cell">
                      {session.group}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm hidden sm:table-cell">
                      {new Date(session.startedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{session.duration}</TableCell>
                    <TableCell className="hidden md:table-cell">{session.messages}</TableCell>
                    <TableCell>
                      {session.status === 'completed' && (
                        <Badge variant="success">Completed</Badge>
                      )}
                      {session.status === 'active' && (
                        <Badge variant="warning">Active</Badge>
                      )}
                      {session.status === 'needs_attention' && (
                        <Badge variant="danger">Needs attention</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </ContentArea>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   Student view — Personal progress + feedback
   ═══════════════════════════════════════════════ */

function StudentOverview() {
  const activity = mockActivities[0]
  const meetsThreshold = studentMastery >= MASTERY_THRESHOLD

  return (
    <div>
      {/* Header */}
      <div className="border-b border-border px-6 py-5 md:px-8">
        <div className="flex items-center gap-2 mb-3">
          <Link
            href="/activities"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconArrowLeft className="size-4" stroke={1.75} />
          </Link>
          <span className="text-xs text-muted-foreground">My Work</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl flex-shrink-0">{activity.emoji}</span>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-foreground tracking-tight truncate">
              {activity.name}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
              {activity.description}
            </p>
          </div>
        </div>
      </div>

      <ContentArea className="py-5 animate-fade-up">
        {/* Your Progress */}
        <Card className="mb-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-foreground">Your Progress</h2>
            <Badge
              variant={
                studentStatus === 'completed'
                  ? 'success'
                  : studentStatus === 'submitted'
                    ? 'warning'
                    : 'default'
              }
            >
              {studentStatus === 'completed'
                ? 'Completed'
                : studentStatus === 'submitted'
                  ? 'Submitted'
                  : 'In Progress'}
            </Badge>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-muted-foreground">Mastery</span>
                <span className="text-sm font-medium text-foreground">
                  {studentMastery}%
                  <span className="text-muted-foreground font-normal"> of {MASTERY_THRESHOLD}% needed</span>
                </span>
              </div>
              <Progress value={(studentMastery / MASTERY_THRESHOLD) * 100} />
            </div>

            {!meetsThreshold && (
              <div className="flex items-start gap-2 bg-secondary/60 rounded-lg p-3">
                <IconInfoCircle className="size-4 text-muted-foreground flex-shrink-0 mt-0.5" stroke={1.75} />
                <p className="text-xs text-muted-foreground">
                  You need {MASTERY_THRESHOLD - studentMastery}% more mastery to unlock submission.
                  Keep practicing to improve your score.
                </p>
              </div>
            )}

            {meetsThreshold && studentStatus === 'in-progress' && (
              <div className="flex items-start gap-2 bg-status-green/5 border border-status-green/20 rounded-lg p-3">
                <IconCheck className="size-4 text-status-green flex-shrink-0 mt-0.5" stroke={1.75} />
                <p className="text-xs text-status-green font-medium">
                  You&apos;ve reached the mastery threshold. You can submit your work.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Your Sessions */}
        <Card className="mb-5 p-0 gap-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">Your Sessions</h2>
          </div>
          <div className="divide-y divide-border">
            {studentSessions.map((session) => (
              <div key={session.id} className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <IconMessageCircle className="size-4 text-muted-foreground" stroke={1.75} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(session.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <IconClock className="size-3" stroke={1.75} />
                      <span>{session.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    'text-sm font-semibold',
                    session.score >= MASTERY_THRESHOLD ? 'text-status-green' : 'text-foreground'
                  )}>
                    {session.score}%
                  </p>
                  <p className="text-xs text-muted-foreground">Score</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Teacher Feedback */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-foreground mb-1">Teacher Feedback</h2>
          {teacherFeedback.length > 0 ? (
            <div className="space-y-3">
              {teacherFeedback.map((fb) => (
                <div key={fb.id} className="bg-secondary/60 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">
                    {new Date(fb.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{fb.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No feedback yet.</p>
          )}
        </Card>

        {/* Submit button */}
        <Button
          className="w-full gap-2"
          size="lg"
          disabled={!meetsThreshold || studentStatus !== 'in-progress'}
        >
          <IconSend className="size-4" stroke={1.75} />
          {studentStatus === 'completed'
            ? 'Submitted'
            : studentStatus === 'submitted'
              ? 'Awaiting Review'
              : meetsThreshold
                ? 'Submit Activity'
                : `Reach ${MASTERY_THRESHOLD}% mastery to submit`}
        </Button>
      </ContentArea>
    </div>
  )
}
