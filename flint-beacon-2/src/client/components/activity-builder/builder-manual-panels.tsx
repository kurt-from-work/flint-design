'use client'

import {
  IconInfoCircle,
  IconMessageChatbot,
  IconWorld,
  IconTargetArrow,
  IconUsers,
  IconBell,
  IconCalendar,
  IconPlus,
  IconTrash,
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ContentBlockCard } from './content-block'
import { AddBlockMenu } from './add-block-menu'
import { cn } from '@/lib/utils'
import type { ContentBlock, RubricEntry } from '@/common/types'

export type Panel = 'overview' | 'behavior' | 'language' | 'grading' | 'assignment'

const panels: { id: Panel; icon: typeof IconInfoCircle; label: string }[] = [
  { id: 'overview', icon: IconInfoCircle, label: 'Overview' },
  { id: 'behavior', icon: IconMessageChatbot, label: 'Behavior' },
  { id: 'language', icon: IconWorld, label: 'Language' },
  { id: 'grading', icon: IconTargetArrow, label: 'Grading' },
  { id: 'assignment', icon: IconUsers, label: 'Assignment' },
]

const teacherClasses = [
  { id: 'honors-chemistry-10', name: 'Honors Chemistry', emoji: '⚗️', students: 24 },
  { id: 'ap-chemistry-11', name: 'AP Chemistry', emoji: '🧪', students: 22 },
  { id: 'ap-chemistry-12', name: 'AP Chemistry (Senior)', emoji: '🧬', students: 18 },
  { id: 'biology-9', name: 'Biology', emoji: '🌿', students: 28 },
  { id: 'honors-biology-10', name: 'Honors Biology', emoji: '🔬', students: 26 },
]

interface BuilderManualPanelsProps {
  activePanel: Panel
  setActivePanel: (panel: Panel) => void
  // Overview
  activityEmoji: string
  setActivityEmoji: (v: string) => void
  activityName: string
  setActivityName: (v: string) => void
  activitySummary: string
  setActivitySummary: (v: string) => void
  // Behavior
  systemPrompt: string
  setSystemPrompt: (v: string) => void
  firstMessage: string
  setFirstMessage: (v: string) => void
  contentBlocks: ContentBlock[]
  onAddBlock: (type: ContentBlock['type']) => void
  onRemoveBlock: (id: string) => void
  // Grading
  isGraded: boolean
  setIsGraded: (v: boolean) => void
  rubricEntries: RubricEntry[]
  masteryThreshold: number
  setMasteryThreshold: (v: number) => void
  masteryRequired: boolean
  setMasteryRequired: (v: boolean) => void
  // Assignment
  selectedClasses: string[]
  toggleClass: (id: string) => void
  deadlines: Record<string, string>
  setDeadline: (classId: string, value: string) => void
}

export function BuilderManualPanels(props: BuilderManualPanelsProps) {
  const { activePanel, setActivePanel } = props

  return (
    <div className="flex-1 flex min-h-0">
      {/* Icon sidebar */}
      <div className="w-12 flex-shrink-0 border-r border-border flex flex-col items-center py-3 gap-1">
        {panels.map((p) => {
          const Icon = p.icon
          const isActive = activePanel === p.id
          return (
            <button
              key={p.id}
              onClick={() => setActivePanel(p.id)}
              title={p.label}
              className={cn(
                'w-9 h-9 rounded-lg flex items-center justify-center transition-colors border-none cursor-pointer',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              <Icon className="size-4" stroke={1.75} />
            </button>
          )
        })}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {/* Panel header */}
        <div className="flex items-center gap-2 pb-2 border-b border-border">
          {(() => {
            const p = panels.find((p) => p.id === activePanel)!
            const Icon = p.icon
            return (
              <>
                <Icon className="size-4 text-muted-foreground" stroke={1.75} />
                <h3 className="text-sm font-semibold text-foreground">{p.label}</h3>
              </>
            )
          })()}
        </div>

        {activePanel === 'overview' && <OverviewPanel {...props} />}
        {activePanel === 'behavior' && <BehaviorPanel {...props} />}
        {activePanel === 'language' && <LanguagePanel />}
        {activePanel === 'grading' && <GradingPanel {...props} />}
        {activePanel === 'assignment' && <AssignmentPanel {...props} />}
      </div>
    </div>
  )
}

/* ── Panels ─────────────────────────────────────────────────── */

function OverviewPanel({
  activityEmoji,
  setActivityEmoji,
  activityName,
  setActivityName,
  activitySummary,
  setActivitySummary,
}: BuilderManualPanelsProps) {
  return (
    <>
      <div className="flex gap-4">
        <div className="space-y-2 w-24">
          <Label>Emoji</Label>
          <Input
            value={activityEmoji}
            onChange={(e) => setActivityEmoji(e.target.value)}
            maxLength={2}
            className="text-center text-xl"
          />
        </div>
        <div className="space-y-2 flex-1">
          <Label>Activity Name *</Label>
          <Input
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
            placeholder="e.g. Acid-Base Titration Lab"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Summary *</Label>
        <Textarea
          value={activitySummary}
          onChange={(e) => setActivitySummary(e.target.value)}
          placeholder="Explain the activity to students..."
          rows={3}
          className="resize-none"
        />
      </div>
      <div className="space-y-2">
        <Label>Visibility</Label>
        <Select defaultValue="open">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="unlisted">Unlisted</SelectItem>
            <SelectItem value="private">Private</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </>
  )
}

function BehaviorPanel({
  systemPrompt,
  setSystemPrompt,
  firstMessage,
  setFirstMessage,
  contentBlocks,
  onAddBlock,
  onRemoveBlock,
}: BuilderManualPanelsProps) {
  return (
    <>
      <div className="space-y-2">
        <Label>Sparky&apos;s Role</Label>
        <Input defaultValue="Chemistry tutor" placeholder="e.g. Math tutor, Writing coach" />
      </div>
      <div className="space-y-2">
        <Label>Response Style</Label>
        <Select defaultValue="socratic">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="concise">Concise</SelectItem>
            <SelectItem value="detailed">Detailed</SelectItem>
            <SelectItem value="socratic">Socratic</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>System Prompt</Label>
        <Textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          placeholder="Instructions for Sparky when interacting with students..."
          rows={5}
          className="resize-none font-mono text-xs"
        />
      </div>
      <div className="space-y-2">
        <Label>First Message</Label>
        <Textarea
          value={firstMessage}
          onChange={(e) => setFirstMessage(e.target.value)}
          placeholder="The first message students see when they start this activity..."
          rows={3}
          className="resize-none"
        />
      </div>

      {/* Content blocks */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Content Blocks</Label>
          <AddBlockMenu onAdd={onAddBlock} />
        </div>
        {contentBlocks.length === 0 ? (
          <div className="border border-dashed border-border rounded-xl py-8 text-center">
            <p className="text-sm text-muted-foreground">No content blocks yet</p>
            <p className="text-xs text-muted-foreground mt-1">Add documents, code, whiteboards, or equations</p>
          </div>
        ) : (
          <div className="space-y-2">
            {contentBlocks.map((block) => (
              <ContentBlockCard key={block.id} block={block} onRemove={onRemoveBlock} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function LanguagePanel() {
  return (
    <>
      <div className="space-y-2">
        <Label>Primary Language</Label>
        <Select defaultValue="en-US">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en-US">English (US)</SelectItem>
            <SelectItem value="es">Spanish</SelectItem>
            <SelectItem value="fr">French</SelectItem>
            <SelectItem value="zh">Chinese (Mandarin)</SelectItem>
            <SelectItem value="ja">Japanese</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Voice</Label>
        <Select defaultValue="default">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="alloy">Alloy</SelectItem>
            <SelectItem value="echo">Echo</SelectItem>
            <SelectItem value="nova">Nova</SelectItem>
            <SelectItem value="shimmer">Shimmer</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-3">
        <Label>Input Method</Label>
        <div className="flex gap-3">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox defaultChecked />
            Text
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox />
            Voice
          </label>
        </div>
      </div>
      <div className="space-y-3">
        <Label>Output Method</Label>
        <div className="flex gap-3">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox defaultChecked />
            Text
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox />
            Voice
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox />
            Voice &amp; Text
          </label>
        </div>
      </div>
    </>
  )
}

function GradingPanel({
  isGraded,
  setIsGraded,
  rubricEntries,
  masteryThreshold,
  setMasteryThreshold,
  masteryRequired,
  setMasteryRequired,
}: BuilderManualPanelsProps) {
  return (
    <>
      <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
        <div className="space-y-0.5">
          <Label htmlFor="graded-toggle" className="text-sm cursor-pointer">
            Graded Activity
          </Label>
          <p className="text-xs text-muted-foreground">Enable auto-grading with rubric</p>
        </div>
        <Switch id="graded-toggle" checked={isGraded} onCheckedChange={setIsGraded} />
      </div>

      {isGraded && (
        <>
          {/* Rubric */}
          <div className="space-y-3">
            <Label>Grading Rubric</Label>
            <div className="space-y-2">
              {rubricEntries.map((entry) => (
                <div key={entry.id} className="border border-border rounded-lg px-3 py-2.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{entry.criterion}</span>
                    <span className="text-xs font-semibold text-muted-foreground">{entry.maxPoints} pts</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{entry.description}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="gap-1.5">
              <IconPlus className="size-3.5" stroke={1.75} />
              Add criterion
            </Button>
          </div>

          {/* Rubric visibility */}
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
            <div className="space-y-0.5">
              <Label className="text-sm">Show rubric to students</Label>
              <p className="text-xs text-muted-foreground">Students can see grading criteria</p>
            </div>
            <Switch defaultChecked />
          </div>

          {/* Mastery threshold */}
          <div className="space-y-3">
            <Label>Mastery Threshold</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">
                Students must reach <span className="font-semibold">{masteryThreshold}%</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={masteryThreshold}
              onChange={(e) => setMasteryThreshold(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
              <div className="space-y-0.5">
                <Label htmlFor="mastery-req" className="text-sm cursor-pointer">
                  {masteryRequired ? 'Required' : 'Optional'}
                </Label>
                <p className="text-xs text-muted-foreground">
                  Lock submission until threshold is reached
                </p>
              </div>
              <Switch
                id="mastery-req"
                checked={masteryRequired}
                onCheckedChange={setMasteryRequired}
              />
            </div>
          </div>
        </>
      )}
    </>
  )
}

function AssignmentPanel({
  selectedClasses,
  toggleClass,
  deadlines,
  setDeadline,
}: BuilderManualPanelsProps) {
  return (
    <>
      {/* Paused toggle */}
      <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
        <div className="space-y-0.5">
          <Label className="text-sm">Paused</Label>
          <p className="text-xs text-muted-foreground">Temporarily prevent new sessions</p>
        </div>
        <Switch />
      </div>

      {/* Time limit */}
      <div className="space-y-2">
        <Label>Session Time Limit (minutes)</Label>
        <Input type="number" placeholder="No limit" className="max-w-[160px]" />
      </div>

      {/* Group assignment */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Assign to Groups</Label>
        {selectedClasses.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/40 rounded-lg px-3 py-2">
            <IconUsers className="size-3.5" stroke={1.75} />
            <span>
              Assigning to <span className="font-semibold text-foreground">{selectedClasses.length} group{selectedClasses.length > 1 ? 's' : ''}</span>
              {' · '}
              <span className="font-semibold text-foreground">
                {teacherClasses.filter((c) => selectedClasses.includes(c.id)).reduce((sum, c) => sum + c.students, 0)} students
              </span>{' '}
              total
            </span>
          </div>
        )}
        <div className="space-y-2">
          {teacherClasses.map((cls) => {
            const isSelected = selectedClasses.includes(cls.id)
            return (
              <div
                key={cls.id}
                className={cn(
                  'rounded-lg border px-3 py-2.5 transition-colors',
                  isSelected ? 'border-primary/30 bg-primary/5' : 'border-border'
                )}
              >
                <label className="flex items-center gap-3 cursor-pointer">
                  <Checkbox checked={isSelected} onCheckedChange={() => toggleClass(cls.id)} />
                  <span className="text-sm flex-1">
                    {cls.emoji} {cls.name}
                  </span>
                  <span className="text-xs text-muted-foreground">{cls.students} students</span>
                </label>
                {isSelected && (
                  <div className="mt-2 ml-8 flex items-center gap-4 text-xs">
                    <label className="flex items-center gap-1.5 text-muted-foreground cursor-pointer">
                      <Checkbox defaultChecked className="h-3.5 w-3.5" />
                      <IconBell className="size-3" stroke={1.75} />
                      Notify students
                    </label>
                    <label className="flex items-center gap-1.5 text-muted-foreground cursor-pointer">
                      <Checkbox defaultChecked className="h-3.5 w-3.5" />
                      Required
                    </label>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Per-group deadlines */}
      {selectedClasses.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <IconCalendar className="size-4 text-muted-foreground" stroke={1.75} />
            <Label className="text-sm font-semibold">Deadline Overrides</Label>
          </div>
          <p className="text-xs text-muted-foreground">Leave blank for no deadline</p>
          <div className="space-y-2">
            {teacherClasses
              .filter((cls) => selectedClasses.includes(cls.id))
              .map((cls) => (
                <div key={cls.id} className="flex items-center gap-3">
                  <span className="text-sm min-w-[160px] truncate">
                    {cls.emoji} {cls.name}
                  </span>
                  <Input
                    type="date"
                    value={deadlines[cls.id] || ''}
                    onChange={(e) => setDeadline(cls.id, e.target.value)}
                    className="max-w-[180px] text-sm"
                  />
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  )
}
