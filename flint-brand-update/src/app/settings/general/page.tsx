/**
 * @migration SettingsGeneralPage
 * @replaces Mantine form controls on the General settings page
 * @changes
 *   - Mantine TextInput → shadcn Input (+ Label)
 *   - Mantine Switch → shadcn Switch (dark-mode toggle via next-themes useTheme)
 *   - Mantine Select → shadcn Select (Trigger + Content + Item)
 *   - Mantine ColorSwatch → plain div with inline backgroundColor
 *   - Mantine Button → shadcn Button
 *   - Mantine Divider → shadcn Separator
 * @tokens
 *   - bg-card / border-border for section cards
 *   - text-foreground / text-muted-foreground for labels / descriptions
 */

'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { workspace } from '@/common/constants'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { IconUpload } from '@tabler/icons-react'

export default function SettingsGeneralPage() {
  const { theme, setTheme } = useTheme()
  const [schoolName, setSchoolName] = useState<string>(workspace.name)
  const [visibility, setVisibility] = useState<string>('open')

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-6 py-8 md:px-8">
      {/* School Name */}
      <fieldset className="space-y-2">
        <Label htmlFor="school-name">School name</Label>
        <Input
          id="school-name"
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          The display name for your school workspace.
        </p>
      </fieldset>

      <Separator />

      {/* School URL */}
      <fieldset className="space-y-2">
        <Label htmlFor="school-url">School URL</Label>
        <Input
          id="school-url"
          defaultValue="oceanschool.flintk12.com"
          readOnly
          className="text-muted-foreground"
        />
        <p className="text-xs text-muted-foreground">
          Your unique Flint workspace URL. Contact support to change it.
        </p>
      </fieldset>

      <Separator />

      {/* School Logo */}
      <fieldset className="space-y-2">
        <Label>School logo</Label>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-border bg-muted text-muted-foreground text-xs">
            Logo
          </div>
          <Button variant="outline" size="sm">
            <IconUpload className="size-4" stroke={1.75} />
            Upload
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Recommended size: 256 x 256px. PNG or SVG.
        </p>
      </fieldset>

      <Separator />

      {/* School Color */}
      <fieldset className="space-y-2">
        <Label>School color</Label>
        <div className="flex items-center gap-3">
          <div
            className="size-8 rounded-full border border-border"
            style={{ backgroundColor: workspace.color }}
          />
          <span className="text-sm text-muted-foreground">
            {workspace.color}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Brand color used across the workspace UI.
        </p>
      </fieldset>

      <Separator />

      {/* Visibility */}
      <fieldset className="space-y-2">
        <Label htmlFor="visibility">Visibility</Label>
        <Select value={visibility} onValueChange={setVisibility}>
          <SelectTrigger id="visibility" className="w-full max-w-xs">
            <SelectValue placeholder="Select visibility" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="private">Private</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Open workspaces allow anyone with the link to join. Private workspaces
          require an invitation.
        </p>
      </fieldset>

      <Separator />

      {/* Plan */}
      <fieldset className="space-y-2">
        <Label>Plan</Label>
        <div className="flex items-center gap-3">
          <span className="text-sm text-foreground">Free plan</span>
          <Button variant="outline" size="sm">
            Upgrade
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Upgrade for advanced analytics, custom branding, and priority support.
        </p>
      </fieldset>

      <Separator />

      {/* Creator */}
      <fieldset className="space-y-2">
        <Label>Creator</Label>
        <p className="text-sm text-foreground">Kurt Jeske</p>
        <p className="text-xs text-muted-foreground">
          The original creator of this workspace.
        </p>
      </fieldset>

      <Separator />

      {/* Dark Mode Toggle */}
      <fieldset className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label htmlFor="dark-mode">Dark mode</Label>
            <p className="text-xs text-muted-foreground">
              Enable dark theme across all pages.
            </p>
          </div>
          <Switch
            id="dark-mode"
            checked={theme === 'dark'}
            onCheckedChange={(checked) =>
              setTheme(checked ? 'dark' : 'light')
            }
          />
        </div>
      </fieldset>
    </div>
  )
}
