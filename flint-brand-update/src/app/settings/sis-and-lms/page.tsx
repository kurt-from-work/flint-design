/**
 * @migration SettingsSisAndLmsPage
 * @replaces Mantine SIS/LMS integration settings
 * @changes
 *   - Mantine Alert → shadcn Alert (AlertTitle + AlertDescription)
 *   - Mantine Button → shadcn Button
 *   - Mantine Text → Tailwind text utilities
 * @tokens
 *   - bg-card / border-border for Alert component
 *   - text-muted-foreground for empty state
 */

'use client'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { IconInfoCircle, IconLink, IconPlus } from '@tabler/icons-react'

export default function SettingsSisAndLmsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 px-6 py-8 md:px-8">
      {/* Info banner */}
      <Alert>
        <IconInfoCircle className="size-4" stroke={1.75} />
        <AlertTitle>SIS & LMS integrations</AlertTitle>
        <AlertDescription>
          Connect your Student Information System (SIS) or Learning Management
          System (LMS) to automatically sync rosters, grades, and assignments.
          Supported platforms include Google Classroom, Canvas, Clever, and
          ClassLink.
        </AlertDescription>
      </Alert>

      <Separator />

      {/* Empty state */}
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
          <IconLink className="size-5 text-muted-foreground" stroke={1.75} />
        </div>
        <h3 className="text-sm font-medium text-foreground">
          No integrations connected
        </h3>
        <p className="mt-1 max-w-sm text-center text-xs text-muted-foreground">
          Connect a SIS or LMS platform to automatically sync student rosters
          and streamline your workflow.
        </p>
        <Button className="mt-6" size="sm">
          <IconPlus className="size-4" stroke={1.75} />
          Add integration
        </Button>
      </div>
    </div>
  )
}
