'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  Download,
  ArrowUpDown,
  Upload,
  Camera,
  FileSpreadsheet,
  Image,
  Settings2,
  Send,
  Eye,
  Weight,
  Percent,
  X,
  Check,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { useGradebook } from '@/client/components/gradebook-context'
import { Card } from '@/components/ui/card'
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
import { mockActivities, mockStudents } from '@/common/mock-data'
import { getScoreColor } from '@/lib/score-utils'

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

    if (trimmed === '' || trimmed === '—') {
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
            className="w-14 px-1.5 py-1 text-xs font-semibold text-center border-2 border-primary rounded bg-card text-foreground outline-none"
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
              <AlertDialogCancel onClick={() => { setConfirmOpen(false); setEditing(false) }}>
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
          'inline-block text-xs font-semibold px-2 py-1 rounded min-w-[36px] cursor-pointer transition-all hover:ring-2 hover:ring-primary/30 border-none',
          getScoreColor(score)
        )}
        aria-label={`${score !== null ? `${score}%` : 'Missing'} — click to edit score for ${studentName}`}
      >
        {score !== null ? `${score}%` : '—'}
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
  const { isAdmin, isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />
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
  const classActivities = mockActivities.filter((a) => a.classIds.includes(selectedClassId))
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
        subtitle={isAdmin ? 'Grades across all classes.' : 'Track and manage student grades.'}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDistributeModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
            >
              <Send className="size-4" />
              Distribute
            </button>
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
            >
              <Download className="size-4" />
              Export
            </button>
          </div>
        }
      />
      <ContentArea fullWidth>
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          {/* Class selector */}
          <div className="relative">
            <button
              onClick={() => setClassDropdownOpen(!classDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground cursor-pointer transition-all hover:border-muted-foreground min-w-[200px]"
              aria-expanded={classDropdownOpen}
              aria-label="Select class"
            >
              <span className="text-base">{selectedClass.emoji}</span>
              <span className="flex-1 text-left">{selectedClass.name}</span>
              <ChevronDown className="size-4 text-muted-foreground" />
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
            <button
              onClick={() => setImportModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
            >
              <Upload className="size-3.5" />
              Import grades
            </button>
            <button
              onClick={() => setScanModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
            >
              <Camera className="size-3.5" />
              Scan worksheet
            </button>
            <button
              onClick={() => setWeightModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
            >
              <Weight className="size-3.5" />
              Weights
            </button>
          </div>
        </div>

        {/* Info bar */}
        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-muted-foreground">
          <span>{classStudents.length} students · {classActivities.length} activities</span>
          <span className="h-3 w-px bg-border" />
          <span className="font-semibold uppercase tracking-wider">Score key:</span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-ui-green/15" /> 80%+
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-ui-orange/15" /> 60-79%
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
          <Weight className="size-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-muted-foreground font-medium">Weights:</span>
          {weightCategories.map((cat) => (
            <span key={cat.id} className="flex items-center gap-1 text-foreground">
              {cat.label} <strong>{cat.weight}%</strong>
            </span>
          ))}
          <button
            onClick={() => setWeightModalOpen(true)}
            className="ml-auto text-primary font-medium bg-transparent border-none cursor-pointer hover:underline"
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
                    className="flex items-center gap-1 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] bg-transparent border-none cursor-pointer hover:text-foreground"
                  >
                    Student
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                {classActivities.map((act, idx) => (
                  <th key={act.id} className="text-center px-3 py-2 min-w-[90px]">
                    <Link href={`/activities/${act.id}`} className="no-underline text-muted-foreground hover:text-foreground">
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
                    className="flex items-center justify-center gap-1 text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] bg-transparent border-none cursor-pointer hover:text-foreground mx-auto"
                  >
                    Weighted Avg
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sorted.map(({ student, scores, average }, rowIdx) => (
                <tr key={student.id} className={cn(
                  'transition-colors hover:bg-secondary/20',
                  rowIdx % 2 === 1 && 'bg-[var(--ui-gray-50)] dark:bg-[rgba(255,245,235,0.03)]'
                )}>
                  <td className={cn(
                    'px-4 py-2.5 sticky left-0 z-10',
                    rowIdx % 2 === 1 ? 'bg-[var(--ui-gray-50)] dark:bg-[rgba(255,245,235,0.03)]' : 'bg-card'
                  )}>
                    <Link href={`/analytics/students/${student.id}`} className="flex items-center gap-2.5 no-underline">
                      {student.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0">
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
                  <td className={cn(
                    'px-4 py-2.5 text-center sticky right-0 z-10',
                    rowIdx % 2 === 1 ? 'bg-[var(--ui-gray-50)] dark:bg-[rgba(255,245,235,0.03)]' : 'bg-card'
                  )}>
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
              ))}
            </tbody>
          </table>
        </div>

        {/* Sparky suggestion */}
        <div className="mt-6 p-4 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3 max-w-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Sparky suggests</p>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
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
              <FileSpreadsheet className="size-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground mb-1">Drag & drop your file here</p>
              <p className="text-xs text-muted-foreground mb-3">Supports CSV, XLSX, and XLS formats</p>
              <button className="px-4 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Browse files
              </button>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 border border-border">
              <p className="text-xs font-semibold text-foreground mb-1">Expected format:</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                First column: Student name or ID. Subsequent columns: Activity/assignment names as headers with scores below.
                Sparky can auto-detect most formats.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setImportModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Cancel
              </button>
              <button
                onClick={handleImportUpload}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                Upload & preview
              </button>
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
                <Camera className="size-8 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Take photo</span>
                <span className="text-[11px] text-muted-foreground">Use your camera</span>
              </button>
              <button
                onClick={() => { setScanModalOpen(false); toast.info('File picker would open here') }}
                className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 border-dashed border-border cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30 bg-transparent"
              >
                <Image className="size-8 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Upload image</span>
                <span className="text-[11px] text-muted-foreground">JPG, PNG, PDF</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-sparky-100 border border-sparky-border flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="" className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                <strong className="text-foreground">How it works:</strong> Take a clear photo of a graded worksheet.
                Sparky uses AI to extract student names and scores, then previews the results for you to confirm before importing.
              </p>
            </div>
            <div className="flex justify-end">
              <button onClick={handleScanClose} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Close
              </button>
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
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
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
                    className="w-14 px-2 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground text-center"
                    min={0}
                    max={100}
                  />
                  <Percent className="size-3.5 text-muted-foreground flex-shrink-0" />
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-sm font-semibold text-foreground">Total</span>
              <span className={cn(
                'text-sm font-semibold',
                totalWeight === 100 ? 'text-ui-green' : 'text-destructive'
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
              <button onClick={() => setWeightModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Cancel
              </button>
              <button onClick={handleSaveWeights} className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
                Save weights
              </button>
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
                <input type="checkbox" defaultChecked className="mt-0.5 accent-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Student Portal</div>
                  <div className="text-xs text-muted-foreground">Students can view their grades on the Flint student dashboard</div>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary/30">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Parent/Guardian Email</div>
                  <div className="text-xs text-muted-foreground">Send a grade summary email to each student&apos;s parent or guardian</div>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary/30">
                <input type="checkbox" className="mt-0.5 accent-primary" />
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
                  <input type="radio" name="share-scope" defaultChecked className="accent-primary" />
                  <span className="text-xs text-foreground">Overall term grade only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-scope" className="accent-primary" />
                  <span className="text-xs text-foreground">Individual assignment scores + overall grade</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-scope" className="accent-primary" />
                  <span className="text-xs text-foreground">Full grade report with feedback</span>
                </label>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-sparky-100 border border-sparky-border">
              <Eye className="size-4 text-sparky flex-shrink-0" />
              <p className="text-[11px] text-muted-foreground">
                <strong className="text-foreground">Preview before sending:</strong> You&apos;ll see exactly what students and parents will receive before distribution.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDistributeModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Cancel
              </button>
              <button
                onClick={handleDistribute}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                <Send className="size-3.5" />
                Preview & distribute
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
