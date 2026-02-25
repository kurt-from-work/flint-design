/**
 * @migration SettingsMembersPage
 * @replaces Mantine members table and filter tabs
 * @changes
 *   - Mantine Table → shadcn Table (Table, TableHeader, TableBody, TableRow, TableHead, TableCell)
 *   - Mantine Tabs (role filter) → button-based filter with active state via cn()
 *   - Mantine Badge → shadcn Badge (variant mapped per role)
 *   - Mantine TextInput (search) → shadcn Input with lucide Search icon
 *   - Mantine Avatar → shadcn Avatar (AvatarImage + AvatarFallback)
 *   - Mantine Button → shadcn Button
 * @tokens
 *   - bg-secondary for active filter button
 *   - Badge variants: default (admin), secondary (teacher), outline (student/unassigned)
 */

'use client'

import { useState, useMemo } from 'react'
import { mockMembers } from '@/common/mock-data'
import type { MemberItem } from '@/common/types'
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
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { IconSearch, IconUserPlus } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

type RoleFilter = 'all' | MemberItem['role']

const ROLE_FILTERS: { value: RoleFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'admin', label: 'Admins' },
  { value: 'teacher', label: 'Teachers' },
  { value: 'student', label: 'Students' },
  { value: 'unassigned', label: 'Unassigned' },
]

function roleBadgeVariant(
  role: MemberItem['role']
): 'default' | 'secondary' | 'outline' {
  switch (role) {
    case 'admin':
      return 'default'
    case 'teacher':
      return 'secondary'
    default:
      return 'outline'
  }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function SettingsMembersPage() {
  const [activeFilter, setActiveFilter] = useState<RoleFilter>('all')
  const [search, setSearch] = useState('')

  const filteredMembers = useMemo(() => {
    let members = mockMembers

    if (activeFilter !== 'all') {
      members = members.filter((m) => m.role === activeFilter)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      members = members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q)
      )
    }

    return members
  }, [activeFilter, search])

  return (
    <div className="space-y-6">
      {/* Hero banner — matches My Activities style */}
      <div className="bg-gradient-to-r from-ui-violet/10 to-transparent px-6 py-6 md:px-8">
        <h1 className="text-2xl font-bold text-foreground font-display tracking-tight">
          Settings &amp; Members
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage workspace members, roles, and permissions.
        </p>
      </div>

      {/* Toolbar: filters + search + action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-6 md:px-8">
        {/* Role filter tabs */}
        <div className="flex flex-wrap gap-1">
          {ROLE_FILTERS.map((f) => (
            <Button
              key={f.value}
              variant={activeFilter === f.value ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveFilter(f.value)}
              className={cn(
                'text-xs',
                activeFilter === f.value && 'font-semibold'
              )}
            >
              {f.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative w-full max-w-xs">
            <IconSearch className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" stroke={1.75} />
            <Input
              placeholder="Search members..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Add members */}
          <Button size="sm">
            <IconUserPlus className="size-4" stroke={1.75} />
            <span className="hidden sm:inline">Add members</span>
          </Button>
        </div>
      </div>

      {/* Members table */}
      <div className="rounded-md border border-border mx-6 md:mx-8">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Email</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMembers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="h-24 text-center text-muted-foreground"
                >
                  No members found.
                </TableCell>
              </TableRow>
            ) : (
              filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        {member.avatar ? (
                          <AvatarImage
                            src={member.avatar}
                            alt={member.name}
                          />
                        ) : null}
                        <AvatarFallback>
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {member.name}
                        </p>
                        {/* Show email inline on mobile where column is hidden */}
                        <p className="truncate text-xs text-muted-foreground sm:hidden">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {member.email}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleBadgeVariant(member.role)}>
                      {member.role}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Member count */}
      <p className="text-xs text-muted-foreground px-6 md:px-8 pb-6">
        Showing {filteredMembers.length} of {mockMembers.length} members
      </p>
    </div>
  )
}
