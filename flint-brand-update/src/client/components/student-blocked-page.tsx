'use client'

import Link from 'next/link'
import { IconLock } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'

/**
 * Shown when a student navigates to a page they don't have access to.
 * Drop this at the top of any restricted route:
 *   if (isStudent) return <StudentBlockedPage />
 */
export function StudentBlockedPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-sm">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
          <IconLock className="size-5 text-muted-foreground" stroke={1.75} />
        </div>
        <p className="text-lg font-semibold text-foreground mb-2">
          You don&apos;t have access to this page
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          Return to your dashboard to find your work, classes, and more.
        </p>
        <Button variant="secondary" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
