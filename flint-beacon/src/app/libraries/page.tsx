'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import Link from 'next/link'
import { Search, Star, Users, BookOpen, Eye, Plus } from 'lucide-react'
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
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import type { LibraryItem } from '@/common/types'

const mockLibraryItems: LibraryItem[] = [
  { id: 'lib-1', title: 'AP Chemistry Curriculum Pack', subject: 'Chemistry', description: 'Comprehensive AP Chemistry activities covering thermodynamics, kinetics, equilibrium, and electrochemistry. Aligned with College Board standards.', activityCount: 24, author: 'Flint Science Team', popularity: 96 },
  { id: 'lib-2', title: 'Biology Lab Collection', subject: 'Biology', description: 'Hands-on biology lab activities from cell biology to ecology. Includes virtual lab simulations and guided inquiry protocols.', activityCount: 18, author: 'NGSS Educators', popularity: 94 },
  { id: 'lib-3', title: 'NGSS-Aligned Activities', subject: 'Science', description: 'Next Generation Science Standards-aligned activities for grades 9-12. Cross-cutting concepts and science practices built in.', activityCount: 32, author: 'Flint Science Team', popularity: 92 },
  { id: 'lib-4', title: 'Science Fair Resources', subject: 'Science', description: 'Everything students need for science fair projects: research guides, experimental design templates, and presentation frameworks.', activityCount: 10, author: 'Science Fair Network', popularity: 88 },
  { id: 'lib-5', title: 'Molecular Modeling Activities', subject: 'Chemistry', description: 'Interactive molecular modeling exercises for understanding bonding, polarity, and 3D molecular geometry.', activityCount: 8, author: 'Chemistry Educators Collective', popularity: 85 },
  { id: 'lib-6', title: 'Environmental Science Unit', subject: 'Biology', description: 'Interdisciplinary environmental science activities covering climate, biodiversity, and human impact on ecosystems.', activityCount: 14, author: 'Green Schools Initiative', popularity: 82 },
]

const sharedItems = mockLibraryItems.slice(0, 3)
const myItems = mockLibraryItems.slice(3, 5)

export default function LibrariesPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const [searchValue, setSearchValue] = useState('')
  const [previewItem, setPreviewItem] = useState<LibraryItem | null>(null)

  const filtered = (items: LibraryItem[]) =>
    items.filter((item) =>
      item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchValue.toLowerCase())
    )

  return (
    <>
      <PageHeader
        title="Libraries"
        subtitle="Browse and discover activities from the Flint community."
      />
      <ContentArea>
        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search libraries..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
            aria-label="Search libraries"
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="public">
          <TabsList variant="line">
            <TabsTrigger value="public">Public</TabsTrigger>
            <TabsTrigger value="shared">Shared with me</TabsTrigger>
            <TabsTrigger value="mine">My Files</TabsTrigger>
          </TabsList>

          <TabsContent value="public" className="mt-6">
            <LibraryGrid items={filtered(mockLibraryItems)} onPreview={setPreviewItem} />
          </TabsContent>

          <TabsContent value="shared" className="mt-6">
            <LibraryGrid items={filtered(sharedItems)} onPreview={setPreviewItem} />
          </TabsContent>

          <TabsContent value="mine" className="mt-6">
            {filtered(myItems).length > 0 ? (
              <LibraryGrid items={filtered(myItems)} onPreview={setPreviewItem} />
            ) : (
              <div className="rounded-xl border border-dashed border-border p-12 text-center">
                <BookOpen className="size-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">You haven&apos;t saved any library items yet.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Try It Preview Dialog */}
        <Dialog open={previewItem !== null} onOpenChange={(open) => !open && setPreviewItem(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{previewItem?.title}</DialogTitle>
              <DialogDescription className="sr-only">Preview of {previewItem?.title}</DialogDescription>
            </DialogHeader>
            {previewItem && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{previewItem.subject}</Badge>
                  <span className="text-xs text-muted-foreground">{previewItem.activityCount} activities</span>
                  <span className="text-xs text-muted-foreground">by {previewItem.author}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{previewItem.description}</p>

                {/* Preview content placeholder */}
                <div className="rounded-xl border border-dashed border-border p-8 text-center bg-secondary/30">
                  <Eye className="size-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Activity preview would render here</p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setPreviewItem(null)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer bg-card text-muted-foreground border border-border transition-all hover:bg-secondary"
                  >
                    Close
                  </button>
                  <button onClick={() => {
                    toast.success(`"${previewItem?.title}" added to your activities`, {
                      description: 'You can find it in your Activities page.',
                    })
                    setPreviewItem(null)
                  }} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
                    <Plus className="size-4" />
                    Add to my activities
                  </button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </ContentArea>
    </>
  )
}

function LibraryGrid({ items, onPreview }: { items: LibraryItem[]; onPreview: (item: LibraryItem) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id} className="p-0 gap-0 overflow-hidden transition-all hover:border-muted-foreground hover:shadow-md">
          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <Badge variant="secondary">{item.subject}</Badge>
              <div className="flex items-center gap-0.5 text-xs text-muted-foreground">
                <Star className="size-3 fill-current text-ui-orange" />
                {item.popularity}
              </div>
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-3">{item.description}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{item.activityCount} activities</span>
              <span>by {item.author}</span>
            </div>
          </div>
          <div className="flex border-t border-border">
            <button
              onClick={() => onPreview(item)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-primary bg-transparent border-none border-r border-border cursor-pointer transition-colors hover:bg-secondary"
            >
              <Eye className="size-3.5" />
              Try it
            </button>
            <Link
              href={`/libraries/${item.id}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-foreground no-underline cursor-pointer transition-colors hover:bg-secondary"
            >
              View details
            </Link>
          </div>
        </Card>
      ))}
    </div>
  )
}
