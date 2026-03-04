'use client'

import { useState, useMemo } from 'react'
import {
  IconSearch,
  IconUserPlus,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { MetricCard } from '@/client/components/cards/metric-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useRole } from '@/client/components/role-context'
import { EmptyState } from '@/client/components/empty-state'

/* ── Mock staff data ── */

interface StaffRow {
  id: string
  name: string
  role: 'teacher' | 'advisor'
  department: string
  activitiesCreated: number
  totalSessions: number
  lastActive: string
  initials: string
}

const staffMembers: StaffRow[] = [
  { id: 'staff-1', name: 'Max Medina', role: 'teacher', department: 'Science', activitiesCreated: 24, totalSessions: 892, lastActive: '2 hours ago', initials: 'MM' },
  { id: 'staff-2', name: 'Dr. Louise Grant', role: 'teacher', department: 'English', activitiesCreated: 18, totalSessions: 654, lastActive: '3 hours ago', initials: 'LG' },
  { id: 'staff-3', name: 'Ms. Rachel Kim', role: 'teacher', department: 'Math', activitiesCreated: 15, totalSessions: 543, lastActive: '1 day ago', initials: 'RK' },
  { id: 'staff-4', name: 'Mr. James Sawyer', role: 'teacher', department: 'Social Studies', activitiesCreated: 12, totalSessions: 421, lastActive: '5 hours ago', initials: 'JS' },
  { id: 'staff-5', name: 'Ms. Angela Torres', role: 'teacher', department: 'Science', activitiesCreated: 9, totalSessions: 312, lastActive: '1 day ago', initials: 'AT' },
  { id: 'staff-6', name: 'Ms. Janet Liu', role: 'advisor', department: 'Guidance', activitiesCreated: 3, totalSessions: 87, lastActive: '2 days ago', initials: 'JL' },
]

function RestrictedPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-sm">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
          <IconUserPlus className="size-5 text-muted-foreground" stroke={1.75} />
        </div>
        <p className="text-lg font-semibold text-foreground mb-2">Access restricted</p>
        <p className="text-sm text-muted-foreground">
          Only administrators can view staff and member management.
        </p>
      </div>
    </div>
  )
}

export default function StaffPage() {
  const { isAdmin, isNewUser } = useRole()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return staffMembers
    const q = search.toLowerCase()
    return staffMembers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q)
    )
  }, [search])

  if (!isAdmin) return <RestrictedPage />

  if (isNewUser) {
    return (
      <>
        <PageHeader
          title="Staff & Members"
          description="Manage teachers and staff at your school."
        >
          <Button size="sm">
            <IconUserPlus className="size-4" stroke={1.75} />
            Invite Teacher
          </Button>
        </PageHeader>
        <ContentArea>
          <EmptyState
            icon={<IconUserPlus className="size-5 text-muted-foreground" stroke={1.75} />}
            title="No teachers have joined yet"
            description="Invite your first teacher to get started. They'll be able to create classes, build activities, and begin using Sparky with their students."
            actions={[{ label: 'Invite Teacher', href: '/staff' }]}
          />
        </ContentArea>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Staff & Members"
        description={`${staffMembers.length} staff members at Chilton Preparatory.`}
      >
        <Button size="sm">
          <IconUserPlus className="size-4" stroke={1.75} />
          Invite Teacher
        </Button>
      </PageHeader>

      <ContentArea>
        {/* ── Search ── */}
        <div className="relative mb-6 sm:max-w-sm">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" stroke={1.75} />
          <Input
            placeholder="Search staff..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* ── Summary cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <MetricCard label="Total Staff" value={staffMembers.length} />
          <MetricCard label="Teachers" value={staffMembers.filter((s) => s.role === 'teacher').length} />
          <MetricCard label="Total Activities" value={staffMembers.reduce((sum, s) => sum + s.activitiesCreated, 0)} />
          <MetricCard label="Total Sessions" value={staffMembers.reduce((sum, s) => sum + s.totalSessions, 0).toLocaleString()} />
        </div>

        {/* ── Staff table ── */}
        <h2 className="text-section-header mb-3">All Staff</h2>
        <div className="rounded-xl border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="text-right">Activities</TableHead>
                <TableHead className="text-right">Sessions</TableHead>
                <TableHead>Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback className="text-[10px]">{staff.initials}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{staff.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={staff.role === 'teacher' ? 'default' : 'outline'} size="sm">
                      {staff.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{staff.department}</TableCell>
                  <TableCell className="text-right tabular-nums">{staff.activitiesCreated}</TableCell>
                  <TableCell className="text-right tabular-nums">{staff.totalSessions.toLocaleString()}</TableCell>
                  <TableCell className="text-muted-foreground">{staff.lastActive}</TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No staff members match &ldquo;{search}&rdquo;
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </ContentArea>
    </>
  )
}
