'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconBook,
  IconWorld,
  IconSearch,
  IconSortDescending,
  IconMathSymbols,
  IconBook2,
  IconUsers,
  IconFlask,
  IconCode,
  IconLanguage,
  IconPalette,
  IconRun,
  IconPin,
  IconPlus,
  IconMessages,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import {
  mockSchoolLibraryActivities,
  mockPublicLibraryActivities,
} from '@/common/mock-data'
import type { Activity } from '@/common/types'

/* ── Subject filter config ── */

const subjectFilters = [
  { label: 'Math', icon: IconMathSymbols, color: 'bg-red-400' },
  { label: 'English', icon: IconBook2, color: 'bg-orange-400' },
  { label: 'Social Studies', icon: IconUsers, color: 'bg-pink-400' },
  { label: 'Science', icon: IconFlask, color: 'bg-green-500' },
  { label: 'Comp Sci', icon: IconCode, color: 'bg-blue-500' },
  { label: 'World Lang', icon: IconLanguage, color: 'bg-purple-500' },
  { label: 'Arts', icon: IconPalette, color: 'bg-teal-500' },
  { label: 'Physical Ed', icon: IconRun, color: 'bg-rose-400' },
] as const

/* ── Helpers ── */

function timeAgo(dateStr: string): string {
  const ms = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  const weeks = Math.floor(days / 7)
  if (weeks < 5) return `${weeks}w ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

function formatSessions(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`
  return String(n)
}

/* ── Library Activity Card ── */

function LibraryActivityCard({
  activity,
  showPin,
}: {
  activity: Activity
  showPin?: boolean
}) {
  return (
    <Card variant="interactive" className="flex flex-col gap-3">
      {/* Header: emoji + title + pin */}
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 leading-none mt-0.5">
          {activity.emoji}
        </span>
        <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-2 flex-1 min-w-0">
          {activity.name}
        </h3>
        {showPin && (
          <IconPin
            className="size-4 text-muted-foreground flex-shrink-0 mt-0.5"
            stroke={1.75}
          />
        )}
      </div>

      {/* Chat preview */}
      <div className="bg-secondary/50 rounded-lg px-3 py-2.5">
        <p className="text-xs text-muted-foreground line-clamp-4 leading-relaxed">
          {activity.chatPreview}
        </p>
      </div>

      {/* Footer: creator + sessions */}
      <div className="flex flex-col gap-1 mt-auto">
        <div className="flex items-center gap-2 min-w-0">
          {activity.creatorAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activity.creatorAvatar}
              alt={activity.creatorName}
              className="w-5 h-5 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[9px] font-semibold text-muted-foreground flex-shrink-0">
              {activity.creatorName
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
          )}
          <span className="text-xs text-muted-foreground truncate">
            {activity.creatorName} created {timeAgo(activity.createdAt)}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <IconMessages className="size-3.5" stroke={1.75} />
          <span>{formatSessions(activity.sessionCount)} sessions created</span>
        </div>
      </div>
    </Card>
  )
}

/* ── Publish CTA Card ── */

function PublishCTACard() {
  return (
    <Link href="/activities/new" className="block no-underline">
      <Card className="flex flex-col items-center justify-center gap-3 border-dashed min-h-[240px] hover:bg-secondary/30 transition-colors cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          <IconPlus className="size-6 text-muted-foreground" stroke={1.75} />
        </div>
        <span className="text-sm text-muted-foreground font-medium">
          Publish an activity
        </span>
      </Card>
    </Link>
  )
}

/* ── Shared Library Grid ── */

function LibraryGrid({
  activities,
  search,
  selectedSubject,
  showPin,
  showCTA,
}: {
  activities: Activity[]
  search: string
  selectedSubject: string | null
  showPin?: boolean
  showCTA?: boolean
}) {
  const filtered = activities.filter((a) => {
    const matchesSearch =
      !search ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      (a.subject && a.subject.toLowerCase().includes(search.toLowerCase()))
    const matchesSubject =
      !selectedSubject || a.subject === selectedSubject
    return matchesSearch && matchesSubject
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {showCTA && <PublishCTACard />}
      {filtered.map((act) => (
        <LibraryActivityCard
          key={act.id}
          activity={act}
          showPin={showPin}
        />
      ))}
    </div>
  )
}

/* ── Main Page ── */

export default function LibrariesPage() {
  const [search, setSearch] = useState('')
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  return (
    <>
      <PageHeader
        title="Libraries"
        description="Discover community-made activities in all subjects."
      />
      <ContentArea>
        <Tabs defaultValue="school">
          <TabsList>
            <TabsTrigger value="school" className="gap-1.5">
              <IconBook className="size-3.5" stroke={1.75} />
              School Library
            </TabsTrigger>
            <TabsTrigger value="public" className="gap-1.5">
              <IconWorld className="size-3.5" stroke={1.75} />
              Public Library
            </TabsTrigger>
          </TabsList>

          {/* ── Search bar ── */}
          <div className="flex items-center gap-3 mt-5">
            <div className="relative flex-1">
              <IconSearch
                className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                stroke={1.75}
              />
              <input
                type="text"
                placeholder="Search all activities in the library"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-2.5 pl-10 pr-3 border border-border rounded-lg text-sm
                  text-foreground bg-card outline-none focus:border-border-hover
                  placeholder:text-muted-foreground"
                aria-label="Search activities"
              />
            </div>
            <Button variant="outline" size="sm" className="gap-1.5 flex-shrink-0">
              Most popular
              <IconSortDescending className="size-3.5" stroke={1.75} />
            </Button>
          </div>

          {/* ── Subject filter chips ── */}
          <div className="flex items-center gap-6 mt-5 overflow-x-auto pb-1">
            {subjectFilters.map(({ label, icon: Icon, color }) => {
              const active = selectedSubject === label
              return (
                <button
                  key={label}
                  onClick={() =>
                    setSelectedSubject(active ? null : label)
                  }
                  className={cn(
                    'flex flex-col items-center gap-1.5 flex-shrink-0 transition-opacity cursor-pointer bg-transparent border-none p-0',
                    active
                      ? 'opacity-100'
                      : 'opacity-60 hover:opacity-100'
                  )}
                  aria-pressed={active}
                >
                  <div
                    className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center transition-transform',
                      color,
                      active && 'ring-2 ring-offset-2 ring-foreground/20 scale-105'
                    )}
                  >
                    <Icon className="size-5 text-white" stroke={1.75} />
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* ═══ School Library ═══ */}
          <TabsContent value="school" className="mt-5">
            <LibraryGrid
              activities={mockSchoolLibraryActivities}
              search={search}
              selectedSubject={selectedSubject}
              showPin
              showCTA
            />
          </TabsContent>

          {/* ═══ Public Library ═══ */}
          <TabsContent value="public" className="mt-5">
            <LibraryGrid
              activities={mockPublicLibraryActivities}
              search={search}
              selectedSubject={selectedSubject}
              showCTA
            />
          </TabsContent>
        </Tabs>
      </ContentArea>
    </>
  )
}
