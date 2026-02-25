'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Users, Settings, BookOpen, BarChart3, Table2, FileUp } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { ActivityCard } from '@/client/components/cards/activity-card'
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
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { mockClasses, studentClassIds } from '@/common/constants'
import { mockActivities, mockStudents, studentAssignments } from '@/common/mock-data'
import { useGradebook } from '@/client/components/gradebook-context'
import { ScoreKeyLegend } from '@/client/components/score-key-legend'

export default function ClassDetailPage() {
  const { isStudent } = useRole()
  const params = useParams()
  const classId = params.id as string
  const gradebook = useGradebook()
  const [archiveConfirmOpen, setArchiveConfirmOpen] = useState(false)

  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]
  const classActivities = mockActivities.filter((a) => a.classIds.includes(cls.id))
  const classStudents = mockStudents.filter((s) => s.classIds.includes(cls.id))
  const activityIds = classActivities.map((a) => a.id)

  if (isStudent) return <StudentClassView cls={cls} classActivities={classActivities} classStudents={classStudents} />

  const handleArchiveClass = () => {
    setArchiveConfirmOpen(false)
    toast.success(`"${cls.name}" has been archived`, {
      description: 'You can restore it from Settings > Archived Classes.',
    })
  }

  return (
    <>
      <PageHeader
        title={cls.name}
        breadcrumbs={[
          { label: 'Classes', href: '/classes' },
          { label: cls.name },
        ]}
        actions={
          <Link
            href={`/classes/${classId}/curriculum`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-card text-foreground border border-border no-underline cursor-pointer transition-all hover:bg-secondary"
          >
            <FileUp className="size-4" />
            Curriculum
          </Link>
        }
      />
      <ContentArea>
        {/* Class banner */}
        <div className="rounded-xl overflow-hidden mb-6 relative h-24" style={{ backgroundColor: cls.color }}>
          <div className="absolute bottom-3 left-4 flex items-center gap-3">
            <span className="text-3xl">{cls.emoji}</span>
            <div>
              <h2 className="text-lg font-semibold text-white">{cls.name}</h2>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex items-center gap-1"><Users className="size-3.5" /> {cls.studentCount} students</span>
                {cls.grade && <span>{cls.grade} grade</span>}
                {cls.subject && <span>{cls.subject}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="activities">
          <TabsList variant="line">
            <TabsTrigger value="activities">
              <BookOpen className="size-3.5 mr-1.5" /> Activities
            </TabsTrigger>
            <TabsTrigger value="gradebook">
              <Table2 className="size-3.5 mr-1.5" /> Gradebook
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="size-3.5 mr-1.5" /> Analytics
            </TabsTrigger>
            <TabsTrigger value="members">
              <Users className="size-3.5 mr-1.5" /> Members
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="size-3.5 mr-1.5" /> Settings
            </TabsTrigger>
          </TabsList>

          {/* Activities Tab */}
          <TabsContent value="activities" className="mt-6">
            {classActivities.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {classActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-12 text-center">
                <BookOpen className="size-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-3">No activities yet for this class.</p>
                <Link
                  href="/activities/new/edit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground no-underline cursor-pointer transition-colors hover:bg-primary/90"
                >
                  Create activity
                </Link>
              </div>
            )}
          </TabsContent>

          {/* Gradebook Tab — uses shared GradebookContext for consistent scores */}
          <TabsContent value="gradebook" className="mt-6">
            <div className="rounded-xl border border-border overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-secondary/50">
                    <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3 sticky left-0 bg-secondary/50">Student</th>
                    {classActivities.map((act) => (
                      <th key={act.id} className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3 min-w-[100px]">
                        <span className="truncate block max-w-[120px]">{act.title}</span>
                      </th>
                    ))}
                    <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Avg</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {classStudents.map((student) => {
                    const average = gradebook.getStudentAverage(student.id, activityIds)
                    return (
                      <tr key={student.id} className="transition-colors hover:bg-secondary/30">
                        <td className="px-4 py-3 sticky left-0 bg-card">
                          <div className="flex items-center gap-2">
                            {student.avatar ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                            ) : (
                              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0">
                                {student.initials}
                              </div>
                            )}
                            <span className="text-sm font-medium text-foreground whitespace-nowrap">{student.name}</span>
                          </div>
                        </td>
                        {classActivities.map((act) => {
                          const score = gradebook.getScore(student.id, act.id)
                          return (
                            <td key={act.id} className="px-4 py-3 text-center">
                              <span className={cn(
                                'text-sm font-semibold px-2 py-0.5 rounded',
                                score !== null
                                  ? score >= 80 ? 'text-ui-green bg-ui-green/10' : score >= 60 ? 'text-ui-orange bg-ui-orange/10' : 'text-destructive bg-destructive/10'
                                  : 'text-muted-foreground bg-secondary'
                              )}>
                                {score !== null ? `${score}%` : '—'}
                              </span>
                            </td>
                          )
                        })}
                        <td className="px-4 py-3 text-center">
                          <span className={cn(
                            'text-sm font-semibold',
                            average !== null
                              ? average >= 80 ? 'text-ui-green' : average >= 60 ? 'text-ui-orange' : 'text-destructive'
                              : 'text-muted-foreground'
                          )}>
                            {average !== null ? `${average}%` : '—'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-muted-foreground italic">
                Scores are synced with the main Gradebook. Edit scores there to see changes here.
              </p>
              <ScoreKeyLegend />
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="p-5 gap-2">
                <div className="text-xs text-muted-foreground font-medium">Class Average</div>
                <div className="text-2xl font-semibold text-foreground">{cls.studentCount > 28 ? '74' : '82'}%</div>
              </Card>
              <Card className="p-5 gap-2">
                <div className="text-xs text-muted-foreground font-medium">Completion Rate</div>
                <div className="text-2xl font-semibold text-foreground">87%</div>
              </Card>
              <Card className="p-5 gap-2">
                <div className="text-xs text-muted-foreground font-medium">Active Students</div>
                <div className="text-2xl font-semibold text-foreground">{classStudents.length}/{cls.studentCount}</div>
              </Card>
            </div>
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <BarChart3 className="size-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Performance trends, score distribution, and engagement charts for this class.
              </p>
            </div>
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members" className="mt-6">
            <div className="text-xs text-muted-foreground mb-4">
              {classStudents.length} members
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {classStudents.map((student) => (
                <Link
                  key={student.id}
                  href={`/analytics/students/${student.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card transition-all hover:border-muted-foreground hover:shadow-sm no-underline"
                >
                  {student.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {student.initials}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{student.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      {student.overallScore && (
                        <span className={cn(
                          'font-semibold',
                          student.overallScore >= 80 ? 'text-ui-green' : student.overallScore >= 60 ? 'text-ui-orange' : 'text-destructive'
                        )}>
                          {student.overallScore}%
                        </span>
                      )}
                      <span>{student.lastActive}</span>
                    </div>
                  </div>
                  {student.trend && (
                    <span className={cn(
                      'text-[11px] font-semibold uppercase px-1.5 py-0.5 rounded',
                      student.trend === 'up' ? 'bg-ui-green/10 text-ui-green' : student.trend === 'down' ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-muted-foreground'
                    )}>
                      {student.trend === 'up' ? '↑' : student.trend === 'down' ? '↓' : '—'}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="mt-6">
            <Card className="p-5 gap-4 max-w-lg">
              <h3 className="text-sm font-semibold text-foreground">Class Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Class Name</label>
                  <input
                    type="text"
                    defaultValue={cls.name}
                    className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                  <input
                    type="text"
                    defaultValue={cls.subject}
                    className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                  />
                </div>
                <div className="pt-3 border-t border-border">
                  <button
                    onClick={() => setArchiveConfirmOpen(true)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-destructive bg-destructive/10 border-none cursor-pointer transition-colors hover:bg-destructive/20"
                  >
                    Archive class
                  </button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentArea>

      {/* Archive class confirmation */}
      <AlertDialog open={archiveConfirmOpen} onOpenChange={setArchiveConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive &quot;{cls.name}&quot;?</AlertDialogTitle>
            <AlertDialogDescription>
              This will hide the class from your sidebar and navigation. Students will no longer be able to access class activities.
              You can restore it later from Settings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleArchiveClass} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Archive class
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/* ══════════════════════════════════════════════
   STUDENT CLASS VIEW — Simplified
   ══════════════════════════════════════════════ */

import type { FlintClass, Activity, Student } from '@/common/types'

function StudentClassView({ cls, classActivities, classStudents }: { cls: FlintClass; classActivities: Activity[]; classStudents: Student[] }) {
  // Get student's assignments for this class
  const myAssignments = studentAssignments.filter((a) => a.classId === cls.id)

  return (
    <>
      <PageHeader
        title={cls.name}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: cls.name }]}
      />
      <ContentArea>
        {/* Class banner */}
        <div className="rounded-xl overflow-hidden mb-6 relative h-24" style={{ backgroundColor: cls.color }}>
          <div className="absolute bottom-3 left-4 flex items-center gap-3">
            <span className="text-3xl">{cls.emoji}</span>
            <div>
              <h2 className="text-lg font-semibold text-white">{cls.name}</h2>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex items-center gap-1"><Users className="size-3.5" /> {cls.studentCount} students</span>
                {cls.subject && <span>{cls.subject}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Simplified tabs: Activities + Members only */}
        <Tabs defaultValue="activities">
          <TabsList variant="line">
            <TabsTrigger value="activities">
              <BookOpen className="size-3.5 mr-1.5" /> My Assignments
            </TabsTrigger>
            <TabsTrigger value="members">
              <Users className="size-3.5 mr-1.5" /> Classmates
            </TabsTrigger>
          </TabsList>

          {/* Student Assignments Tab */}
          <TabsContent value="activities" className="mt-6">
            {myAssignments.length > 0 ? (
              <div className="flex flex-col gap-3">
                {myAssignments.map((assignment) => (
                  <Link key={assignment.id} href={`/activities/${assignment.activityId}`} className="no-underline">
                    <Card className="p-4 gap-0 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-foreground mb-0.5">{assignment.title}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Due {new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                            <span>·</span>
                            <Badge variant={assignment.status === 'completed' ? 'default' : 'secondary'} className="text-[11px]">
                              {assignment.status === 'completed' ? 'Completed' : assignment.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                            </Badge>
                          </div>
                        </div>
                        {assignment.score !== null && (
                          <span className={cn(
                            'text-lg font-semibold',
                            assignment.score >= 80 ? 'text-ui-green' : assignment.score >= 60 ? 'text-ui-orange' : 'text-destructive'
                          )}>
                            {assignment.score}%
                          </span>
                        )}
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-12 text-center">
                <BookOpen className="size-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No assignments yet for this class.</p>
              </div>
            )}
          </TabsContent>

          {/* Members Tab — read-only view */}
          <TabsContent value="members" className="mt-6">
            <div className="text-xs text-muted-foreground mb-4">
              {classStudents.length} classmates
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {classStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card"
                >
                  {student.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {student.initials}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{student.name}</div>
                    <div className="text-xs text-muted-foreground">{student.lastActive}</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </ContentArea>
    </>
  )
}
