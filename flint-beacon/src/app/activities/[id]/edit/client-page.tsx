'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  Bot,
  PenLine,
  Plus,
  GripVertical,
  Trash2,
  Type,
  ListChecks,
  ToggleLeft,
  FileText,
  Image,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ChatBox } from '@/client/components/chat/chat-box'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockActivities } from '@/common/mock-data'

type BuildMode = 'sparky' | 'manual'

interface QuestionBlock {
  id: string
  type: 'short-answer' | 'multiple-choice' | 'true-false' | 'essay' | 'image'
  question: string
}

const blockTypes = [
  { type: 'short-answer' as const, icon: Type, label: 'Short Answer' },
  { type: 'multiple-choice' as const, icon: ListChecks, label: 'Multiple Choice' },
  { type: 'true-false' as const, icon: ToggleLeft, label: 'True / False' },
  { type: 'essay' as const, icon: FileText, label: 'Essay' },
  { type: 'image' as const, icon: Image, label: 'Image Upload' },
]

export default function ActivityEditPage() {
  const { isStudent } = useRole()
  const params = useParams()
  const router = useRouter()
  const activityId = params.id as string

  if (isStudent) return <StudentBlockedPage />
  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]
  const isNew = activityId === 'new'

  const [mode, setMode] = useState<BuildMode>('sparky')
  const [blocks, setBlocks] = useState<QuestionBlock[]>([
    { id: '1', type: 'short-answer', question: 'Explain the three laws of motion in your own words.' },
    { id: '2', type: 'multiple-choice', question: 'Which force keeps planets in orbit?' },
    { id: '3', type: 'essay', question: 'Describe a real-world application of Newton\'s third law.' },
  ])

  const addBlock = (type: QuestionBlock['type']) => {
    const label = blockTypes.find(b => b.type === type)?.label || type
    setBlocks((prev) => [
      ...prev,
      { id: Date.now().toString(), type, question: '' },
    ])
    toast.success(`${label} question added`)
  }

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id))
    toast('Question removed', { description: 'The question block has been deleted.' })
  }

  return (
    <>
      <PageHeader
        title={isNew ? 'New Activity' : `Edit: ${activity.title}`}
        breadcrumbs={[
          { label: 'Activities', href: '/activities' },
          ...(isNew
            ? [{ label: 'New Activity' }]
            : [
                { label: activity.title, href: `/activities/${activityId}` },
                { label: 'Builder' },
              ]),
        ]}
        actions={
          <button
            className="px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
            onClick={() => {
              toast.success(isNew ? 'Activity created!' : 'Changes saved', {
                description: isNew ? 'Your new activity is ready to share.' : `"${activity.title}" has been updated.`,
              })
              if (isNew) router.push('/activities')
            }}
          >
            {isNew ? 'Create' : 'Save changes'}
          </button>
        }
      />
      <ContentArea>
        {/* Mode Switcher */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setMode('sparky')}
            className={cn(
              'flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium cursor-pointer transition-all flex-1 max-w-[260px]',
              mode === 'sparky'
                ? 'border-sparky bg-sparky-100 text-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-muted-foreground'
            )}
          >
            <Bot className="size-5" />
            <div className="text-left">
              <div className="font-semibold">Build with Sparky</div>
              <div className="text-xs text-muted-foreground">AI-assisted activity creation</div>
            </div>
          </button>
          <button
            onClick={() => setMode('manual')}
            className={cn(
              'flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium cursor-pointer transition-all flex-1 max-w-[260px]',
              mode === 'manual'
                ? 'border-primary bg-primary/5 text-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-muted-foreground'
            )}
          >
            <PenLine className="size-5" />
            <div className="text-left">
              <div className="font-semibold">Build manually</div>
              <div className="text-xs text-muted-foreground">Full control over every detail</div>
            </div>
          </button>
        </div>

        {mode === 'sparky' ? (
          /* ── Sparky Mode ── */
          <div className="max-w-[760px]">
            <div className="mb-4 p-4 rounded-xl bg-sparky-100 border border-sparky-border flex items-start gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  Tell me about the activity you want to create
                </p>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  Describe the topic, grade level, learning objectives, and question types.
                  I&apos;ll generate a draft for you to review and customize.
                </p>
              </div>
            </div>
            <ChatBox
              placeholder="Describe your activity... e.g., 'Create a 10-question quiz on Newton's laws for 11th grade physics'"
              chips={[
                { label: 'Quiz', onClick: () => toast.info('Sparky will help you create a quiz — type your topic below') },
                { label: 'Worksheet', onClick: () => toast.info('Sparky will help you create a worksheet — type your topic below') },
                { label: 'Discussion', onClick: () => toast.info('Sparky will help you create a discussion prompt — type your topic below') },
                { label: 'Lab Report', onClick: () => toast.info('Sparky will help you create a lab report template — type your topic below') },
              ]}
            />
          </div>
        ) : (
          /* ── Manual Mode ── */
          <div className="max-w-[760px]">
            {/* Activity title */}
            <div className="mb-6">
              <label htmlFor="activity-title" className="block text-sm font-medium text-foreground mb-1.5">
                Activity Title
              </label>
              <input
                id="activity-title"
                type="text"
                defaultValue={isNew ? '' : activity.title}
                placeholder="Enter activity title..."
                className="w-full px-3 py-2.5 border border-border rounded-lg text-base text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Instructions */}
            <div className="mb-6">
              <label htmlFor="activity-instructions" className="block text-sm font-medium text-foreground mb-1.5">
                Instructions
              </label>
              <textarea
                id="activity-instructions"
                placeholder="Add instructions for students..."
                className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground min-h-[80px] resize-y font-[inherit]"
              />
            </div>

            {/* Question blocks */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-foreground mb-3">Questions</h3>
              <div className="flex flex-col gap-3">
                {blocks.map((block, idx) => {
                  const BlockIcon = blockTypes.find((b) => b.type === block.type)?.icon || Type
                  return (
                    <Card key={block.id} className="p-0 gap-0">
                      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
                        <GripVertical className="size-4 text-muted-foreground cursor-grab" />
                        <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
                          Q{idx + 1}
                        </span>
                        <BlockIcon className="size-3.5 text-muted-foreground ml-1" />
                        <span className="text-xs text-muted-foreground capitalize">
                          {block.type.replace('-', ' ')}
                        </span>
                        <button
                          onClick={() => removeBlock(block.id)}
                          className="ml-auto w-6 h-6 rounded flex items-center justify-center bg-transparent border-none text-muted-foreground cursor-pointer hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label={`Delete question ${idx + 1}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <div className="p-4">
                        <input
                          type="text"
                          defaultValue={block.question}
                          placeholder="Type your question..."
                          className="w-full px-0 py-1 border-none text-sm text-foreground bg-transparent outline-none placeholder:text-muted-foreground"
                        />
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Add question */}
            <div className="flex flex-wrap gap-2">
              {blockTypes.map((bt) => (
                <button
                  key={bt.type}
                  onClick={() => addBlock(bt.type)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-border bg-transparent text-xs font-medium text-muted-foreground cursor-pointer transition-all hover:border-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Plus className="size-3.5" />
                  {bt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </ContentArea>
    </>
  )
}
