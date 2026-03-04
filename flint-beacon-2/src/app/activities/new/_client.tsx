'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  IconArrowLeft,
  IconSparkles,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BuilderSparkyChat } from '@/client/components/activity-builder/builder-sparky-chat'
import { BuilderManualPanels, type Panel } from '@/client/components/activity-builder/builder-manual-panels'
import { SessionPreview } from '@/client/components/activity-builder/session-preview'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import {
  mockContentBlocks,
  mockRubricEntries,
  mockBuilderChat,
  mockBuilderSuggestions,
} from '@/common/mock-data'
import type { ContentBlock, BuilderChatMessage } from '@/common/types'

const DEFAULT_SELECTED_CLASSES = ['honors-chemistry-10', 'ap-chemistry-11']

export default function ActivityCreatorPage() {
  const router = useRouter()
  const { isStudent, isParent } = useRole()

  if (isStudent || isParent) {
    return <StudentBlockedPage />
  }

  /* ── Build mode ── */
  const [buildMode, setBuildMode] = useState<'sparky' | 'manual'>('sparky')
  const [activePanel, setActivePanel] = useState<Panel>('overview')

  /* ── Activity identity ── */
  const [activityName, setActivityName] = useState('Acid-Base Titration Lab')
  const [activityEmoji, setActivityEmoji] = useState('\u2697\uFE0F')
  const [activitySummary, setActivitySummary] = useState(
    'Explore acid-base titration concepts through guided practice with Sparky. Includes lab safety guidelines, pH calculations, and the Henderson-Hasselbalch equation.'
  )

  /* ── Behavior ── */
  const [systemPrompt, setSystemPrompt] = useState(
    'You are a chemistry tutor helping AP Chemistry students understand acid-base titration. Use the Socratic method — guide students with questions rather than giving direct answers. Reference the attached content blocks when relevant.'
  )
  const [firstMessage, setFirstMessage] = useState(
    "Hi! I'm Sparky, your chemistry study buddy. Today we're exploring acid-base titrations. Have you worked with titrations before, or is this your first time?"
  )
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>(mockContentBlocks)

  /* ── Grading ── */
  const [isGraded, setIsGraded] = useState(true)
  const [rubricEntries] = useState(mockRubricEntries)
  const [masteryThreshold, setMasteryThreshold] = useState(75)
  const [masteryRequired, setMasteryRequired] = useState(false)

  /* ── Assignment ── */
  const [selectedClasses, setSelectedClasses] = useState<string[]>(DEFAULT_SELECTED_CLASSES)
  const [deadlines, setDeadlines] = useState<Record<string, string>>({})

  /* ── Sparky chat ── */
  const [chatMessages, setChatMessages] = useState<BuilderChatMessage[]>(mockBuilderChat)
  const [suggestions, setSuggestions] = useState<string[]>(mockBuilderSuggestions)

  /* ── Handlers ── */

  function handleAddBlock(type: ContentBlock['type']) {
    const labels: Record<ContentBlock['type'], string> = {
      document: 'New Document',
      code: 'New Code Block',
      whiteboard: 'New Whiteboard',
      equation: 'New Equation',
    }
    const newBlock: ContentBlock = {
      id: `cb-${Date.now()}`,
      type,
      title: labels[type],
      content: '',
      ...(type === 'code' ? { language: 'javascript' } : {}),
    }
    setContentBlocks((prev) => [...prev, newBlock])
  }

  function handleRemoveBlock(id: string) {
    setContentBlocks((prev) => prev.filter((b) => b.id !== id))
  }

  function toggleClass(classId: string) {
    setSelectedClasses((prev) =>
      prev.includes(classId) ? prev.filter((id) => id !== classId) : [...prev, classId]
    )
  }

  function setDeadline(classId: string, value: string) {
    setDeadlines((prev) => ({ ...prev, [classId]: value }))
  }

  function handleChatSend(text: string) {
    const userMsg: BuilderChatMessage = {
      id: `bc-${Date.now()}`,
      role: 'user',
      content: text,
    }
    setChatMessages((prev) => [...prev, userMsg])
    setSuggestions([])

    // Mock assistant reply after a short delay
    setTimeout(() => {
      const reply: BuilderChatMessage = {
        id: `bc-${Date.now() + 1}`,
        role: 'assistant',
        content:
          "Got it! I've updated the activity based on your request. Take a look at the preview on the right to see how it looks. Anything else you'd like to adjust?",
      }
      setChatMessages((prev) => [...prev, reply])
      setSuggestions([
        'Looks good, finish up',
        'Add more content blocks',
        'Change the rubric',
      ])
    }, 1000)
  }

  function handleCreate() {
    // Simulate save — navigate to the first mock activity overview
    router.push('/activities/act-1/overview')
  }

  const canCreate = activityName.trim().length > 0

  return (
    <div className="flex h-full min-h-0">
      {/* ═══ Left panel: Builder ═══ */}
      <div className="flex-1 flex flex-col border-r border-border min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-3 sm:px-5 py-3 border-b border-border gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Link
              href="/activities"
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <IconArrowLeft className="size-4" stroke={1.75} />
            </Link>
            <Input
              value={activityName}
              onChange={(e) => setActivityName(e.target.value)}
              placeholder="Untitled Activity"
              className="border-none bg-transparent shadow-none text-sm font-semibold text-foreground h-auto py-1 px-2 focus-visible:ring-1"
            />
          </div>
          <Button
            size="sm"
            disabled={!canCreate}
            onClick={handleCreate}
            className="flex-shrink-0"
          >
            Create activity
          </Button>
        </div>

        {/* Build mode toggle */}
        <div className="px-3 sm:px-5 py-3 border-b border-border">
          <Tabs value={buildMode} onValueChange={(v) => setBuildMode(v as 'sparky' | 'manual')}>
            <TabsList className="w-full">
              <TabsTrigger value="sparky" className="flex-1 gap-1.5 text-xs sm:text-sm">
                <IconSparkles className="size-3.5" stroke={1.75} />
                <span className="hidden xs:inline">Build with</span> Sparky
              </TabsTrigger>
              <TabsTrigger value="manual" className="flex-1">
                Build manually
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content — mode-dependent */}
        {buildMode === 'sparky' ? (
          <BuilderSparkyChat
            messages={chatMessages}
            suggestions={suggestions}
            onSend={handleChatSend}
          />
        ) : (
          <BuilderManualPanels
            activePanel={activePanel}
            setActivePanel={setActivePanel}
            activityEmoji={activityEmoji}
            setActivityEmoji={setActivityEmoji}
            activityName={activityName}
            setActivityName={setActivityName}
            activitySummary={activitySummary}
            setActivitySummary={setActivitySummary}
            systemPrompt={systemPrompt}
            setSystemPrompt={setSystemPrompt}
            firstMessage={firstMessage}
            setFirstMessage={setFirstMessage}
            contentBlocks={contentBlocks}
            onAddBlock={handleAddBlock}
            onRemoveBlock={handleRemoveBlock}
            isGraded={isGraded}
            setIsGraded={setIsGraded}
            rubricEntries={rubricEntries}
            masteryThreshold={masteryThreshold}
            setMasteryThreshold={setMasteryThreshold}
            masteryRequired={masteryRequired}
            setMasteryRequired={setMasteryRequired}
            selectedClasses={selectedClasses}
            toggleClass={toggleClass}
            deadlines={deadlines}
            setDeadline={setDeadline}
          />
        )}
      </div>

      {/* ═══ Right panel: Session Preview ═══ */}
      <div className="w-96 flex-shrink-0 flex-col bg-secondary/30 hidden lg:flex">
        <SessionPreview
          activityName={activityName}
          activityEmoji={activityEmoji}
          firstMessage={firstMessage}
          contentBlocks={contentBlocks}
        />
      </div>
    </div>
  )
}
