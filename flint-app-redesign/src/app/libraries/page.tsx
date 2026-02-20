'use client'

import { Search, Upload, Folder, FileText, ImageIcon, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface LibraryItem {
  id: string
  name: string
  type: 'folder' | 'document' | 'image' | 'video'
  size: string
  modified: string
}

const items: LibraryItem[] = [
  { id: '1', name: 'Physics Resources', type: 'folder', size: '12 files', modified: '2 days ago' },
  { id: '2', name: 'Lesson Plans', type: 'folder', size: '8 files', modified: '1 week ago' },
  { id: '3', name: 'Lab Report Template.docx', type: 'document', size: '24 KB', modified: '3 days ago' },
  { id: '4', name: 'Physics Diagrams.png', type: 'image', size: '1.2 MB', modified: '5 days ago' },
  { id: '5', name: 'Experiment Demo.mp4', type: 'video', size: '45 MB', modified: '1 week ago' },
  { id: '6', name: 'Grading Rubric.pdf', type: 'document', size: '156 KB', modified: '2 weeks ago' },
]

const iconMap = {
  folder: Folder,
  document: FileText,
  image: ImageIcon,
  video: Video,
}

const colorMap = {
  folder: 'bg-learning-peach/40 text-learning-orange',
  document: 'bg-learning-blue/40 text-learning-blue-text',
  image: 'bg-learning-mauve/40 text-learning-purple',
  video: 'bg-learning-mauve/30 text-learning-purple',
}

export default function LibrariesPage() {
  return (
    <div className="p-6 md:p-8 max-w-[1000px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-foreground">Libraries</h1>
        <div className="flex items-center gap-2 max-sm:w-full">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search files..."
              className="pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground w-full sm:w-48"
            />
          </div>
          <Button className="flex-shrink-0">
            <Upload className="size-[18px]" /> <span className="max-sm:hidden">Upload</span>
          </Button>
        </div>
      </div>

      {/* Quick Access */}
      <div className="mb-8">
        <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
          Quick Access
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {items.slice(0, 4).map((item) => {
            const Icon = iconMap[item.type]
            return (
              <Card key={item.id} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
                <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', colorMap[item.type])}>
                    <Icon className="size-6" />
                  </div>
                  <div className="text-sm font-medium text-foreground truncate w-full">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.size}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* All Files */}
      <div>
        <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
          All Files
        </h2>
        <Card>
          <div className="divide-y divide-border">
            {items.map((item) => {
              const Icon = iconMap[item.type]
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-accent/10"
                >
                  <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', colorMap[item.type])}>
                    <Icon className="size-[18px]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">{item.name}</div>
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap hidden sm:block">{item.size}</div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap hidden sm:block">{item.modified}</div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
