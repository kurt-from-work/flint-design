'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'
import {
  Share2,
  Pencil,
  Users,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Play,
  Eye,
  PartyPopper,
  CalendarDays,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { mockActivities, mockStudents, mockGradebookEntries, studentAssignments } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'

export default function ActivityDetailPage() {
  const { isStudent } = useRole()

  if (isStudent) {
    return <StudentActivityView />
  }

  return <TeacherActivityDetailPage />
}

/* ══════════════════════════════════════════════
   Student Activity View
   ══════════════════════════════════════════════ */

function StudentActivityView() {
  const params = useParams()
  const activityId = params.id as string

  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]
  const assignment = studentAssignments.find((a) => a.activityId === activityId)
  const activityClasses = mockClasses.filter((c) => activity.classIds.includes(c.id))

  const [workDialogOpen, setWorkDialogOpen] = useState(false)
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false)
  const [step, setStep] = useState<'content' | 'respond' | 'review' | 'submitted'>('content')
  const [response, setResponse] = useState('')

  const status = assignment?.status || 'not-started'
  const score = assignment?.score ?? null

  const handleStartWork = () => {
    setStep('content')
    setResponse('')
    setWorkDialogOpen(true)
  }

  const handleSubmit = () => {
    setSubmitConfirmOpen(false)
    setStep('submitted')
    toast.success('Your work has been submitted!', {
      description: 'Your teacher will review and score your response.',
    })
  }

  const scoreColor = (s: number) =>
    s >= 80 ? 'text-ui-green' : s >= 60 ? 'text-ui-orange' : 'text-destructive'
  const scoreColorBg = (s: number) =>
    s >= 80 ? 'bg-ui-green/10' : s >= 60 ? 'bg-ui-orange/10' : 'bg-destructive/10'

  return (
    <>
      <PageHeader
        title={activity.title}
        breadcrumbs={[
          { label: 'My Work', href: '/activities' },
          { label: activity.title },
        ]}
      />
      <ContentArea>
        {/* Summary bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-border">
          {activity.subject && (
            <Badge variant="secondary">{activity.subject}</Badge>
          )}
          {activityClasses.map((cls) => (
            <span key={cls.id} className="text-sm text-muted-foreground flex items-center gap-1">
              {cls.emoji} {cls.name}
            </span>
          ))}
          {assignment?.dueDate && (
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <CalendarDays className="size-3.5" />
              Due {new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
          {score !== null && (
            <span className={cn('text-sm font-semibold', scoreColor(score))}>
              {score}%
            </span>
          )}
        </div>

        {/* Two tabs: Activity + My Submission */}
        <Tabs defaultValue="activity">
          <TabsList variant="line">
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="submission">My Submission</TabsTrigger>
          </TabsList>

          {/* Activity Tab */}
          <TabsContent value="activity" className="mt-6">
            <Card className="p-6 gap-4">
              <div className="border-2 border-dashed border-border rounded-lg flex items-center justify-center h-[200px]">
                <div className="text-center">
                  <BookOpen className="size-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Activity content preview</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Complete this activity by the due date. Ask Sparky if you need help!
              </p>
              <div className="mt-4">
                {status === 'not-started' && (
                  <button
                    onClick={handleStartWork}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
                  >
                    <Play className="size-4" />
                    Start Activity
                  </button>
                )}
                {status === 'in-progress' && (
                  <button
                    onClick={handleStartWork}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
                  >
                    <Pencil className="size-4" />
                    Continue Working
                  </button>
                )}
                {status === 'completed' && (
                  <button
                    onClick={() => toast.info('Viewing your submission...')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-card text-foreground border border-border cursor-pointer transition-colors hover:bg-secondary"
                  >
                    <Eye className="size-4" />
                    View Submission
                  </button>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* My Submission Tab */}
          <TabsContent value="submission" className="mt-6">
            {status === 'completed' && score !== null && (
              <div className="space-y-4">
                <Card className="p-6 flex flex-col items-center gap-3">
                  <div className={cn('text-5xl font-semibold', scoreColor(score))}>
                    {score}%
                  </div>
                  <Badge className={cn(scoreColorBg(score), scoreColor(score))}>
                    {score >= 80 ? 'Great work!' : score >= 60 ? 'Good effort' : 'Needs improvement'}
                  </Badge>
                  {assignment?.submittedAt && (
                    <p className="text-sm text-muted-foreground">
                      Submitted {new Date(assignment.submittedAt).toLocaleDateString()} at{' '}
                      {new Date(assignment.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                </Card>
                <Card className="p-5 gap-3">
                  <h3 className="text-sm font-semibold text-foreground">Your Response</h3>
                  <div className="border border-dashed border-border rounded-lg p-4 flex items-center justify-center min-h-[100px]">
                    <p className="text-sm text-muted-foreground">View my response</p>
                  </div>
                </Card>
              </div>
            )}
            {status === 'in-progress' && (
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">In Progress</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">50%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-primary rounded-full transition-all" />
                  </div>
                </div>
                <button
                  onClick={handleStartWork}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
                >
                  <Pencil className="size-4" />
                  Continue Working
                </button>
              </Card>
            )}
            {status === 'not-started' && (
              <Card className="p-8 flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-2">
                  <BookOpen className="size-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">You haven&apos;t started this activity yet.</p>
                <p className="text-sm text-muted-foreground">Click &quot;Start Activity&quot; on the Activity tab to begin.</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </ContentArea>

      {/* Work Dialog (multi-step flow) */}
      <Dialog open={workDialogOpen} onOpenChange={setWorkDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {step === 'content' && activity.title}
              {step === 'respond' && 'Your Response'}
              {step === 'review' && 'Review & Submit'}
              {step === 'submitted' && 'Submitted!'}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Complete this activity step by step
            </DialogDescription>
          </DialogHeader>

          {step === 'content' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg flex items-center justify-center h-[180px]">
                <p className="text-sm text-muted-foreground">Activity content preview</p>
              </div>
              <button
                onClick={() => setStep('respond')}
                className="w-full px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                Continue to respond
              </button>
            </div>
          )}

          {step === 'respond' && (
            <div className="space-y-4">
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Type your response here..."
                className="w-full min-h-[160px] px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground resize-y"
              />
              <button
                onClick={() => setStep('review')}
                disabled={!response.trim()}
                className={cn(
                  'w-full px-4 py-2.5 rounded-lg text-sm font-medium border-none transition-colors',
                  response.trim()
                    ? 'bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90'
                    : 'bg-muted text-muted-foreground pointer-events-none'
                )}
              >
                Review & Submit
              </button>
            </div>
          )}

          {step === 'review' && (
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <p className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-2">Your response</p>
                <p className="text-sm text-foreground whitespace-pre-wrap">{response}</p>
              </div>
              <button
                onClick={() => setSubmitConfirmOpen(true)}
                className="w-full px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                Submit
              </button>
            </div>
          )}

          {step === 'submitted' && (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="w-16 h-16 rounded-full bg-ui-green/10 flex items-center justify-center">
                <PartyPopper className="size-8 text-ui-green" />
              </div>
              <div className="text-4xl font-semibold text-ui-green">88%</div>
              <p className="text-lg font-semibold text-foreground">Great work!</p>
              <p className="text-sm text-muted-foreground text-center">
                Your response has been submitted and scored.
              </p>
              <Link
                href="/activities"
                onClick={() => setWorkDialogOpen(false)}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-secondary text-foreground no-underline cursor-pointer transition-colors hover:bg-secondary-hover"
              >
                Back to My Work
              </Link>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Submit Confirmation */}
      <AlertDialog open={submitConfirmOpen} onOpenChange={setSubmitConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit your work?</AlertDialogTitle>
            <AlertDialogDescription>
              Once submitted, you won&apos;t be able to make changes. Make sure you&apos;ve reviewed your response.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Go back</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit}>
              Submit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/* ══════════════════════════════════════════════
   Teacher Activity Detail Page (original)
   ══════════════════════════════════════════════ */

function TeacherActivityDetailPage() {
  const params = useParams()
  const activityId = params.id as string

  const [archiveConfirmOpen, setArchiveConfirmOpen] = useState(false)

  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]
  const activityClasses = mockClasses.filter((c) => activity.classIds.includes(c.id))
  const activityEntries = mockGradebookEntries.filter((e) => e.activityId === activity.id)
  const studentsInActivity = mockStudents.filter((s) =>
    s.classIds.some((cid) => activity.classIds.includes(cid))
  )

  const completedCount = activityEntries.filter((e) => e.status === 'completed').length
  const totalStudents = studentsInActivity.length

  const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
    draft: { label: 'Draft', variant: 'outline' },
    active: { label: 'Active', variant: 'default' },
    completed: { label: 'Completed', variant: 'secondary' },
    archived: { label: 'Archived', variant: 'outline' },
  }

  const statusCfg = statusConfig[activity.status]

  return (
    <>
      <PageHeader
        title={activity.title}
        breadcrumbs={[
          { label: 'Activities', href: '/activities' },
          { label: activity.title },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Link
              href={`/activities/${activityId}/share`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-card text-foreground border border-border no-underline cursor-pointer transition-all hover:bg-secondary"
            >
              <Share2 className="size-4" />
              Share
            </Link>
            <Link
              href={`/activities/${activityId}/edit`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-card text-foreground border border-border no-underline cursor-pointer transition-all hover:bg-secondary"
            >
              <Pencil className="size-4" />
              Edit
            </Link>
          </div>
        }
      />
      <ContentArea>
        {/* Activity summary bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-border">
          <Badge variant={statusCfg.variant}>{statusCfg.label}</Badge>
          {activity.subject && (
            <span className="text-sm text-muted-foreground">{activity.subject}</span>
          )}
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            <Users className="size-3.5" /> {totalStudents} students
          </span>
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            <CheckCircle2 className="size-3.5" /> {completedCount}/{totalStudents} completed
          </span>
          {activity.averageScore !== undefined && (
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <BarChart3 className="size-3.5" /> Avg: {activity.averageScore}%
            </span>
          )}
          {activity.needsAttention && activity.needsAttention > 0 && (
            <span className="text-sm text-destructive font-medium flex items-center gap-1">
              <AlertCircle className="size-3.5" /> {activity.needsAttention} need attention
            </span>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Activity Info */}
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Activity Details</h3>
                <div className="space-y-3">
                  <DetailRow label="Type" value={activity.type === 'activity' ? 'Activity' : 'Brainstorm'} />
                  <DetailRow label="Subject" value={activity.subject || 'Not set'} />
                  <DetailRow label="Sessions" value={String(activity.sessionCount)} />
                  <DetailRow label="Classes" value={activityClasses.map((c) => c.name).join(', ')} />
                  <DetailRow label="Created" value={new Date(activity.createdAt).toLocaleDateString()} />
                  <DetailRow label="Updated" value={new Date(activity.updatedAt).toLocaleDateString()} />
                </div>
              </Card>

              {/* Performance Summary */}
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Performance Summary</h3>
                <div className="space-y-3">
                  {activity.averageScore !== undefined && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[13px] text-muted-foreground">Average Score</span>
                        <span className="text-sm font-semibold text-foreground">{activity.averageScore}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full transition-all',
                            activity.averageScore >= 80 ? 'bg-ui-green' : activity.averageScore >= 60 ? 'bg-ui-orange' : 'bg-destructive'
                          )}
                          style={{ width: `${activity.averageScore}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <DetailRow label="Completion Rate" value={`${Math.round((completedCount / Math.max(totalStudents, 1)) * 100)}%`} />
                  <DetailRow label="Needs Attention" value={String(activity.needsAttention || 0)} />
                </div>
              </Card>
            </div>

            {/* Sparky Context Suggestion */}
            {activity.needsAttention && activity.needsAttention > 0 && (
              <div className="mt-6 p-4 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Sparky suggests</p>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    {activity.needsAttention} students are struggling with this activity. Consider creating a targeted
                    review session or breaking the content into smaller, scaffolded steps.
                  </p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="students" className="mt-6">
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary/50">
                    <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Student</th>
                    <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Score</th>
                    <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Status</th>
                    <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {studentsInActivity.map((student) => {
                    const entry = activityEntries.find((e) => e.studentId === student.id)
                    return (
                      <tr key={student.id} className="transition-colors hover:bg-secondary/30">
                        <td className="px-4 py-3">
                          <Link href={`/analytics/students/${student.id}`} className="flex items-center gap-2.5 no-underline">
                            {student.avatar ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                                {student.initials}
                              </div>
                            )}
                            <span className="text-sm font-medium text-foreground">{student.name}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          {entry?.score !== null && entry?.score !== undefined ? (
                            <span className={cn(
                              'text-sm font-semibold',
                              entry.score >= 80 ? 'text-ui-green' : entry.score >= 60 ? 'text-ui-orange' : 'text-destructive'
                            )}>
                              {entry.score}%
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={entry?.status || 'not-started'} />
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {entry?.submittedAt
                            ? new Date(entry.submittedAt).toLocaleDateString()
                            : '—'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <BarChart3 className="size-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Detailed activity analytics — score distribution, time-on-task, and session replays.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card className="p-5 gap-4">
              <h3 className="text-sm font-semibold text-foreground">Activity Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Activity Title</label>
                  <input
                    type="text"
                    defaultValue={activity.title}
                    className="w-full max-w-md px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                  <input
                    type="text"
                    defaultValue={activity.subject}
                    className="w-full max-w-md px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                  />
                </div>
                <div className="pt-3 border-t border-border">
                  <button
                    onClick={() => setArchiveConfirmOpen(true)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-destructive bg-destructive/10 border-none cursor-pointer transition-colors hover:bg-destructive/20"
                  >
                    Archive activity
                  </button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentArea>

      <AlertDialog open={archiveConfirmOpen} onOpenChange={setArchiveConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive &quot;{activity.title}&quot;?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the activity from all classes and hide it from students.
              You can restore it later from the Activity settings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setArchiveConfirmOpen(false)
                toast.success(`"${activity.title}" has been archived`, {
                  description: 'You can restore it from your archived activities.',
                })
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Archive activity
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/* ── Sub-components ── */

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; classes: string }> = {
    completed: { label: 'Completed', classes: 'bg-ui-green/10 text-ui-green' },
    'in-progress': { label: 'In Progress', classes: 'bg-ui-orange/10 text-ui-orange' },
    'not-started': { label: 'Not Started', classes: 'bg-secondary text-muted-foreground' },
  }
  const cfg = config[status] || config['not-started']
  return (
    <span className={cn('text-[11px] font-semibold px-2 py-0.5 rounded-full', cfg.classes)}>
      {cfg.label}
    </span>
  )
}
