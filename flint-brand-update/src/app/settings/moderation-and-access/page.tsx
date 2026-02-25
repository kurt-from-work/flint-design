/**
 * @migration SettingsModerationAndAccessPage
 * @replaces Mantine moderation and IP access controls
 * @changes
 *   - Mantine Textarea → shadcn Textarea
 *   - Mantine Checkbox → shadcn Checkbox (+ Label for each filter)
 *   - Mantine TextInput → shadcn Input (IP address fields)
 *   - Mantine Text / Title → Tailwind text utilities
 *   - Mantine Divider → shadcn Separator
 * @tokens
 *   - text-foreground / text-muted-foreground for headings / descriptions
 *   - border-border for section cards
 */

'use client'

import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface ContentFilter {
  id: string
  label: string
  description: string
}

const CONTENT_FILTERS: ContentFilter[] = [
  {
    id: 'profanity',
    label: 'Profanity',
    description: 'Block profane language in student responses and chats.',
  },
  {
    id: 'violence',
    label: 'Violence',
    description: 'Filter content depicting or promoting violence.',
  },
  {
    id: 'hate-speech',
    label: 'Hate speech',
    description: 'Block discriminatory or hateful language.',
  },
  {
    id: 'self-harm',
    label: 'Self-harm',
    description: 'Filter content related to self-harm or suicidal ideation.',
  },
  {
    id: 'sexual-content',
    label: 'Sexual content',
    description: 'Block sexually explicit or suggestive material.',
  },
]

export default function SettingsModerationAndAccessPage() {
  const [blockedTopics, setBlockedTopics] = useState('')
  const [enabledFilters, setEnabledFilters] = useState<Set<string>>(
    new Set(['profanity', 'violence', 'hate-speech', 'self-harm', 'sexual-content'])
  )
  const [ipStart, setIpStart] = useState('')
  const [ipEnd, setIpEnd] = useState('')

  function toggleFilter(filterId: string) {
    setEnabledFilters((prev) => {
      const next = new Set(prev)
      if (next.has(filterId)) {
        next.delete(filterId)
      } else {
        next.add(filterId)
      }
      return next
    })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-6 py-8 md:px-8">
      {/* Section intro */}
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-foreground">
          Moderation and access
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure content moderation filters and network access restrictions
          for your workspace.
        </p>
      </div>

      <Separator />

      {/* Blocked topics */}
      <fieldset className="space-y-2">
        <Label htmlFor="blocked-topics">Blocked topics</Label>
        <Textarea
          id="blocked-topics"
          placeholder="Enter topics to block, one per line (e.g. weapons, drugs, gambling)..."
          value={blockedTopics}
          onChange={(e) => setBlockedTopics(e.target.value)}
          className="min-h-28"
        />
        <p className="text-xs text-muted-foreground">
          Sparky will refuse to discuss these topics in any conversation. Enter
          one topic per line.
        </p>
      </fieldset>

      <Separator />

      {/* Content filters */}
      <fieldset className="space-y-4">
        <div className="space-y-1">
          <Label>Content filters</Label>
          <p className="text-xs text-muted-foreground">
            Enable or disable automatic content filtering categories. Enabled
            filters will flag and block matching content in real time.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CONTENT_FILTERS.map((filter) => (
            <label
              key={filter.id}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
            >
              <Checkbox
                checked={enabledFilters.has(filter.id)}
                onCheckedChange={() => toggleFilter(filter.id)}
                className="mt-0.5"
              />
              <div className="space-y-0.5">
                <span className="text-sm font-medium text-foreground">
                  {filter.label}
                </span>
                <p className="text-xs text-muted-foreground">
                  {filter.description}
                </p>
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      <Separator />

      {/* IP Address Restrictions */}
      <fieldset className="space-y-4">
        <div className="space-y-1">
          <Label>IP address restrictions</Label>
          <p className="text-xs text-muted-foreground">
            Restrict workspace access to specific IP address ranges. Leave empty
            to allow access from any location.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="ip-start" className="text-xs">
              Start IP
            </Label>
            <Input
              id="ip-start"
              placeholder="e.g. 192.168.1.0"
              value={ipStart}
              onChange={(e) => setIpStart(e.target.value)}
            />
          </div>
          <span className="hidden text-sm text-muted-foreground sm:block sm:pb-2">
            to
          </span>
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="ip-end" className="text-xs">
              End IP
            </Label>
            <Input
              id="ip-end"
              placeholder="e.g. 192.168.1.255"
              value={ipEnd}
              onChange={(e) => setIpEnd(e.target.value)}
            />
          </div>
        </div>
      </fieldset>
    </div>
  )
}
