'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import {
  Upload,
  FileText,
  FileSpreadsheet,
  Image,
  Link2,
  Trash2,
  Eye,
  Download,
  FolderOpen,
  Plus,
  Search,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockClasses } from '@/common/constants'
import { toast } from 'sonner'

/* ── Mock curriculum data ── */
const mockCurriculumFiles = [
  { id: 'cur-1', name: 'Science Curriculum Guide 2025-26.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: '2026-01-15', uploadedBy: 'Max Medina', status: 'active' as const, unit: 'Full Year' },
  { id: 'cur-2', name: 'Unit 3 - Chemical Bonding & Molecular Structure.docx', type: 'doc', size: '890 KB', uploadedAt: '2026-02-01', uploadedBy: 'Max Medina', status: 'active' as const, unit: 'Unit 3' },
  { id: 'cur-3', name: 'Lab Safety Standards.pdf', type: 'pdf', size: '340 KB', uploadedAt: '2025-08-20', uploadedBy: 'Admin', status: 'active' as const, unit: 'General' },
  { id: 'cur-4', name: 'NGSS Standards Alignment Matrix.xlsx', type: 'spreadsheet', size: '156 KB', uploadedAt: '2026-01-10', uploadedBy: 'Max Medina', status: 'active' as const, unit: 'Full Year' },
  { id: 'cur-5', name: 'Unit 1 - Atomic Structure (Draft).pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2025-09-05', uploadedBy: 'Max Medina', status: 'draft' as const, unit: 'Unit 1' },
  { id: 'cur-6', name: 'Pacing Guide Q3.png', type: 'image', size: '510 KB', uploadedAt: '2026-01-20', uploadedBy: 'Max Medina', status: 'active' as const, unit: 'Quarter 3' },
]

const mockEvidenceFiles = [
  { id: 'ev-1', name: 'Student Work Sample - Paris Geller.jpg', type: 'image', size: '1.2 MB', uploadedAt: '2026-02-18', student: 'Paris Geller', activity: 'Periodic Table Trends Quiz' },
  { id: 'ev-2', name: 'Lab Report Scan - Group A.pdf', type: 'pdf', size: '3.1 MB', uploadedAt: '2026-02-15', student: 'Multiple', activity: 'Acid-Base Titration Lab' },
  { id: 'ev-3', name: 'Portfolio Submission - Ethan Brooks.pdf', type: 'pdf', size: '4.5 MB', uploadedAt: '2026-02-12', student: 'Ethan Brooks', activity: 'Ecosystem Analysis Project' },
  { id: 'ev-4', name: 'Project Photos - Molecular Model.jpg', type: 'image', size: '2.8 MB', uploadedAt: '2026-02-10', student: 'Multiple', activity: 'Molecular Bonding Analysis' },
]

function getFileIcon(type: string) {
  switch (type) {
    case 'pdf': return <FileText className="size-5 text-destructive" />
    case 'doc': return <FileText className="size-5 text-primary" />
    case 'spreadsheet': return <FileSpreadsheet className="size-5 text-ui-green" />
    case 'image': return <Image className="size-5 text-ui-orange" />
    default: return <FileText className="size-5 text-muted-foreground" />
  }
}

export default function CurriculumPage() {
  const { isStudent } = useRole()
  const params = useParams()
  const classId = params.id as string
  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]

  if (isStudent) return <StudentBlockedPage />

  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [uploadType, setUploadType] = useState<'curriculum' | 'evidence'>('curriculum')
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteFileId, setDeleteFileId] = useState<string | null>(null)

  const filteredCurriculum = mockCurriculumFiles.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <PageHeader
        title="Curriculum & Evidence"
        breadcrumbs={[
          { label: 'Classes', href: '/classes' },
          { label: cls.name, href: `/classes/${classId}` },
          { label: 'Curriculum' },
        ]}
        actions={
          <button
            onClick={() => { setUploadType('curriculum'); setUploadModalOpen(true) }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-foreground text-background border-none cursor-pointer transition-colors hover:bg-foreground/90"
          >
            <Upload className="size-4" />
            Upload file
          </button>
        }
      />
      <ContentArea>
        <Tabs defaultValue="curriculum" className="w-full">
          <TabsList variant="line" className="mb-6">
            <TabsTrigger value="curriculum">
              <FolderOpen className="size-3.5 mr-1.5" />
              Curriculum Files
            </TabsTrigger>
            <TabsTrigger value="evidence">
              <Image className="size-3.5 mr-1.5" />
              Student Evidence
            </TabsTrigger>
            <TabsTrigger value="links">
              <Link2 className="size-3.5 mr-1.5" />
              External Links
            </TabsTrigger>
          </TabsList>

          {/* ═══ Curriculum Files Tab ═══ */}
          <TabsContent value="curriculum">
            <div className="space-y-4">
              {/* Search bar */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search curriculum files..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                    aria-label="Search curriculum files"
                  />
                </div>
                <span className="text-xs text-muted-foreground">{filteredCurriculum.length} files</span>
              </div>

              {/* File list */}
              <div className="rounded-xl border border-border overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">File</th>
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Unit</th>
                      <th className="text-left text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Uploaded</th>
                      <th className="text-center text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Status</th>
                      <th className="text-right text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredCurriculum.map((file) => (
                      <tr key={file.id} className="transition-colors hover:bg-secondary/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {getFileIcon(file.type)}
                            <div>
                              <div className="text-sm font-medium text-foreground">{file.name}</div>
                              <div className="text-[11px] text-muted-foreground">{file.size}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="text-[11px]">{file.unit}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs text-muted-foreground">{new Date(file.uploadedAt).toLocaleDateString()}</div>
                          <div className="text-[11px] text-muted-foreground">by {file.uploadedBy}</div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={cn(
                            'inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full',
                            file.status === 'active' ? 'bg-ui-green/10 text-ui-green' : 'bg-ui-orange/10 text-ui-orange'
                          )}>
                            {file.status === 'active' ? <CheckCircle2 className="size-3" /> : <Clock className="size-3" />}
                            {file.status === 'active' ? 'Active' : 'Draft'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button onClick={() => toast.info('Preview opening...', { description: file.name })} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors bg-transparent border-none cursor-pointer" aria-label="Preview file">
                              <Eye className="size-4" />
                            </button>
                            <button onClick={() => toast.success('Download started', { description: file.name })} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors bg-transparent border-none cursor-pointer" aria-label="Download file">
                              <Download className="size-4" />
                            </button>
                            <button onClick={() => setDeleteFileId(file.id)} className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors bg-transparent border-none cursor-pointer" aria-label="Delete file">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Sparky insight */}
              <div className="p-4 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sparky.png" alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Curriculum alignment</p>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    Your curriculum files cover 85% of the state standards for {cls.subject}. Sparky can help identify gaps
                    and suggest activities to address uncovered standards.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ═══ Student Evidence Tab ═══ */}
          <TabsContent value="evidence">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{mockEvidenceFiles.length} evidence files</span>
                <button
                  onClick={() => { setUploadType('evidence'); setUploadModalOpen(true) }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
                >
                  <Plus className="size-3.5" />
                  Upload evidence
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockEvidenceFiles.map((file) => (
                  <Card key={file.id} className="p-4 gap-3 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                    <div className="flex items-start gap-3">
                      {getFileIcon(file.type)}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-foreground truncate">{file.name}</h4>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-1">
                          <span>{file.size}</span>
                          <span>·</span>
                          <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[11px]">{file.student}</Badge>
                      <Badge variant="secondary" className="text-[11px]">{file.activity}</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* ═══ External Links Tab ═══ */}
          <TabsContent value="links">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">3 linked resources</span>
                <button onClick={() => toast.info('Add link dialog coming soon')} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                  <Plus className="size-3.5" />
                  Add link
                </button>
              </div>

              <div className="space-y-3">
                {[
                  { title: 'Google Drive - Physics Shared Folder', url: 'drive.google.com/...', icon: '📁' },
                  { title: 'State Standards Document', url: 'standards.edu/physics', icon: '📋' },
                  { title: 'OneDrive - Department Resources', url: 'onedrive.live.com/...', icon: '📂' },
                ].map((link, i) => (
                  <Card key={i} className="p-4 gap-2 cursor-pointer transition-all hover:border-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{link.icon}</span>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-foreground">{link.title}</h4>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Link2 className="size-3" />
                          {link.url}
                        </p>
                      </div>
                      <button onClick={() => toast.success('Link removed')} className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors bg-transparent border-none cursor-pointer" aria-label="Remove link">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </ContentArea>

      {/* ═══ Upload Modal ═══ */}
      <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
        <DialogContent className="sm:max-w-[560px]">
          <DialogHeader>
            <DialogTitle>Upload {uploadType === 'curriculum' ? 'Curriculum File' : 'Student Evidence'}</DialogTitle>
            <DialogDescription>
              {uploadType === 'curriculum'
                ? 'Upload curriculum documents, pacing guides, or standards alignment files.'
                : 'Upload student work samples, photos, or portfolio evidence.'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Drag & drop zone */}
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer transition-all hover:border-muted-foreground hover:bg-secondary/30">
              <Upload className="size-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground mb-1">Drag & drop files here</p>
              <p className="text-xs text-muted-foreground mb-3">PDF, DOCX, XLSX, JPG, PNG — up to 25 MB</p>
              <button className="px-4 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Browse files
              </button>
            </div>

            {/* Cloud providers */}
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-2 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary bg-card">
                <span className="text-lg">📁</span>
                <div className="text-left">
                  <span className="text-xs font-medium text-foreground block">Google Drive</span>
                  <span className="text-[11px] text-muted-foreground">Select from your drive</span>
                </div>
              </button>
              <button className="flex items-center gap-2 p-3 rounded-lg border border-border cursor-pointer transition-all hover:bg-secondary bg-card">
                <span className="text-lg">📂</span>
                <div className="text-left">
                  <span className="text-xs font-medium text-foreground block">OneDrive</span>
                  <span className="text-[11px] text-muted-foreground">Select from OneDrive</span>
                </div>
              </button>
            </div>

            {uploadType === 'evidence' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Student</label>
                  <select className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground">
                    <option>Select student...</option>
                    <option>Paris Geller</option>
                    <option>Olivia Washington</option>
                    <option>Emma Fitzgerald</option>
                    <option>Multiple students</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Related Activity</label>
                  <select className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground">
                    <option>Select activity...</option>
                    <option>Grading Rubric</option>
                    <option>Lab Report: Newton&apos;s Laws</option>
                    <option>French Independence Lesson</option>
                  </select>
                </div>
              </div>
            )}

            {uploadType === 'curriculum' && (
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Unit / Section</label>
                <select className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground">
                  <option>Full Year</option>
                  <option>Unit 1 - Kinematics</option>
                  <option>Unit 2 - Dynamics</option>
                  <option>Unit 3 - Forces and Motion</option>
                  <option>General</option>
                </select>
              </div>
            )}

            {/* Sparky hint */}
            <div className="p-3 rounded-lg bg-sparky-100 border border-sparky-border flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="" className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {uploadType === 'curriculum'
                  ? 'Sparky can analyze uploaded curriculum documents to automatically suggest aligned activities and identify standards coverage gaps.'
                  : "Uploaded evidence will be linked to the student's profile and can be used in progress reports and parent conferences."
                }
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setUploadModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Cancel
              </button>
              <button
                onClick={() => {
                  setUploadModalOpen(false)
                  toast.success(`${uploadType === 'curriculum' ? 'Curriculum file' : 'Evidence'} uploaded successfully`)
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                Upload
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteFileId !== null} onOpenChange={(open) => !open && setDeleteFileId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this file?</AlertDialogTitle>
            <AlertDialogDescription>
              This file will be permanently removed from the curriculum. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const file = mockCurriculumFiles.find(f => f.id === deleteFileId)
                setDeleteFileId(null)
                toast.success('File deleted', {
                  description: file ? `"${file.name}" has been removed.` : 'The file has been removed.',
                })
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete file
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
