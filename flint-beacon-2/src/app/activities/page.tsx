'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconSearch,
  IconPlus,
  IconUpload,
  IconAdjustmentsHorizontal,
  IconLayoutGrid,
  IconList,
  IconX,
  IconFileImport,
  IconCloudUpload,
  IconLink,
  IconCheck,
  IconArrowRight,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ActivityCard } from '@/client/components/cards/activity-card'
import { mockActivities, studentAssignments } from '@/common/mock-data'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { EmptyState } from '@/client/components/empty-state'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type ViewMode = 'grid' | 'list'

const roleConfig = {
  teacher: { title: 'My Activities', desc: 'Create, manage, and track your Sparky-powered activities.', showCreate: true, showImport: true },
  admin: { title: 'All Activities', desc: 'View all activities across your workspace.', showCreate: false, showImport: false },
  student: { title: 'My Work', desc: 'Your assigned activities and completed work.', showCreate: false, showImport: false },
  parent: { title: 'Activities', desc: 'Not accessible.', showCreate: false, showImport: false },
} as const

export default function ActivitiesPage() {
  const { role, isStudent, isParent, isNewUser } = useRole()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [importModalOpen, setImportModalOpen] = useState(false)

  const config = roleConfig[role]

  // Student sees assignments, not activities
  if (isStudent) return <StudentWorkPage />
  if (isParent) {
    return (
      <div className="px-6 py-6 md:px-8">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h1 className="text-lg font-semibold text-foreground mb-2">Not accessible</h1>
          <p className="text-sm text-muted-foreground">Activities are not available for parent accounts.</p>
        </div>
      </div>
    )
  }

  const filtered = mockActivities.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (isNewUser) {
    return (
      <>
        <PageHeader title={config.title} description={config.desc}>
          {config.showCreate && (
            <Link href="/activities/new">
              <Button size="sm">
                <IconPlus className="size-4" stroke={1.75} />
                Create activity
              </Button>
            </Link>
          )}
        </PageHeader>
        <ContentArea>
          <EmptyState
            icon={<IconLayoutGrid className="size-5 text-muted-foreground" stroke={1.75} />}
            title="You haven't created any activities yet"
            description="Start from scratch or browse the library to find activities other teachers have shared."
            actions={[
              { label: 'Create activity', href: '/activities/new', variant: 'default' },
              { label: 'Browse library', href: '/libraries', variant: 'outline' },
            ]}
          />
        </ContentArea>
      </>
    )
  }

  return (
    <>
      <PageHeader title={config.title} description={config.desc}>
        <div className="flex items-center gap-2">
          {config.showImport && (
            <Button variant="secondary" size="sm" onClick={() => setImportModalOpen(true)}>
              <IconUpload className="size-4" stroke={1.75} />
              Import
            </Button>
          )}
          {config.showCreate && (
            <Link href="/activities/new">
              <Button size="sm">
                <IconPlus className="size-4" stroke={1.75} />
                Create activity
              </Button>
            </Link>
          )}
        </div>
      </PageHeader>

      <ContentArea>
        {/* Search + Sort bar (Beacon-style: search and sort inside one container) */}
        <div className="flex flex-wrap items-center gap-2 p-2 bg-card border border-border rounded-lg mb-4">
          <div className="relative flex-1 min-w-0 sm:min-w-[200px]">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" stroke={1.75} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search activities..."
              className="w-full py-2 pl-9 pr-3 border-none rounded-md text-sm text-foreground bg-transparent outline-none placeholder:text-muted-foreground"
              aria-label="Search activities"
            />
          </div>
          <div className="hidden sm:block h-6 w-px bg-border" />
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-auto sm:w-[160px] h-9 border-none bg-transparent shadow-none">
              <IconAdjustmentsHorizontal className="size-3.5 mr-1.5 text-muted-foreground" stroke={1.75} />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most recent</SelectItem>
              <SelectItem value="name">Name A–Z</SelectItem>
              <SelectItem value="sessions">Most sessions</SelectItem>
            </SelectContent>
          </Select>
          <div className="hidden sm:block h-6 w-px bg-border" />
          {/* View toggle */}
          <div className="flex gap-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-lg border-none cursor-pointer transition-colors',
                viewMode === 'grid'
                  ? 'bg-sidebar-accent text-foreground'
                  : 'bg-transparent text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
              )}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <IconLayoutGrid className="size-3.5" stroke={1.75} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-lg border-none cursor-pointer transition-colors',
                viewMode === 'list'
                  ? 'bg-sidebar-accent text-foreground'
                  : 'bg-transparent text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
              )}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <IconList className="size-3.5" stroke={1.75} />
            </button>
          </div>
        </div>

        {/* Result count */}
        <div className="mb-5">
          <span className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? 'activity' : 'activities'}
          </span>
        </div>

        {/* Activity grid / list */}
        {filtered.length > 0 ? (
          <div className={cn(
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'flex flex-col gap-2'
          )}>
            {filtered.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No activities found.</p>
          </div>
        )}
      </ContentArea>

      {/* Import Activities Modal */}
      {importModalOpen && (
        <ImportActivitiesModal onClose={() => setImportModalOpen(false)} />
      )}
    </>
  )
}

/* ══════════════════════════════════════════════
   IMPORT ACTIVITIES MODAL
   ══════════════════════════════════════════════ */

type ImportStep = 'choose' | 'upload' | 'url' | 'success'

interface ImportSource {
  id: string
  label: string
  description: string
  icon: typeof IconFileImport
}

const importSources: ImportSource[] = [
  { id: 'file', label: 'Upload a file', description: 'Import from CSV, XLSX, or Google Sheets export', icon: IconCloudUpload },
  { id: 'url', label: 'Import from URL', description: 'Paste a link to a shared activity or resource', icon: IconLink },
  { id: 'lms', label: 'Import from LMS', description: 'Connect to Google Classroom, Canvas, or Schoology', icon: IconFileImport },
]

/* ══════════════════════════════════════════════
   STUDENT WORK PAGE — Assignment-focused view
   ══════════════════════════════════════════════ */

function StudentWorkPage() {
  const { isNewUser } = useRole()
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const active = studentAssignments.filter((a) => a.status !== 'completed')
  const completed = studentAssignments.filter((a) => a.status === 'completed')
  const displayed = filter === 'active' ? active : filter === 'completed' ? completed : studentAssignments

  if (isNewUser) {
    return (
      <>
        <PageHeader title="My Work" description="Your assigned activities sorted by due date." />
        <ContentArea>
          <EmptyState
            icon={<IconCheck className="size-5 text-muted-foreground" stroke={1.75} />}
            title="No assignments yet"
            description="Your teachers will assign activities soon. In the meantime, try chatting with Sparky!"
            actions={[{ label: 'Chat with Sparky', href: '/', variant: 'default' }]}
          />
        </ContentArea>
      </>
    )
  }

  return (
    <>
      <PageHeader title="My Work" description="Your assigned activities sorted by due date." />
      <ContentArea>
        <div className="flex items-center gap-2 mb-5">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors bg-transparent',
                filter === f
                  ? 'border-primary text-primary'
                  : 'border-border text-muted-foreground hover:border-border-hover hover:text-foreground'
              )}
            >
              {f === 'all' ? `All (${studentAssignments.length})` : f === 'active' ? `Active (${active.length})` : `Completed (${completed.length})`}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {displayed.map((a) => {
            const daysUntilDue = Math.ceil((new Date(a.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
            const isUrgent = daysUntilDue <= 2 && a.status !== 'completed'
            return (
              <Link key={a.id} href={`/activities/${a.activityId}/overview`} className="no-underline">
                <Card variant="interactive" className="gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{a.classEmoji}</span>
                      <h3 className="text-sm font-semibold text-foreground">{a.title}</h3>
                    </div>
                    <Badge className={cn('text-xs', a.status === 'completed' && 'bg-status-green/15 text-status-green border-status-green/30')}>
                      {a.status === 'completed' ? 'Completed' : a.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{a.className}</span>
                    <span>·</span>
                    {a.status === 'completed' ? (
                      <span className="text-status-green font-medium">Score: {a.score}%</span>
                    ) : (
                      <span className={cn(isUrgent ? 'text-status-red font-semibold' : '')}>
                        {daysUntilDue > 0 ? `Due in ${daysUntilDue} days` : 'Overdue'}
                      </span>
                    )}
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </ContentArea>
    </>
  )
}

function ImportActivitiesModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<ImportStep>('choose')
  const [selectedSource, setSelectedSource] = useState<string | null>(null)
  const [urlValue, setUrlValue] = useState('')
  const [fileName, setFileName] = useState<string | null>(null)

  const handleSourceSelect = (sourceId: string) => {
    setSelectedSource(sourceId)
    if (sourceId === 'file') setStep('upload')
    else if (sourceId === 'url') setStep('url')
    else {
      // LMS — simulate success
      setTimeout(() => setStep('success'), 500)
    }
  }

  const handleImport = () => {
    setStep('success')
  }

  return (
    <div className="fixed inset-0 z-app-panel flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-xl shadow-overlay w-full max-w-lg mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground font-sans">
            {step === 'success' ? 'Import complete' : 'Import activities'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-md flex items-center justify-center border-none bg-transparent text-muted-foreground cursor-pointer transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Close"
          >
            <IconX className="size-4" stroke={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {step === 'choose' && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-4">
                Choose how you&apos;d like to import activities into your workspace.
              </p>
              {importSources.map((source) => {
                const Icon = source.icon
                return (
                  <button
                    key={source.id}
                    onClick={() => handleSourceSelect(source.id)}
                    className="w-full flex items-center gap-4 p-4 rounded-lg border border-border bg-transparent cursor-pointer transition-all hover:border-border-hover text-left"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <Icon className="size-5 text-muted-foreground" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-foreground">{source.label}</div>
                      <div className="text-xs text-muted-foreground">{source.description}</div>
                    </div>
                    <IconArrowRight className="size-4 text-muted-foreground flex-shrink-0" stroke={1.75} />
                  </button>
                )
              })}
            </div>
          )}

          {step === 'upload' && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Upload a CSV, XLSX, or exported file containing activities.
              </p>
              <div
                className={cn(
                  'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
                  fileName ? 'border-status-green bg-status-green/5' : 'border-border hover:border-muted-foreground'
                )}
              >
                {fileName ? (
                  <div className="flex items-center justify-center gap-2">
                    <IconCheck className="size-5 text-status-green" stroke={1.75} />
                    <span className="text-sm font-medium text-foreground">{fileName}</span>
                  </div>
                ) : (
                  <>
                    <IconCloudUpload className="size-8 text-muted-foreground mx-auto mb-2" stroke={1.75} />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop a file here, or
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setFileName('activities_export.csv')}
                    >
                      Browse files
                    </Button>
                  </>
                )}
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={() => { setStep('choose'); setFileName(null) }}>
                  Back
                </Button>
                <Button disabled={!fileName} onClick={handleImport}>
                  Import
                </Button>
              </div>
            </div>
          )}

          {step === 'url' && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Paste a URL to import shared activities.
              </p>
              <div className="relative">
                <IconLink className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" stroke={1.75} />
                <input
                  type="url"
                  value={urlValue}
                  onChange={(e) => setUrlValue(e.target.value)}
                  placeholder="https://example.com/shared-activity"
                  className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
                  aria-label="Activity URL"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={() => { setStep('choose'); setUrlValue('') }}>
                  Back
                </Button>
                <Button disabled={!urlValue.trim()} onClick={handleImport}>
                  Import
                </Button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-status-green/15 flex items-center justify-center mx-auto mb-3">
                <IconCheck className="size-6 text-status-green" stroke={1.75} />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">Activities imported successfully!</h3>
              <p className="text-xs text-muted-foreground mb-4">
                {selectedSource === 'lms' ? 'Connected to your LMS. Activities will sync automatically.' : 'Your activities have been added to your workspace.'}
              </p>
              <Button onClick={onClose}>Done</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
