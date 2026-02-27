/**
 * v2 Activity Overview — Metric cards, sessions table, status badges
 */

'use client'

import Link from 'next/link'
import { IconArrowLeft, IconSettings, IconUsers, IconAlertCircle, IconExternalLink } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ContentArea } from '@/client/components/layout/content-area'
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
  const activity = mockActivities[0]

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
            <Button variant="secondary" size="sm" asChild>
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

      <ContentArea className="py-5 animate-fade-up">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Total Sessions</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">{activity.sessionCount}</p>
          </Card>
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Active Now</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">3</p>
          </Card>
          <Card>
            <p className="text-xs text-muted-foreground font-medium">Avg. Duration</p>
            <p className="text-3xl font-bold text-foreground tracking-tight">9m 12s</p>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-medium">Completion Rate</p>
              <span className="text-xs text-status-green font-medium">+5%</span>
            </div>
            <p className="text-3xl font-bold text-foreground tracking-tight">82%</p>
          </Card>
        </div>

        {/* Activity analysis */}
        <Card className="mb-5">
          <div className="flex items-center justify-between">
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
        </Card>

        {/* Needs attention alert */}
        <div className="bg-status-red/5 border border-status-red/20 rounded-xl p-4 mb-5 flex items-start gap-3">
          <IconAlertCircle className="size-5 text-status-red flex-shrink-0 mt-0.5" stroke={1.75} />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-foreground">Needs attention</p>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status-red" />
              </span>
              <span className="text-[0.625rem] text-status-red font-medium uppercase tracking-wider">LIVE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              1 student session may need your review — Rachel Chen appears to be off-topic.
            </p>
          </div>
        </div>

        {/* Sessions table */}
        <Card className="p-0 gap-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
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
                        <p className="text-[0.625rem] text-muted-foreground sm:hidden">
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
                        <Badge variant="success">
                          Completed
                        </Badge>
                      )}
                      {session.status === 'active' && (
                        <Badge variant="warning">
                          Active
                        </Badge>
                      )}
                      {session.status === 'needs_attention' && (
                        <Badge variant="danger">
                          Needs attention
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </ContentArea>
    </div>
  )
}
