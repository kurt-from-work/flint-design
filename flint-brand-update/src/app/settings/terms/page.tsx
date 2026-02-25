/**
 * @migration SettingsTermsPage
 * @replaces Mantine terms list/table
 * @changes
 *   - Mantine Table → shadcn Table (Table, TableHeader, TableBody, TableRow, TableHead, TableCell)
 *   - Mantine Badge → shadcn Badge (active = default variant, invisible = outline variant)
 *   - Mantine Button → shadcn Button
 *   - Mantine Text → Tailwind text utilities
 * @tokens
 *   - Badge default (green-tinted via className) for active status
 *   - Badge outline for invisible status
 *   - border-border for table wrapper
 */

'use client'

import { terms } from '@/common/constants'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { IconPlus, IconCheck, IconX } from '@tabler/icons-react'

export default function SettingsTermsPage() {
  return (
    <div className="space-y-6 px-6 py-8 md:px-8">
      {/* Header row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-foreground">Terms</h2>
          <p className="text-sm text-muted-foreground">
            Manage academic terms for your workspace. Active terms are visible
            to all workspace members.
          </p>
        </div>
        <Button size="sm">
          <IconPlus className="size-4" stroke={1.75} />
          Add term
        </Button>
      </div>

      {/* Terms table */}
      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration set</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {terms.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="h-24 text-center text-muted-foreground"
                >
                  No terms configured.
                </TableCell>
              </TableRow>
            ) : (
              terms.map((term) => (
                <TableRow key={term.id}>
                  <TableCell>
                    <span className="text-sm font-medium text-foreground">
                      {term.label}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        term.status === 'active' ? 'default' : 'outline'
                      }
                    >
                      {term.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {term.durationSet ? (
                      <div className="flex items-center gap-1.5 text-sm text-foreground">
                        <IconCheck className="size-4 text-green-600 dark:text-green-400" stroke={1.75} />
                        Yes
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <IconX className="size-4" stroke={1.75} />
                        No
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
