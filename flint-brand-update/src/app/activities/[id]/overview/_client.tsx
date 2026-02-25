/**
 * @migration ActivityDetailPage (Activity Overview)
 * @replaces Mantine Container + Mantine Paper + Mantine Table + Mantine Badge + Mantine Tabs
 * @changes
 *   - Mantine Paper → bg-card div for sections
 *   - Mantine Table → shadcn Table
 *   - Mantine Badge → shadcn Badge for status indicators
 *   - "Needs attention" LIVE badge → Badge variant="destructive" with pulse animation
 * @tokens
 *   - bg-card / border-border for section cards
 *   - bg-ui-red/10 text-ui-red for "Needs attention" indicator
 *   - bg-ui-green/10 text-ui-green for "Active" status
 */

'use client'

import Link from 'next/link'
import { IconArrowLeft, IconSettings, IconChartBar, IconUsers, IconAlertCircle, IconExternalLink } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ContentArea } from '@/client/components/layout/content-area'
import { DashboardCard } from '@/client/components/cards/dashboard-card'
import { mockActivities } from '@/common/mock-data'

/* Mock session data */
const mockSessions = [
  { id: 's-1', student: 'Lulu Gao', startedAt: '2025-04-18T10:00:00Z', duration: '12m', messages: 8, status: 'completed' as const },
  { id: 's-2', student: 'James Park', startedAt: '2025-04-18T09:30:00Z', duration: '7m', messages: 5, status: 'active' as const },
  { id: 's-3', student: 'David Kim', startedAt: '2025-04-17T14:15:00Z', duration: '15m', messages: 12, status: 'completed' as const },
  { id: 's-4', student: 'Rachel Chen', startedAt: '2025-04-17T11:00:00Z', duration: '3m', messages: 2, status: 'needs_attention' as const },
  { id: 's-5', student: 'Maria Gonzalez', startedAt: '2025-04-16T16:30:00Z', duration: '9m', messages: 6, status: 'completed' as const },
]

export default function ActivityDetailPage() {
  const activity = mockActivities[0] // French Daily Routines Flashcards

  return (
    <div>
      {/* Header */}
      <div className="border-b border-border px-6 py-5 md:px-8">
        <div className="flex items-center gap-2 mb-3">
          <Link
            href="/activities"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconArrowLeft className="size-4" stroke={1.75} />
          </Link>
          <span className="text-xs text-muted-foreground">My Activities</span>
        </div>
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-3xl flex-shrink-0">{activity.emoji}</span>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-foreground tracking-tight truncate">
                {activity.name}
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                {activity.description}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/activities/${activity.id}/settings`} className="gap-1.5">
                <IconSettings className="size-3.5" stroke={1.75} />
                <span className="hidden sm:inline">Edit</span>
              </Link>
            </Button>
            <Button size="sm" className="gap-1.5">
              <IconExternalLink className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </div>

      <ContentArea className="py-5">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <DashboardCard
            title="Total Sessions"
            value={activity.sessionCount}
            icon={<IconUsers className="size-4" stroke={1.75} />}
          />
          <DashboardCard
            title="Active Now"
            value="3"
            icon={<IconChartBar className="size-4" stroke={1.75} />}
          />
          <DashboardCard
            title="Avg. Duration"
            value="9m 12s"
          />
          <DashboardCard
            title="Completion Rate"
            value="82%"
            trend={{ value: 5, label: 'vs last week' }}
          />
        </div>

        {/* Activity analysis */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Activity Analysis</h2>
            <Badge variant="outline" className="text-xs">
              AI-generated
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Students are performing well on vocabulary recognition but struggling with sentence construction.
            Consider adding more guided practice for forming complete sentences.
            Engagement is highest during the first 5 minutes, then drops significantly — shorter sessions with varied question types may help retention.
          </p>
        </div>

        {/* Needs attention alert */}
        <div className="bg-ui-red/5 border border-ui-red/20 rounded-xl p-4 mb-6 flex items-start gap-3">
          <IconAlertCircle className="size-5 text-ui-red flex-shrink-0 mt-0.5" stroke={1.75} />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-foreground">Needs attention</p>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ui-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ui-red" />
              </span>
              <span className="text-[10px] text-ui-red font-medium uppercase tracking-wider">LIVE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              1 student session may need your review — Rachel Chen appears to be off-topic.
            </p>
          </div>
        </div>

        {/* Sessions table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">Recent Sessions</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead className="hidden sm:table-cell">Started</TableHead>
                  <TableHead className="hidden sm:table-cell">Duration</TableHead>
                  <TableHead className="hidden md:table-cell">Messages</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium">
                      <div>
                        {session.student}
                        <p className="text-[10px] text-muted-foreground sm:hidden">
                          {session.duration} · {session.messages} msgs
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm hidden sm:table-cell">
                      {new Date(session.startedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{session.duration}</TableCell>
                    <TableCell className="hidden md:table-cell">{session.messages}</TableCell>
                    <TableCell>
                      {session.status === 'completed' && (
                        <Badge variant="secondary" className="text-xs bg-ui-green/10 text-ui-green border-0">
                          Completed
                        </Badge>
                      )}
                      {session.status === 'active' && (
                        <Badge variant="secondary" className="text-xs bg-ui-blue/10 text-ui-blue border-0">
                          Active
                        </Badge>
                      )}
                      {session.status === 'needs_attention' && (
                        <Badge variant="secondary" className="text-xs bg-ui-red/10 text-ui-red border-0">
                          Needs attention
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </ContentArea>
    </div>
  )
}
