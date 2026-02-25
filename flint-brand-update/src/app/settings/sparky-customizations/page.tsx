/**
 * @migration SettingsSparkyCustomizationsPage
 * @replaces Mantine Sparky customization controls
 * @changes
 *   - Mantine Textarea → shadcn Textarea
 *   - Mantine Switch → shadcn Switch
 *   - Mantine Text → Tailwind text utilities
 * @tokens
 *   - text-foreground / text-muted-foreground for headings / descriptions
 *   - border-border for section separation
 */

'use client'

import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export default function SettingsSparkyCustomizationsPage() {
  const [instructions, setInstructions] = useState('')
  const [sparkyEnabled, setSparkyEnabled] = useState(true)

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-6 py-8 md:px-8">
      {/* Section intro */}
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-foreground">
          Sparky customizations
        </h2>
        <p className="text-sm text-muted-foreground">
          Customize how Sparky behaves and responds within your workspace.
          Custom instructions apply to all Sparky interactions across
          activities and chats.
        </p>
      </div>

      <Separator />

      {/* Custom instructions */}
      <fieldset className="space-y-2">
        <Label htmlFor="custom-instructions">
          Custom instructions for Sparky
        </Label>
        <Textarea
          id="custom-instructions"
          placeholder="e.g. Always respond in a friendly, encouraging tone. Use examples relevant to middle school students. Avoid using complex jargon."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="min-h-32"
        />
        <p className="text-xs text-muted-foreground">
          These instructions are prepended to every Sparky conversation in your
          workspace. Use them to set tone, reading level, language preferences,
          or topic boundaries.
        </p>
      </fieldset>

      <Separator />

      {/* Enable Sparky for students */}
      <fieldset className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label htmlFor="sparky-students">Enable Sparky for students</Label>
            <p className="text-xs text-muted-foreground">
              When disabled, students will not be able to start new Sparky
              conversations. Existing conversations remain accessible but
              read-only.
            </p>
          </div>
          <Switch
            id="sparky-students"
            checked={sparkyEnabled}
            onCheckedChange={setSparkyEnabled}
          />
        </div>
      </fieldset>
    </div>
  )
}
