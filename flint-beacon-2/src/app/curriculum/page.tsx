'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconUpload,
  IconBook,
  IconAlertTriangle,
  IconCircleCheck,
  IconFileUpload,
  IconListCheck,
  IconLink,
  IconX,
  IconSparkles,
  IconPlus,
  IconArrowRight,
  IconChevronRight,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { EmptyState } from '@/client/components/empty-state'
import { cn } from '@/lib/utils'

/* ── Mock curriculum frameworks ── */

interface CurriculumFramework {
  id: string
  name: string
  subject: string
  totalStandards: number
  coveredStandards: number
  uploadedAt: string
  status: 'active' | 'review'
}

const frameworks: CurriculumFramework[] = [
  {
    id: 'fw-1',
    name: 'AP Chemistry',
    subject: 'Chemistry',
    totalStandards: 42,
    coveredStandards: 34,
    uploadedAt: '2026-01-15',
    status: 'active',
  },
  {
    id: 'fw-2',
    name: 'AP Biology',
    subject: 'Biology',
    totalStandards: 38,
    coveredStandards: 28,
    uploadedAt: '2026-01-20',
    status: 'active',
  },
  {
    id: 'fw-3',
    name: 'Common Core English',
    subject: 'English',
    totalStandards: 56,
    coveredStandards: 31,
    uploadedAt: '2026-02-03',
    status: 'review',
  },
]

/* ── Gap analysis items (uncovered standards) ── */

interface GapItem {
  frameworkId: string
  framework: string
  code: string
  title: string
  priority: 'high' | 'medium' | 'low'
}

const gapItems: GapItem[] = [
  { frameworkId: 'fw-1', framework: 'AP Chemistry', code: 'SAP-7.A', title: 'VSEPR and Bond Hybridization', priority: 'high' },
  { frameworkId: 'fw-1', framework: 'AP Chemistry', code: 'ENE-4.B', title: 'Thermodynamics of Electrochemical Cells', priority: 'medium' },
  { frameworkId: 'fw-2', framework: 'AP Biology', code: 'EVO-3.C', title: 'Population Genetics and Hardy-Weinberg', priority: 'high' },
  { frameworkId: 'fw-2', framework: 'AP Biology', code: 'IST-2.B', title: 'Signal Transduction Pathways', priority: 'medium' },
  { frameworkId: 'fw-3', framework: 'Common Core English', code: 'RI.11.7', title: 'Integrate and Evaluate Multiple Sources', priority: 'high' },
  { frameworkId: 'fw-3', framework: 'Common Core English', code: 'W.11.1.B', title: 'Develop Claims with Evidence in Argument Writing', priority: 'medium' },
]

/* ── Teacher gap insights ── */

interface TeacherGapInsight {
  code: string
  title: string
  framework: string
  suggestion: string
}

const teacherGaps: TeacherGapInsight[] = [
  { code: 'SAP-7.A', title: 'VSEPR and Bond Hybridization', framework: 'AP Chemistry', suggestion: 'Create a molecular geometry activity to cover this standard.' },
  { code: 'ENE-4.B', title: 'Thermodynamics of Electrochemical Cells', framework: 'AP Chemistry', suggestion: 'Add a lab simulation for electrochemistry.' },
  { code: 'EVO-3.C', title: 'Population Genetics and Hardy-Weinberg', framework: 'AP Biology', suggestion: 'Assign a Hardy-Weinberg problem set.' },
]

function coveragePercent(fw: CurriculumFramework) {
  return Math.round((fw.coveredStandards / fw.totalStandards) * 100)
}

const priorityVariant: Record<string, 'danger' | 'warning' | 'default'> = {
  high: 'danger',
  medium: 'warning',
  low: 'default',
}

/* ── Detailed standards for framework detail view ── */
const frameworkStandards: Record<string, { code: string; title: string; activities: number; activityNames: string[]; mastery: number }[]> = {
  'fw-1': [
    { code: 'SAP-1.A', title: 'Atomic Structure and Electron Configuration', activities: 3, activityNames: ['Electron Config Quiz', 'Atom Builder', 'Periodic Trends'], mastery: 89 },
    { code: 'SAP-3.B', title: 'Intermolecular Forces', activities: 2, activityNames: ['IMF Identification', 'Boiling Point Predictor'], mastery: 82 },
    { code: 'TRA-2.A', title: 'Reaction Stoichiometry', activities: 4, activityNames: ['Stoichiometry Practice', 'Limiting Reagent Lab', 'Mole Ratios', 'Yield Calculations'], mastery: 76 },
    { code: 'SPQ-1.A', title: 'Moles and Molar Mass', activities: 2, activityNames: ['Mole Conversions', 'Molar Mass Calculator'], mastery: 91 },
    { code: 'ENE-1.A', title: 'Endothermic and Exothermic Processes', activities: 1, activityNames: ['Energy Diagrams'], mastery: 85 },
    { code: 'SAP-7.A', title: 'VSEPR and Bond Hybridization', activities: 0, activityNames: [], mastery: 0 },
    { code: 'ENE-4.B', title: 'Thermodynamics of Electrochemical Cells', activities: 0, activityNames: [], mastery: 0 },
  ],
}

export default function CurriculumPage() {
  const { isStudent, isParent, isAdmin, isTeacher, isNewUser } = useRole()
  const [selectedFramework, setSelectedFramework] = useState<string | null>(null)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [uploadTab, setUploadTab] = useState<'upload' | 'standards' | 'lms'>('upload')
  const [detailFramework, setDetailFramework] = useState<string | null>(null)

  if (isStudent || isParent) return <StudentBlockedPage />

  if (isNewUser) {
    return (
      <>
        <PageHeader
          title="Curriculum"
          description={
            isAdmin
              ? 'Upload and manage curriculum frameworks. Identify coverage gaps across your school.'
              : 'View school curriculum alignment and identify gaps in your activities.'
          }
        >
          {isAdmin && (
            <Button size="sm">
              <IconUpload className="size-4" stroke={1.75} />
              Upload Framework
            </Button>
          )}
        </PageHeader>
        <ContentArea>
          <EmptyState
            icon={<IconBook className="size-5 text-muted-foreground" stroke={1.75} />}
            title={isAdmin ? 'No curriculum frameworks uploaded' : 'No curriculum standards available'}
            description={
              isAdmin
                ? 'Upload your school\'s curriculum standards to track coverage across activities and identify gaps. Supports AP, IB, Common Core, and state standards.'
                : 'Your school hasn\'t uploaded curriculum standards yet. Once your administrator sets up curriculum alignment, you\'ll see coverage gaps and suggestions here.'
            }
            actions={
              isAdmin
                ? [{ label: 'Upload Framework', href: '/curriculum' }]
                : undefined
            }
          />
        </ContentArea>
      </>
    )
  }

  const filteredGaps = selectedFramework
    ? gapItems.filter((g) => g.frameworkId === selectedFramework)
    : gapItems

  return (
    <>
      <PageHeader
        title="Curriculum"
        description={
          isAdmin
            ? 'Upload and manage curriculum frameworks. Identify coverage gaps across your school.'
            : 'View school curriculum alignment and identify gaps in your activities.'
        }
      >
        {isAdmin && (
          <Button size="sm" onClick={() => setUploadModalOpen(true)}>
            <IconUpload className="size-4" stroke={1.75} />
            Upload Framework
          </Button>
        )}
      </PageHeader>

      <ContentArea>
        {/* ── Upload Modal (Admin) ── */}
        <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Upload Curriculum Framework</DialogTitle>
              <DialogDescription>Add standards to track coverage across activities.</DialogDescription>
            </DialogHeader>

            {/* Tab bar */}
            <div className="flex gap-1 border-b border-border -mx-6 px-6 mb-4">
              {[
                { id: 'upload' as const, label: 'Upload Files', icon: IconFileUpload },
                { id: 'standards' as const, label: 'Select Standards', icon: IconListCheck },
                { id: 'lms' as const, label: 'Import from LMS', icon: IconLink },
              ].map((t) => {
                const TabIcon = t.icon
                return (
                  <button
                    key={t.id}
                    onClick={() => setUploadTab(t.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 -mb-px transition-colors bg-transparent cursor-pointer',
                      uploadTab === t.id
                        ? 'border-primary text-foreground'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <TabIcon className="size-3.5" stroke={1.75} />
                    {t.label}
                  </button>
                )
              })}
            </div>

            {uploadTab === 'upload' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center transition-all hover:border-muted-foreground hover:bg-secondary/30 cursor-pointer">
                  <IconFileUpload className="size-8 text-muted-foreground mx-auto mb-3" stroke={1.75} />
                  <p className="text-sm font-medium text-foreground mb-1">Drop files here or click to browse</p>
                  <p className="text-xs text-muted-foreground">Supports PDF, DOCX, and CSV files</p>
                </div>
                <Button className="w-full">Process Files</Button>
              </div>
            )}

            {uploadTab === 'standards' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Framework Type</label>
                  <select className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card">
                    <option>AP (Advanced Placement)</option>
                    <option>IB (International Baccalaureate)</option>
                    <option>Common Core</option>
                    <option>State Standards</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <select className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card">
                    <option>Chemistry</option>
                    <option>Biology</option>
                    <option>English</option>
                    <option>Mathematics</option>
                    <option>History</option>
                  </select>
                </div>
                <div className="rounded-xl border border-border max-h-48 overflow-y-auto divide-y divide-border">
                  {['SAP-1.A Atomic Structure', 'SAP-3.B Intermolecular Forces', 'TRA-2.A Stoichiometry', 'SPQ-1.A Moles and Molar Mass', 'ENE-1.A Thermo Processes'].map((std) => (
                    <label key={std} className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-secondary/50">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm text-foreground">{std}</span>
                    </label>
                  ))}
                </div>
                <Button className="w-full">Add Selected Standards</Button>
              </div>
            )}

            {uploadTab === 'lms' && (
              <div className="space-y-4">
                <div className="border border-border rounded-xl p-6 text-center">
                  <IconLink className="size-8 text-muted-foreground mx-auto mb-3" stroke={1.75} />
                  <p className="text-sm font-medium text-foreground mb-1">Connect your LMS first</p>
                  <p className="text-xs text-muted-foreground mb-4">Import curriculum data directly from your learning management system.</p>
                  <Link href="/settings">
                    <Button variant="outline" size="sm">Go to Integrations</Button>
                  </Link>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* ── Framework detail view ── */}
        {detailFramework && (() => {
          const fw = frameworks.find(f => f.id === detailFramework)
          const standards = frameworkStandards[detailFramework] || []
          if (!fw) return null
          return (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <IconBook className="size-4 text-primary" stroke={1.75} />
                  <h2 className="text-lg font-semibold text-foreground">{fw.name} Standards</h2>
                  <Badge variant="outline">{standards.length} standards</Badge>
                </div>
                <Button variant="outline" size="sm" onClick={() => setDetailFramework(null)}>
                  <IconX className="size-3.5" stroke={1.75} />
                  Close
                </Button>
              </div>
              <div className="rounded-xl border border-border divide-y divide-border">
                {standards.map((std) => (
                  <div key={std.code} className="px-4 py-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {std.activities > 0 ? (
                          <IconCircleCheck className="size-4 text-status-green flex-shrink-0" stroke={1.75} />
                        ) : (
                          <IconAlertTriangle className="size-4 text-status-red flex-shrink-0" stroke={1.75} />
                        )}
                        <span className="text-sm font-semibold text-foreground">{std.code}</span>
                        <span className="text-sm text-foreground">{std.title}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        {std.activities > 0 && (
                          <span className="text-muted-foreground">{std.mastery}% mastery</span>
                        )}
                        <span className="font-medium text-foreground">{std.activities} activities</span>
                      </div>
                    </div>
                    {std.activities > 0 ? (
                      <div className="ml-6 flex flex-wrap gap-1 mt-1">
                        {std.activityNames.map(name => (
                          <Badge key={name} variant="outline" size="sm" className="text-[10px]">{name}</Badge>
                        ))}
                      </div>
                    ) : (
                      <div className="ml-6 mt-1">
                        <Link href="/activities" className="text-xs font-medium text-primary no-underline hover:underline flex items-center gap-1">
                          <IconPlus className="size-3" stroke={2} />
                          Create Activity
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })()}

        {/* ── Frameworks grid ── */}
        <h2 className="text-section-header mb-3">
          {isAdmin ? 'Managed Frameworks' : 'School Curriculum'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {frameworks.map((fw) => {
            const pct = coveragePercent(fw)
            const isSelected = selectedFramework === fw.id
            return (
              <Card
                key={fw.id}
                variant="interactive"
                className={isSelected ? 'ring-2 ring-primary' : ''}
                onClick={() => {
                  setSelectedFramework(isSelected ? null : fw.id)
                  if (isAdmin && !isSelected) setDetailFramework(fw.id)
                  if (isSelected) setDetailFramework(null)
                }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IconBook className="size-4 text-primary" stroke={1.75} />
                    {fw.name}
                  </CardTitle>
                  <CardDescription>{fw.subject}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">
                      {fw.coveredStandards}/{fw.totalStandards} standards covered
                    </span>
                    <span className="font-semibold text-foreground">{pct}%</span>
                  </div>
                  <Progress value={pct} />
                  <div className="flex items-center justify-between mt-3">
                    <Badge variant={fw.status === 'active' ? 'success' : 'warning'}>
                      {fw.status === 'active' ? 'Active' : 'In Review'}
                    </Badge>
                    {isAdmin && (
                      <span className="text-xs text-muted-foreground">
                        Uploaded {fw.uploadedAt}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* ── Gap analysis (admin) ── */}
        {isAdmin && (
          <>
            <h2 className="text-section-header mb-3">
              Gap Analysis
              {selectedFramework && (
                <button
                  onClick={() => setSelectedFramework(null)}
                  className="ml-2 text-primary text-xs font-medium normal-case tracking-normal hover:underline"
                >
                  Show all
                </button>
              )}
            </h2>
            <div className="space-y-3 mb-8">
              {filteredGaps.map((gap) => (
                <Card key={gap.code}>
                  <CardContent className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-status-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconAlertTriangle className="size-4 text-status-red" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground">{gap.code}</span>
                        <Badge variant={priorityVariant[gap.priority]} size="sm">
                          {gap.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-foreground">{gap.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{gap.framework}</p>
                    </div>
                    <Badge variant="danger" size="sm">Uncovered</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* ── Teacher: curriculum view ── */}
        {isTeacher && (
          <>
            {/* Coverage summary */}
            <Card className="mb-8">
              <CardContent>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <IconBook className="size-4 text-primary" stroke={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground">My Coverage — AP Chemistry</h3>
                    <p className="text-xs text-muted-foreground">You cover 28 of 42 AP Chemistry standards (67%)</p>
                  </div>
                  <span className="text-2xl font-bold text-foreground">67%</span>
                </div>
                <Progress value={67} />
                <div className="flex items-center gap-2 mt-3">
                  <IconSparkles className="size-3.5 text-primary" stroke={1.75} />
                  <span className="text-xs text-muted-foreground">Sparky uses these standards when helping your students — aligned activities get better AI support.</span>
                </div>
              </CardContent>
            </Card>

            {/* Coverage gaps with CTAs */}
            <h2 className="text-section-header mb-3">Your Coverage Gaps</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Standards in your assigned curriculum that don&apos;t have a matching activity yet.
            </p>
            <div className="space-y-3 mb-8">
              {teacherGaps.map((gap) => (
                <Card key={gap.code}>
                  <CardContent className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-status-yellow/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconAlertTriangle className="size-4 text-status-yellow" stroke={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground">{gap.code}</span>
                        <Badge variant="outline" size="sm">{gap.framework}</Badge>
                      </div>
                      <p className="text-sm text-foreground">{gap.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{gap.suggestion}</p>
                    </div>
                    <Link href="/activities" className="flex-shrink-0">
                      <Button variant="outline" size="sm">
                        <IconPlus className="size-3.5" stroke={1.75} />
                        Create Activity
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Covered standards with activity links */}
            <h2 className="text-section-header mb-3">Covered Standards</h2>
            <div className="rounded-xl border border-border divide-y divide-border">
              {[
                { code: 'SAP-1.A', title: 'Atomic Structure and Electron Configuration', activities: 3, activityNames: ['Electron Config Quiz', 'Atom Builder', 'Periodic Trends'] },
                { code: 'SAP-3.B', title: 'Intermolecular Forces', activities: 2, activityNames: ['IMF Identification', 'Boiling Point Predictor'] },
                { code: 'TRA-2.A', title: 'Reaction Stoichiometry', activities: 4, activityNames: ['Stoichiometry Practice', 'Limiting Reagent Lab', 'Mole Ratios', 'Yield Calculations'] },
                { code: 'SPQ-1.A', title: 'Moles and Molar Mass', activities: 2, activityNames: ['Mole Conversions', 'Molar Mass Calculator'] },
                { code: 'ENE-1.A', title: 'Endothermic and Exothermic Processes', activities: 1, activityNames: ['Energy Diagrams'] },
              ].map((std) => (
                <div key={std.code} className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <IconCircleCheck className="size-4 text-status-green flex-shrink-0" stroke={1.75} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{std.code} — {std.title}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{std.activities} activities</span>
                  </div>
                  <div className="ml-7 flex flex-wrap gap-1 mt-1.5">
                    {std.activityNames.map((name) => (
                      <Link key={name} href="/activities" className="no-underline">
                        <Badge variant="outline" size="sm" className="text-[10px] hover:bg-secondary/70 transition-colors cursor-pointer">{name}</Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </ContentArea>
    </>
  )
}
