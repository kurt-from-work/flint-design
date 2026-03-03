/**
 * @migration ActivityBuilderPage (Activity Settings / Builder)
 * @replaces Mantine AppShell.Aside + Mantine SegmentedControl + Mantine Paper + custom split layout
 * @changes
 *   - Mantine SegmentedControl → shadcn Tabs for "Build with Sparky" / "Build manually" toggle
 *   - Mantine AppShell.Aside → CSS flex split layout (chat + preview)
 *   - Mantine Paper → bg-card div for sections
 *   - Mantine Textarea → shadcn Textarea
 *   - Mantine Select → shadcn Select
 *   - Summer 2026: Multi-group assignment, per-group deadlines, mastery progression, preview-as-student
 * @tokens
 *   - bg-card / border-border for section cards
 *   - bg-secondary for toggle group background
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  IconArrowLeft,
  IconEye,
  IconDeviceFloppy,
  IconSparkles,
  IconUsers,
  IconCalendar,
  IconTargetArrow,
  IconInfoCircle,
  IconBell,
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChatMessage } from '@/client/components/chat/chat-message'
import { ChatBox } from '@/client/components/chat/chat-box'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockActivities } from '@/common/mock-data'
import { cn } from '@/lib/utils'

const teacherClasses = [
  { id: 'honors-chemistry-10', name: 'Honors Chemistry', emoji: '\u2697\uFE0F', students: 24 },
  { id: 'ap-chemistry-11', name: 'AP Chemistry', emoji: '\uD83E\uDDEA', students: 22 },
  { id: 'ap-chemistry-12', name: 'AP Chemistry (Senior)', emoji: '\uD83E\uDDEC', students: 18 },
  { id: 'biology-9', name: 'Biology', emoji: '\uD83C\uDF3F', students: 28 },
  { id: 'honors-biology-10', name: 'Honors Biology', emoji: '\uD83D\uDD2C', students: 26 },
]

const DEFAULT_SELECTED = [teacherClasses[0].id, teacherClasses[1].id]

export default function ActivityBuilderPage() {
  const { isStudent, isParent } = useRole()

  if (isStudent || isParent) {
    return <StudentBlockedPage />
  }

  const activity = mockActivities[0]
  const [buildMode, setBuildMode] = useState<'sparky' | 'manual'>('sparky')

  // Multi-group assignment
  const [selectedClasses, setSelectedClasses] = useState<string[]>(DEFAULT_SELECTED)

  // Per-group deadline overrides
  const [deadlines, setDeadlines] = useState<Record<string, string>>({})

  // Mastery progression
  const [masteryThreshold, setMasteryThreshold] = useState(75)
  const [masteryRequired, setMasteryRequired] = useState(false)

  function toggleClass(classId: string) {
    setSelectedClasses((prev) =>
      prev.includes(classId)
        ? prev.filter((id) => id !== classId)
        : [...prev, classId]
    )
  }

  function setDeadline(classId: string, value: string) {
    setDeadlines((prev) => ({ ...prev, [classId]: value }))
  }

  return (
    <div className="flex h-full min-h-0">
      {/* Left panel: Builder */}
      <div className="flex-1 flex flex-col border-r border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-3 sm:px-5 py-3 border-b border-border gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={`/activities/${activity.id}/overview`}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <IconArrowLeft className="size-4" stroke={1.75} />
            </Link>
            <span className="text-sm font-semibold text-foreground truncate">{activity.name}</span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" className="gap-1.5">
              <IconEye className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Preview as Student</span>
            </Button>
            <Button variant="secondary" size="sm" className="gap-1.5">
              <IconEye className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Preview</span>
            </Button>
            <Button size="sm" className="gap-1.5">
              <IconDeviceFloppy className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Save</span>
            </Button>
          </div>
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

        {/* Content */}
        {buildMode === 'sparky' ? (
          /* Sparky chat builder */
          <div className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              <ChatMessage
                role="assistant"
                content="I'll help you build this activity! Tell me what changes you'd like to make to the French Daily Routines Flashcards activity."
              />
              <ChatMessage
                role="user"
                content="Can you add a section about evening routines? I want to cover dinner vocabulary and bedtime phrases."
                avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face"
                name="Kurt Jeske"
              />
              <ChatMessage
                role="assistant"
                content="Great idea! I'll add an evening routines section. Here's what I'm thinking:\n\n1. Dinner vocabulary (le dîner, mettre la table, débarrasser)\n2. Evening activities (regarder la télé, lire un livre, se détendre)\n3. Bedtime phrases (se coucher, bonne nuit, faire de beaux rêves)\n\nShall I generate flashcards for these topics?"
              />
            </div>
            <div className="px-5 pb-4">
              <ChatBox placeholder="Tell Sparky what to change..." />
            </div>
          </div>
        ) : (
          /* Manual builder */
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {/* Existing fields */}
            <div className="space-y-2">
              <Label htmlFor="activity-name">Activity Name</Label>
              <Input id="activity-name" defaultValue={activity.name} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity-description">Description</Label>
              <Textarea
                id="activity-description"
                defaultValue={activity.description}
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity-visibility">Visibility</Label>
              <Select defaultValue={activity.visibility}>
                <SelectTrigger id="activity-visibility">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="unlisted">Unlisted</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="system-prompt">System Prompt</Label>
              <Textarea
                id="system-prompt"
                placeholder="Instructions for Sparky when interacting with students in this activity..."
                rows={6}
                className="resize-none font-mono text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label>First Message</Label>
              <Textarea
                placeholder="The first message students see when they start this activity..."
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Edit propagation notice */}
            <div className="flex items-start gap-2.5 bg-secondary/60 border border-border rounded-xl p-3">
              <IconInfoCircle className="size-4 text-muted-foreground flex-shrink-0 mt-0.5" stroke={1.75} />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Changes to activity content will apply to all assigned groups. Deadline and notification settings are per-group.
              </p>
            </div>

            {/* Multi-Group Assignment */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <IconUsers className="size-4 text-muted-foreground" stroke={1.75} />
                <Label className="text-sm font-semibold">Assign to Groups</Label>
              </div>

              {/* Confirmation summary */}
              {selectedClasses.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/40 rounded-lg px-3 py-2">
                  <IconUsers className="size-3.5" stroke={1.75} />
                  <span>
                    Assigning to <span className="font-semibold text-foreground">{selectedClasses.length} group{selectedClasses.length > 1 ? 's' : ''}</span>
                    {' · '}
                    <span className="font-semibold text-foreground">
                      {teacherClasses.filter(c => selectedClasses.includes(c.id)).reduce((sum, c) => sum + c.students, 0)} students
                    </span> total
                  </span>
                </div>
              )}

              <div className="space-y-2">
                {teacherClasses.map((cls) => {
                  const isSelected = selectedClasses.includes(cls.id)
                  return (
                    <div key={cls.id} className={cn(
                      'rounded-lg border px-3 py-2.5 transition-colors',
                      isSelected ? 'border-primary/30 bg-primary/5' : 'border-border'
                    )}>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleClass(cls.id)}
                        />
                        <span className="text-sm flex-1">
                          {cls.emoji} {cls.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {cls.students} students
                        </span>
                      </label>
                      {/* Per-group controls when selected */}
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

            {/* Per-Group Deadline Overrides */}
            {selectedClasses.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <IconCalendar className="size-4 text-muted-foreground" stroke={1.75} />
                  <Label className="text-sm font-semibold">Deadline Overrides</Label>
                </div>
                <p className="text-xs text-muted-foreground">
                  Leave blank for no deadline
                </p>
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

            {/* Mastery Progression */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <IconTargetArrow className="size-4 text-muted-foreground" stroke={1.75} />
                <Label className="text-sm font-semibold">Mastery Threshold</Label>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">
                    Students must reach <span className="font-semibold">{masteryThreshold}%</span> mastery to submit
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
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
                <div className="space-y-0.5">
                  <Label htmlFor="mastery-required" className="text-sm cursor-pointer">
                    {masteryRequired ? 'Required' : 'Optional'}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    When enabled, students can&apos;t submit until they reach the mastery threshold
                  </p>
                </div>
                <Switch
                  id="mastery-required"
                  checked={masteryRequired}
                  onCheckedChange={setMasteryRequired}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right panel: Preview */}
      <div className="w-96 flex-shrink-0 flex flex-col bg-secondary/30 hidden lg:flex">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Preview
          </p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
            alt="Sparky"
            width={48}
            height={48}
            className="rounded-full mb-3"
            unoptimized
          />
          <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-2.5 text-sm text-foreground mb-4 max-w-[280px]">
            {activity.chatPreview}
          </div>
          <p className="text-xs text-muted-foreground text-center">
            This is how students will see the activity
          </p>
        </div>
      </div>
    </div>
  )
}
