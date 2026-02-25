'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Plus, LayoutGrid, List, Clock, CheckCircle2, Circle, Zap } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ActivityCard } from '@/client/components/cards/activity-card'
import { useRole } from '@/client/components/role-context'
import { mockActivities, studentAssignments } from '@/common/mock-data'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type StatusFilter = 'all' | 'active' | 'draft' | 'completed' | 'archived'
type StudentFilter = 'all' | 'not-started' | 'in-progress' | 'completed'
type ViewMode = 'grid' | 'list'

const statusFilters: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'draft', label: 'Drafts' },
  { key: 'completed', label: 'Completed' },
]

const studentFilters: { key: StudentFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'not-started', label: 'To Do' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
]

export default function ActivitiesPage() {
  const { isAdmin, isStudent } = useRole()

  if (isStudent) return <StudentWorkPage />

  return <TeacherActivitiesPage isAdmin={isAdmin} />
}

/* ══════════════════════════════════════════════
   TEACHER ACTIVITIES PAGE
   ══════════════════════════════════════════════ */

function TeacherActivitiesPage({ isAdmin }: { isAdmin: boolean }) {
  const [searchValue, setSearchValue] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  const filtered = mockActivities.filter((a) => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false
    if (searchValue && !a.title.toLowerCase().includes(searchValue.toLowerCase())) return false
    return true
  })

  return (
    <>
      <PageHeader
        title="Activities"
        subtitle={isAdmin ? 'All school activities.' : 'Create, manage, and share learning activities.'}
        actions={
          <Link
            href="/activities/new/edit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground no-underline cursor-pointer transition-colors hover:bg-primary/90"
          >
            <Plus className="size-4" />
            Create activity
          </Link>
        }
      />
      <ContentArea>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search activities..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              aria-label="Search activities"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Status filter pills */}
            <div className="flex gap-1">
              {statusFilters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setStatusFilter(f.key)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium border-none cursor-pointer transition-all',
                    statusFilter === f.key
                      ? 'bg-foreground text-background'
                      : 'bg-secondary text-muted-foreground hover:text-foreground'
                  )}
                  aria-pressed={statusFilter === f.key}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* View toggle */}
            <div className="flex border border-border rounded-lg overflow-hidden ml-2">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'w-8 h-8 flex items-center justify-center border-none cursor-pointer transition-all',
                  viewMode === 'grid' ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground'
                )}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'w-8 h-8 flex items-center justify-center border-none cursor-pointer transition-all',
                  viewMode === 'list' ? 'bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground'
                )}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="text-xs text-muted-foreground mb-4">
          {filtered.length} {filtered.length === 1 ? 'activity' : 'activities'}
        </div>

        {/* Activities Grid / List */}
        {filtered.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {filtered.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} compact />
              ))}
            </div>
          )
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <LayoutGrid className="size-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-semibold text-foreground mb-1">No activities yet</p>
            <p className="text-sm text-muted-foreground mb-4">
              {searchValue || statusFilter !== 'all' ? 'No activities match your filters. Try adjusting your search.' : 'Get started by creating your first activity.'}
            </p>
            {!searchValue && statusFilter === 'all' && (
              <Link
                href="/activities/new/edit"
                className="text-sm font-medium text-primary no-underline hover:underline"
              >
                Create your first activity →
              </Link>
            )}
          </div>
        )}
      </ContentArea>
    </>
  )
}

/* ══════════════════════════════════════════════
   STUDENT "MY WORK" PAGE
   ══════════════════════════════════════════════ */

function StudentWorkPage() {
  const [filter, setFilter] = useState<StudentFilter>('all')
  const [searchValue, setSearchValue] = useState('')

  const filtered = studentAssignments.filter((a) => {
    if (filter !== 'all' && a.status !== filter) return false
    if (searchValue && !a.title.toLowerCase().includes(searchValue.toLowerCase())) return false
    return true
  })

  const statusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="size-4 text-ui-green" />
      case 'in-progress': return <Clock className="size-4 text-ui-orange" />
      default: return <Circle className="size-4 text-muted-foreground" />
    }
  }

  const statusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed'
      case 'in-progress': return 'In Progress'
      default: return 'Not Started'
    }
  }

  return (
    <>
      <PageHeader
        title="My Work"
        subtitle="Your activities and progress."
      />
      <ContentArea>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              aria-label="Search assignments"
            />
          </div>

          <div className="flex gap-1">
            {studentFilters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium border-none cursor-pointer transition-all',
                  filter === f.key
                    ? 'bg-foreground text-background'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                )}
                aria-pressed={filter === f.key}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="text-xs text-muted-foreground mb-4">
          {filtered.length} {filtered.length === 1 ? 'assignment' : 'assignments'}
        </div>

        {/* Assignment cards */}
        {filtered.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filtered.map((assignment) => {
              const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
              const isOverdue = daysUntilDue < 0 && assignment.status !== 'completed'
              return (
                <Link key={assignment.id} href={`/activities/${assignment.activityId}`} className="no-underline">
                  <Card className="p-4 gap-0 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-sm">
                    <div className="flex items-center gap-3">
                      {statusIcon(assignment.status)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm">{assignment.classEmoji}</span>
                          <h3 className="text-sm font-semibold text-foreground">{assignment.title}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{assignment.className}</span>
                          <span>·</span>
                          <span className={cn(isOverdue && 'text-destructive font-semibold')}>
                            {assignment.status === 'completed'
                              ? `Submitted ${new Date(assignment.submittedAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                              : isOverdue
                              ? 'Overdue'
                              : `Due ${new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                          </span>
                          <span>·</span>
                          <span>{statusLabel(assignment.status)}</span>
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
              )
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Circle className="size-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-semibold text-foreground mb-1">No assignments yet</p>
            <p className="text-sm text-muted-foreground mb-4">
              {searchValue || filter !== 'all' ? 'No assignments match your filters.' : 'Your assignments will appear here when your teachers share them.'}
            </p>
            {!searchValue && filter === 'all' && (
              <Link
                href="/activities/practice"
                className="text-sm font-medium text-primary no-underline hover:underline"
              >
                Practice with Sparky →
              </Link>
            )}
          </div>
        )}

        {/* Practice CTA */}
        <Link href="/activities/practice" className="no-underline">
          <Card className="mt-6 p-5 gap-0 border-dashed border-sparky-border bg-sparky-100 cursor-pointer transition-all hover:border-sparky/60 hover:shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sparky/20 flex items-center justify-center flex-shrink-0">
                <Zap className="size-5 text-sparky" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Want extra practice?</h3>
                <p className="text-xs text-muted-foreground">Ask Sparky to create a custom practice activity tailored to what you need to learn.</p>
              </div>
            </div>
          </Card>
        </Link>
      </ContentArea>
    </>
  )
}
