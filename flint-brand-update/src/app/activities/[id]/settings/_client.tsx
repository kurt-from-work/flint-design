/**
 * @migration ActivityBuilderPage (Activity Settings / Builder)
 * @replaces Mantine AppShell.Aside + Mantine SegmentedControl + Mantine Paper + custom split layout
 * @changes
 *   - Mantine SegmentedControl → shadcn Tabs for "Build with Sparky" / "Build manually" toggle
 *   - Mantine AppShell.Aside → CSS flex split layout (chat + preview)
 *   - Mantine Paper → bg-card div for sections
 *   - Mantine Textarea → shadcn Textarea
 *   - Mantine Select → shadcn Select
 * @tokens
 *   - bg-card / border-border for section cards
 *   - bg-secondary for toggle group background
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { IconArrowLeft, IconEye, IconDeviceFloppy, IconSparkles } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChatMessage } from '@/client/components/chat/chat-message'
import { ChatBox } from '@/client/components/chat/chat-box'
import { mockActivities } from '@/common/mock-data'

export default function ActivityBuilderPage() {
  const activity = mockActivities[0]
  const [buildMode, setBuildMode] = useState<'sparky' | 'manual'>('sparky')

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
