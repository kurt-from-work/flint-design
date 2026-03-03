'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  IconChevronDown,
  IconDownload,
  IconArrowsUpDown,
  IconUpload,
  IconCamera,
  IconFileSpreadsheet,
  IconPhoto,
  IconSend,
  IconEye,
  IconWeight,
  IconPercentage,
} from '@tabler/icons-react'
import { toast } from 'sonner'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { EmptyState } from '@/client/components/empty-state'
import { useGradebook } from '@/client/components/gradebook-context'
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
import { mockClasses } from '@/common/constants'
import { beaconActivities, mockStudents } from '@/common/mock-data'
import { getScoreColor, getScoreTextColor } from '@/lib/score-utils'

/* ── Inline editable score cell ── */
function EditableScoreCell({
  studentId,
  studentName,
  activityId,
  activityTitle,
  score,
  onSave,
}: {
  studentId: string
  studentName: string
  activityId: string
  activityTitle: string
  score: number | null
  onSave: (studentId: string, activityId: string, newScore: number | null) => void
}) {
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState(score !== null ? String(score) : '')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingValue, setPendingValue] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const handleStartEdit = () => {
    setInputValue(score !== null ? String(score) : '')
    setEditing(true)
  }

  const handleSave = () => {
    const trimmed = inputValue.trim()
    let newScore: number | null = null

    if (trimmed === '' || trimmed === '\u2014') {
      newScore = null
    } else {
      const parsed = parseInt(trimmed)
      if (isNaN(parsed) || parsed < 0 || parsed > 100) {
        toast.error('Score must be between 0 and 100')
        return
      }
      newScore = parsed
    }

    // If score changed significantly (>10 points), confirm
    if (score !== null && newScore !== null && Math.abs(score - newScore) > 10) {
      setPendingValue(newScore)
      setConfirmOpen(true)
      return
    }

    // If changing from a score to missing, confirm
    if (score !== null && newScore === null) {
      setPendingValue(null)
      setConfirmOpen(true)
      return
    }

    commitSave(newScore)
  }

  const commitSave = (newScore: number | null) => {
    if (newScore !== score) {
      onSave(studentId, activityId, newScore)
      toast.success(
        newScore !== null
          ? `${studentName}'s score on "${activityTitle}" updated to ${newScore}%`
          : `${studentName}'s score on "${activityTitle}" cleared`
      )
    }
    setEditing(false)
    setConfirmOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      setEditing(false)
    }
  }

  if (editing) {
    return (
      <>
        <td className="px-3 py-2.5 text-center">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="w-14 px-1.5 py-1 text-xs font-semibold text-center border-2 border-foreground rounded bg-card text-foreground outline-none"
            aria-label={`Edit score for ${studentName} on ${activityTitle}`}
          />
        </td>

        <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm grade change</AlertDialogTitle>
              <AlertDialogDescription>
                {pendingValue !== null ? (
                  <>
                    You&apos;re changing <strong>{studentName}&apos;s</strong> score on &quot;{activityTitle}&quot; from{' '}
                    <strong>{score}%</strong> to <strong>{pendingValue}%</strong> (a {Math.abs((score ?? 0) - pendingValue)} point change).
                    This will update the student&apos;s weighted average.
                  </>
                ) : (
                  <>
                    You&apos;re clearing <strong>{studentName}&apos;s</strong> score on &quot;{activityTitle}&quot; (was {score}%).
                    This will mark it as missing and affect the student&apos;s average.
                  </>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="secondary" onClick={() => { setConfirmOpen(false); setEditing(false) }}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => commitSave(pendingValue)}>
                Save change
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    )
  }

  return (
    <td className="px-3 py-2.5 text-center">
      <button
        onClick={handleStartEdit}
        className={cn(
          'inline-block text-xs font-semibold px-2 py-1 rounded min-w-[36px] cursor-pointer transition-all hover:ring-2 hover:ring-foreground/30 border-none',
          getScoreColor(score)
        )}
        aria-label={`${score !== null ? `${score}%` : 'Missing'} \u2014 click to edit score for ${studentName}`}
      >
        {score !== null ? `${score}%` : '\u2014'}
      </button>
    </td>
  )
}

/* ── Weight categories ── */
const defaultWeightCategories = [
  { id: 'labs', label: 'Labs & Practicals', weight: 35 },
  { id: 'tests', label: 'Tests & Exams', weight: 30 },
  { id: 'activities', label: 'Activities & Assignments', weight: 20 },
  { id: 'participation', label: 'Participation', weight: 15 },
]

export default function GradebookPage() {
  const { isAdmin, isStudent, isParent, isNewUser } = useRole()
  if (isParent) return <StudentBlockedPage />

  if (isNewUser) {
    if (isStudent) {
      return (
        <>
          <PageHeader title="My Grades" description="Track your scores across all classes." />
          <ContentArea>
            <EmptyState
              icon={<IconFileSpreadsheet className="size-5 text-muted-foreground" stroke={1.75} />}
              title="No grades yet"
              description="Complete your first activity to see your scores here. Your grades will update automatically as you finish assignments."
              actions={[{ label: 'View Assignments', href: '/activities' }]}
            />
          </ContentArea>
        </>
      )
    }
    return (
      <>
        <PageHeader title="Gradebook" description="Track student scores across your activities." />
        <ContentArea>
          <EmptyState
            icon={<IconFileSpreadsheet className="size-5 text-muted-foreground" stroke={1.75} />}
            title="Your gradebook will populate automatically"
            description="As students complete activities, their scores will appear here. You can also import grades from an external source."
            actions={[
              { label: 'Browse Activities', href: '/activities' },
              { label: 'Import Grades', href: '/gradebook', variant: 'outline' },
            ]}
          />
        </ContentArea>
      </>
    )
  }

  if (isStudent) return <StudentGradebookView />
  if (isAdmin) return <AdminGradebookView />
  return <TeacherGradebookView />
}

/* ══════════════════════════════════════════════
   TEACHER GRADEBOOK — Full spreadsheet view
   ══════════════════════════════════════════════ */

function TeacherGradebookView() {
  const { isAdmin } = useRole()
  const gradebook = useGradebook()
  const [selectedClassId, setSelectedClassId] = useState(mockClasses[0].id)
  const [classDropdownOpen, setClassDropdownOpen] = useState(false)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  // Modal states
  const [importModalOpen, setImportModalOpen] = useState(false)
  const [weightModalOpen, setWeightModalOpen] = useState(false)
  const [distributeModalOpen, setDistributeModalOpen] = useState(false)
  const [scanModalOpen, setScanModalOpen] = useState(false)

  // Weight state
  const [weightCategories, setWeightCategories] = useState(defaultWeightCategories)

  const selectedClass = mockClasses.find((c) => c.id === selectedClassId) || mockClasses[0]
  const classActivities = beaconActivities.filter((a) => a.classIds.includes(selectedClassId))
  const classStudents = mockStudents.filter((s) => s.classIds.includes(selectedClassId))
  const activityIds = classActivities.map((a) => a.id)

  // Build grade data from shared context
  const gradeData = classStudents.map((student) => {
    const scores = gradebook.getStudentScores(student.id, activityIds)
    const average = gradebook.getStudentAverage(student.id, activityIds)
    return { student, scores, average }
  })

  // Sort
  const sorted = [...gradeData].sort((a, b) => {
    if (sortColumn === 'name') {
      return sortDir === 'asc'
        ? a.student.name.localeCompare(b.student.name)
        : b.student.name.localeCompare(a.student.name)
    }
    if (sortColumn === 'average') {
      const aVal = a.average ?? -1
      const bVal = b.average ?? -1
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal
    }
    return 0
  })

  const handleSort = (col: string) => {
    if (sortColumn === col) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortColumn(col)
      setSortDir('desc')
    }
  }

  const totalWeight = weightCategories.reduce((sum, cat) => sum + cat.weight, 0)

  const handleSaveWeights = () => {
    if (totalWeight !== 100) {
      toast.error('Weights must add up to 100%')
      return
    }
    setWeightModalOpen(false)
    toast.success('Grade weights saved successfully')
  }

  const handleImportUpload = () => {
    setImportModalOpen(false)
    toast.success('Grades imported successfully', {
      description: `${classStudents.length} students updated for ${selectedClass.name}`,
    })
  }

  const handleScanClose = () => {
    setScanModalOpen(false)
  }

  const handleDistribute = () => {
    setDistributeModalOpen(false)
    toast.success('Grades distributed successfully', {
      description: `Grade report sent for ${selectedClass.name}`,
    })
  }

  const handleExport = () => {
    toast.success('Gradebook exported', {
      description: `${selectedClass.name} grades downloaded as CSV`,
    })
  }

  return (
    <>
      <PageHeader
        title="Gradebook"
        description={isAdmin ? 'Grades across all classes.' : 'Track and manage student grades.'}
      >
        <Button variant="secondary" onClick={() => setDistributeModalOpen(true)}>
          <IconSend className="size-4" stroke={1.75} />
          Distribute
        </Button>
        <Button variant="secondary" onClick={handleExport}>
          <IconDownload className="size-4" stroke={1.75} />
          Export
        </Button>
      </PageHeader>
      <ContentArea constrained={false}>
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          {/* Class selector */}
          <div className="relative">
            <button
              onClick={() => setClassDropdownOpen(!classDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground cursor-pointer transition-all hover:border-border-hover min-w-[200px]"
              aria-expanded={classDropdownOpen}
              aria-label="Select class"
            >
              <span className="text-base">{selectedClass.emoji}</span>
              <span className="flex-1 text-left">{selectedClass.name}</span>
              <IconChevronDown className="size-4 text-muted-foreground" stroke={1.75} />
            </button>

            {classDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-full bg-card border border-border rounded-xl shadow-lg z-50 py-1">
                {mockClasses.map((cls) => (
                  <button
                    key={cls.id}
                    onClick={() => { setSelectedClassId(cls.id); setClassDropdownOpen(false) }}
                    className={cn(
                      'w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground bg-transparent border-none cursor-pointer hover:bg-secondary text-left',
                      cls.id === selectedClassId && 'bg-secondary font-medium'
                    )}
                  >
                    <span className="text-base">{cls.emoji}</span>
                    <span>{cls.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{cls.studentCount}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right toolbar actions */}
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setImportModalOpen(true)}>
              <IconUpload className="size-3.5" stroke={1.75} />
              Import grades
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setScanModalOpen(true)}>
              <IconCamera className="size-3.5" stroke={1.75} />
              Scan worksheet
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setWeightModalOpen(true)}>
              <IconWeight className="size-3.5" stroke={1.75} />
              Weights
            </Button>
          </div>
        </div>

        {/* Info bar */}
        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-muted-foreground">
          <span>{classStudents.length} students &middot; {classActivities.length} activities</span>
          <span className="h-3 w-px bg-border" />
          <span className="font-semibold uppercase tracking-wider">Score key:</span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-status-green/15" /> 80%+
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-secondary" /> 60-79%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-destructive/10" /> &lt;60%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-secondary" /> Missing
          </span>
          <span className="ml-auto text-[11px] italic text-muted-foreground/60">Click any score to edit</span>
        </div>

        {/* Weight summary bar */}
        <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-secondary/30 border border-border text-xs">
          <IconWeight className="size-3.5 text-muted-foreground flex-shrink-0" stroke={1.75} />
          <span className="text-muted-foreground font-medium">Weights:</span>
          {weightCategories.map((cat) => (
            <span key={cat.id} className="flex items-center gap-1 text-foreground">
              {cat.label} <strong>{cat.weight}%</strong>
            </span>
          ))}
          <button
            onClick={() => setWeightModalOpen(true)}
            className="ml-auto text-foreground font-medium bg-transparent border-none cursor-pointer hover:underline"
          >
            Edit
          </button>
        </div>

        {/* Gradebook Table */}
        <div className="rounded-xl border border-border overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left px-4 py-3 sticky left-0 bg-secondary/50 z-10 min-w-[180px]">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-transparent border-none cursor-pointer hover:text-foreground"
                  >
                    Student
                    <IconArrowsUpDown className="size-3" stroke={1.75} />
                  </button>
                </th>
                {classActivities.map((act, idx) => (
                  <th key={act.id} className="text-center px-3 py-2 min-w-[90px]">
                    <Link href={`/activities/${act.id}/overview`} className="no-underline text-muted-foreground hover:text-foreground">
                      <span className="block text-xs font-semibold uppercase tracking-wider truncate max-w-[100px] mx-auto" title={act.title}>{act.title}</span>
                    </Link>
                    <div className="text-[11px] text-muted-foreground/60 mt-0.5">
                      {['25pt', '20pt', '30pt', '25pt', '15pt', '35pt'][idx] || '20pt'}
                    </div>
                  </th>
                ))}
                <th className="text-center px-4 py-3 sticky right-0 bg-secondary/50 z-10 min-w-[80px]">
                  <button
                    onClick={() => handleSort('average')}
                    className="flex items-center justify-center gap-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-transparent border-none cursor-pointer hover:text-foreground mx-auto"
                  >
                    Weighted Avg
                    <IconArrowsUpDown className="size-3" stroke={1.75} />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sorted.map(({ student, scores, average }) => (
                <tr key={student.id} className="transition-colors hover:bg-secondary/20">
                  <td className="px-4 py-2.5 sticky left-0 bg-card z-10">
                    <Link href={`/analytics/students/${student.id}`} className="flex items-center gap-2.5 no-underline">
                      {student.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-[11px] font-semibold text-muted-foreground flex-shrink-0 border border-black/[0.03] dark:border-white/[0.03]">
                          {student.initials}
                        </div>
                      )}
                      <span className="text-sm font-medium text-foreground whitespace-nowrap">{student.name}</span>
                    </Link>
                  </td>
                  {classActivities.map((act) => (
                    <EditableScoreCell
                      key={act.id}
                      studentId={student.id}
                      studentName={student.name}
                      activityId={act.id}
                      activityTitle={act.title}
                      score={scores[act.id]}
                      onSave={gradebook.updateScore}
                    />
                  ))}
                  <td className="px-4 py-2.5 text-center sticky right-0 bg-card z-10">
                    <span className={cn(
                      'text-sm font-semibold',
                      getScoreTextColor(average)
                    )}>
                      {average !== null ? `${average}%` : '\u2014'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sparky suggestion */}
        <div className="mt-6 p-4 rounded-xl bg-secondary/30 border border-border flex items-start gap-3 max-w-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`} alt="Sparky" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Sparky suggests</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Some students have missing submissions. Consider sending a reminder or extending deadlines.
              You can also scan printed worksheets using the camera to quickly enter grades.
            </p>
          </div>
        </div>
      </ContentArea>

      {/* ═══ Import Grades Modal ═══ */}
      <Dialog open={importModalOpen} onOpenChange={setImportModalOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Import Grades</DialogTitle>
            <DialogDescription>Upload a CSV or Excel file to bulk-import student grades.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30">
              <IconFileSpreadsheet className="size-8 text-muted-foreground mx-auto mb-3" stroke={1.75} />
              <p className="text-sm font-medium text-foreground mb-1">Drag & drop your file here</p>
              <p className="text-xs text-muted-foreground mb-3">Supports CSV, XLSX, and XLS formats</p>
              <Button variant="secondary" size="sm">
                Browse files
              </Button>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border">
              <p className="text-xs font-semibold text-foreground mb-1">Expected format:</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                First column: Student name or ID. Subsequent columns: Activity/assignment names as headers with scores below.
                Sparky can auto-detect most formats.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setImportModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleImportUpload}>
                Upload & preview
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ═══ Scan Worksheet Modal ═══ */}
      <Dialog open={scanModalOpen} onOpenChange={setScanModalOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Scan Printed Worksheet</DialogTitle>
            <DialogDescription>Take a photo or upload an image of a graded worksheet. Sparky will extract the grades automatically.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setScanModalOpen(false); toast.info('Camera access would open here') }}
                className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 border-dashed border-border cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30 bg-transparent"
              >
                <IconCamera className="size-8 text-muted-foreground" stroke={1.75} />
                <span className="text-sm font-medium text-foreground">Take photo</span>
                <span className="text-[11px] text-muted-foreground">Use your camera</span>
              </button>
              <button
                onClick={() => { setScanModalOpen(false); toast.info('File picker would open here') }}
                className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 border-dashed border-border cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30 bg-transparent"
              >
                <IconPhoto className="size-8 text-muted-foreground" stroke={1.75} />
                <span className="text-sm font-medium text-foreground">Upload image</span>
                <span className="text-[11px] text-muted-foreground">JPG, PNG, PDF</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`} alt="Sparky" className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                <strong className="text-foreground">How it works:</strong> Take a clear photo of a graded worksheet.
                Sparky uses AI to extract student names and scores, then previews the results for you to confirm before importing.
              </p>
            </div>
            <div className="flex justify-end">
              <Button variant="secondary" onClick={handleScanClose}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ═══ Grade Weights Modal ═══ */}
      <Dialog open={weightModalOpen} onOpenChange={setWeightModalOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Grade Weights & Assignment Values</DialogTitle>
            <DialogDescription>Set how different categories contribute to the overall term grade.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {weightCategories.map((cat, idx) => (
              <div key={cat.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    defaultValue={cat.label}
                    className="w-full px-3 py-2 border border-input-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                  />
                </div>
                <div className="flex items-center gap-1.5 w-20">
                  <input
                    type="number"
                    value={cat.weight}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0
                      setWeightCategories((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, weight: val } : c))
                      )
                    }}
                    className="w-14 px-2 py-2 border border-input-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground text-center"
                    min={0}
                    max={100}
                  />
                  <IconPercentage className="size-3.5 text-muted-foreground flex-shrink-0" stroke={1.75} />
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-sm font-semibold text-foreground">Total</span>
              <span className={cn(
                'text-sm font-semibold',
                totalWeight === 100 ? 'text-status-green' : 'text-destructive'
              )}>
                {totalWeight}%
                {totalWeight !== 100 && <span className="text-xs font-normal ml-1">(must equal 100%)</span>}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Assignment point values:</strong> Each assignment has a point value shown below its header in the gradebook.
                Click the point value to edit it. The weighted average uses both category weights and point values.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setWeightModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveWeights}>
                Save weights
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ═══ Distribute Grades Modal ═══ */}
      <Dialog open={distributeModalOpen} onOpenChange={setDistributeModalOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Distribute Grades</DialogTitle>
            <DialogDescription>Make grades visible to students and parents.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary/30">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-foreground" />
                <div>
                  <div className="text-sm font-medium text-foreground">Student Portal</div>
                  <div className="text-xs text-muted-foreground">Students can view their grades on the Flint student dashboard</div>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary/30">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-foreground" />
                <div>
                  <div className="text-sm font-medium text-foreground">Parent/Guardian Email</div>
                  <div className="text-xs text-muted-foreground">Send a grade summary email to each student&apos;s parent or guardian</div>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary/30">
                <input type="checkbox" className="mt-0.5 accent-foreground" />
                <div>
                  <div className="text-sm font-medium text-foreground">LMS/SIS Sync</div>
                  <div className="text-xs text-muted-foreground">Push grades to connected learning management or student information system</div>
                </div>
              </label>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border">
              <h4 className="text-xs font-semibold text-foreground mb-2">What to share:</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-scope" defaultChecked className="accent-foreground" />
                  <span className="text-xs text-foreground">Overall term grade only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-scope" className="accent-foreground" />
                  <span className="text-xs text-foreground">Individual assignment scores + overall grade</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-scope" className="accent-foreground" />
                  <span className="text-xs text-foreground">Full grade report with feedback</span>
                </label>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border">
              <IconEye className="size-4 text-muted-foreground flex-shrink-0" stroke={1.75} />
              <p className="text-[11px] text-muted-foreground">
                <strong className="text-foreground">Preview before sending:</strong> You&apos;ll see exactly what students and parents will receive before distribution.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDistributeModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleDistribute}>
                <IconSend className="size-3.5" stroke={1.75} />
                Preview & distribute
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

/* ══════════════════════════════════════════════
   STUDENT GRADEBOOK — Personal grades per class
   ══════════════════════════════════════════════ */

const studentGradeData = [
  {
    className: 'Honors Chemistry',
    emoji: '⚗️',
    teacher: 'Max Medina',
    average: 94,
    activities: [
      { title: 'Stoichiometry Practice', score: 98, date: '2026-02-28', weight: '25pt' },
      { title: 'Lab Report: Acid-Base', score: 91, date: '2026-02-20', weight: '30pt' },
      { title: 'Periodic Trends Quiz', score: 95, date: '2026-02-15', weight: '20pt' },
      { title: 'Atomic Structure Lab', score: 92, date: '2026-02-03', weight: '35pt' },
    ],
  },
  {
    className: 'AP English',
    emoji: '📖',
    teacher: 'Dr. Louise Grant',
    average: 88,
    activities: [
      { title: 'Rhetorical Analysis Essay', score: 91, date: '2026-02-24', weight: '30pt' },
      { title: 'Vocabulary Quiz 5', score: 85, date: '2026-02-18', weight: '15pt' },
      { title: 'Literary Discussion', score: 88, date: '2026-02-10', weight: '20pt' },
    ],
  },
  {
    className: '11th Grade Physics',
    emoji: '⚡',
    teacher: 'Mr. James Sawyer',
    average: 82,
    activities: [
      { title: 'Newton\'s Laws Problem Set', score: 86, date: '2026-02-26', weight: '25pt' },
      { title: 'Kinematics Lab', score: 78, date: '2026-02-14', weight: '30pt' },
    ],
  },
]

function StudentGradebookView() {
  const [expandedClass, setExpandedClass] = useState<string | null>(null)
  const overallAvg = Math.round(
    studentGradeData.reduce((sum, c) => sum + c.average, 0) / studentGradeData.length
  )

  return (
    <>
      <PageHeader
        title="My Grades"
        description="Your grades across all classes."
      />
      <ContentArea>
        {/* Overall stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Overall Average</p>
            <p className="text-3xl font-bold text-foreground">{overallAvg}%</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Classes</p>
            <p className="text-3xl font-bold text-foreground">{studentGradeData.length}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 hidden sm:block">
            <p className="text-xs text-muted-foreground mb-1">Highest</p>
            <p className="text-3xl font-bold text-status-green">{Math.max(...studentGradeData.map(c => c.average))}%</p>
          </div>
        </div>

        {/* Per-class accordion */}
        <div className="space-y-3">
          {studentGradeData.map((cls) => {
            const isExpanded = expandedClass === cls.className
            return (
              <div key={cls.className} className="rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedClass(isExpanded ? null : cls.className)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 bg-card border-none cursor-pointer transition-colors hover:bg-secondary/50 text-left"
                >
                  <span className="text-lg">{cls.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">{cls.className}</p>
                    <p className="text-xs text-muted-foreground">{cls.teacher}</p>
                  </div>
                  <span className={cn(
                    'text-lg font-bold',
                    cls.average >= 90 ? 'text-status-green' : cls.average >= 80 ? 'text-foreground' : 'text-status-yellow'
                  )}>
                    {cls.average}%
                  </span>
                  <IconChevronDown className={cn(
                    'size-4 text-muted-foreground transition-transform',
                    isExpanded && 'rotate-180'
                  )} stroke={1.75} />
                </button>
                {isExpanded && (
                  <div className="border-t border-border divide-y divide-border">
                    {cls.activities.map((act) => (
                      <div key={act.title} className="flex items-center justify-between px-4 py-2.5 pl-12">
                        <div>
                          <p className="text-sm text-foreground">{act.title}</p>
                          <p className="text-xs text-muted-foreground">{act.date} · {act.weight}</p>
                        </div>
                        <span className={cn(
                          'text-sm font-semibold',
                          act.score >= 90 ? 'text-status-green' : act.score >= 80 ? 'text-foreground' : 'text-status-yellow'
                        )}>
                          {act.score}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </ContentArea>
    </>
  )
}

/* ══════════════════════════════════════════════
   ADMIN GRADEBOOK — School-wide aggregate view
   ══════════════════════════════════════════════ */

const adminGradeSummary = [
  { className: 'Honors Chemistry', emoji: '⚗️', teacher: 'Max Medina', students: 24, avgScore: 84, highScore: 98, lowScore: 62, missingCount: 2 },
  { className: 'AP Chemistry', emoji: '🧪', teacher: 'Max Medina', students: 22, avgScore: 79, highScore: 96, lowScore: 55, missingCount: 4 },
  { className: 'AP Chemistry (Senior)', emoji: '🧬', teacher: 'Max Medina', students: 18, avgScore: 88, highScore: 99, lowScore: 72, missingCount: 1 },
  { className: 'Biology', emoji: '🌿', teacher: 'Ms. Angela Torres', students: 28, avgScore: 76, highScore: 94, lowScore: 48, missingCount: 5 },
  { className: 'Honors Biology', emoji: '🔬', teacher: 'Ms. Angela Torres', students: 26, avgScore: 82, highScore: 97, lowScore: 58, missingCount: 3 },
  { className: 'AP English', emoji: '📖', teacher: 'Dr. Louise Grant', students: 30, avgScore: 87, highScore: 98, lowScore: 66, missingCount: 1 },
  { className: 'World History', emoji: '🌍', teacher: 'Mr. James Sawyer', students: 28, avgScore: 78, highScore: 95, lowScore: 51, missingCount: 4 },
]

function AdminGradebookView() {
  const schoolAvg = Math.round(adminGradeSummary.reduce((sum, c) => sum + c.avgScore, 0) / adminGradeSummary.length)
  const totalStudents = adminGradeSummary.reduce((sum, c) => sum + c.students, 0)
  const totalMissing = adminGradeSummary.reduce((sum, c) => sum + c.missingCount, 0)

  return (
    <>
      <PageHeader
        title="Gradebook"
        description="School-wide grade overview across all classes."
      >
        <Button variant="secondary" size="sm">
          <IconDownload className="size-4" stroke={1.75} />
          Export All
        </Button>
      </PageHeader>
      <ContentArea constrained={false}>
        {/* Summary metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">School Average</p>
            <p className="text-3xl font-bold text-foreground">{schoolAvg}%</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Students</p>
            <p className="text-3xl font-bold text-foreground">{totalStudents}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Classes</p>
            <p className="text-3xl font-bold text-foreground">{adminGradeSummary.length}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-xs text-muted-foreground mb-1">Missing Submissions</p>
            <p className="text-3xl font-bold text-status-red">{totalMissing}</p>
          </div>
        </div>

        {/* Class breakdown table */}
        <div className="rounded-xl border border-border overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Teacher</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Students</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg Score</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Highest</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Lowest</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Missing</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {adminGradeSummary.map((cls) => (
                <tr key={cls.className} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{cls.emoji}</span>
                      <span className="text-sm font-medium text-foreground">{cls.className}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{cls.teacher}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground text-center">{cls.students}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn(
                      'text-sm font-semibold',
                      cls.avgScore >= 85 ? 'text-status-green' : cls.avgScore >= 75 ? 'text-foreground' : 'text-status-yellow'
                    )}>
                      {cls.avgScore}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-status-green text-center hidden sm:table-cell">{cls.highScore}%</td>
                  <td className="px-4 py-3 text-sm text-status-red text-center hidden sm:table-cell">{cls.lowScore}%</td>
                  <td className="px-4 py-3 text-center">
                    {cls.missingCount > 0 ? (
                      <span className="text-sm font-medium text-status-red">{cls.missingCount}</span>
                    ) : (
                      <span className="text-sm text-muted-foreground">0</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/gradebook/${cls.className.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                      <Button variant="ghost" size="sm">View</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sparky insight */}
        <div className="mt-6 p-4 rounded-xl bg-secondary/30 border border-border flex items-start gap-3 max-w-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`} alt="Sparky" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Sparky suggests</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Biology has the most missing submissions ({adminGradeSummary.find(c => c.className === 'Biology')?.missingCount}) and the lowest average.
              Consider checking in with Ms. Torres about student engagement strategies.
            </p>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
