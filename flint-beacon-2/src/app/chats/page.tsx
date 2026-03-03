'use client'

import { useState } from 'react'
import Link from 'next/link'
import { IconPlus, IconMessageCircle, IconSearch, IconAdjustmentsHorizontal } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { EmptyState } from '@/client/components/empty-state'

const mockConversations = [
  { id: 'bs-1', title: 'AP Chemistry Lesson Plan — Unit 5', preview: 'Created a detailed lesson plan covering electrochemistry concepts with lab activities...', messageCount: 24, updatedAt: '2 hours ago', emoji: '\u2697\uFE0F' },
  { id: 'bs-2', title: 'Grading Rubric for Lab Reports', preview: 'Developed a comprehensive rubric with criteria for hypothesis, methodology, analysis...', messageCount: 18, updatedAt: '5 hours ago', emoji: '\uD83D\uDCCB' },
  { id: 'bs-3', title: 'Parent Email Templates', preview: 'Drafted email templates for mid-semester progress reports and parent-teacher conferences...', messageCount: 12, updatedAt: '1 day ago', emoji: '\uD83D\uDC8C' },
  { id: 'bs-4', title: 'Biology Exam Review Questions', preview: 'Generated review questions covering cell division, genetics, and ecology for the midterm...', messageCount: 31, updatedAt: '1 day ago', emoji: '\uD83E\uDDEC' },
  { id: 'bs-5', title: 'Differentiated Worksheet — Stoichiometry', preview: 'Created three levels of stoichiometry worksheets for advanced, on-level, and remedial groups...', messageCount: 15, updatedAt: '2 days ago', emoji: '\uD83D\uDCDD' },
  { id: 'bs-6', title: 'Science Fair Judging Criteria', preview: 'Outlined judging rubric and scoring guidelines for the upcoming spring science fair...', messageCount: 8, updatedAt: '3 days ago', emoji: '\uD83D\uDD2C' },
]

export default function BrainstormsPage() {
  const { role, isNewUser } = useRole()
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'messages'>('recent')

  if (role !== 'teacher') return <StudentBlockedPage />

  if (isNewUser) {
    return (
      <>
        <PageHeader title="Brainstorms" description="AI-powered conversations for lesson planning, grading, and creativity.">
          <Button size="sm" onClick={() => window.dispatchEvent(new Event('open-sparky'))}>
            <IconPlus className="size-4" stroke={1.75} />
            New brainstorm
          </Button>
        </PageHeader>
        <ContentArea>
          <EmptyState
            icon={<IconMessageCircle className="size-5 text-muted-foreground" stroke={1.75} />}
            title="Start your first brainstorm"
            description="Sparky can help you plan lessons, create rubrics, draft parent emails, generate review questions, and more. Start a brainstorm to explore what's possible."
            actions={[{ label: 'New Brainstorm', href: '/chats' }]}
          />
        </ContentArea>
      </>
    )
  }

  const filtered = mockConversations
    .filter(
      (c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.preview.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'messages') return b.messageCount - a.messageCount
      return 0 // 'recent' — already in order from mock data
    })

  return (
    <>
      <PageHeader title="Brainstorms" description="AI-powered conversations for lesson planning, grading, and creativity.">
        <Button size="sm" onClick={() => window.dispatchEvent(new Event('open-sparky'))}>
          <IconPlus className="size-4" stroke={1.75} />
          New brainstorm
        </Button>
      </PageHeader>
      <ContentArea>
        <div className="flex flex-wrap items-center gap-2 p-2 bg-card border border-border rounded-lg mb-4">
          <div className="relative flex-1 min-w-0 sm:min-w-[200px]">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" stroke={1.75} />
            <input
              type="text"
              placeholder="Search brainstorms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-2 pl-9 pr-3 border-none rounded-md text-sm text-foreground bg-transparent outline-none placeholder:text-muted-foreground"
              aria-label="Search brainstorms"
            />
          </div>
          <div className="hidden sm:block h-6 w-px bg-border" />
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as 'recent' | 'title' | 'messages')}>
            <SelectTrigger className="w-auto sm:w-[140px] h-9 border-none bg-transparent shadow-none">
              <IconAdjustmentsHorizontal className="size-3.5 mr-1.5 text-muted-foreground" stroke={1.75} />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most recent</SelectItem>
              <SelectItem value="title">Title A–Z</SelectItem>
              <SelectItem value="messages">Most messages</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((conv) => (
            <Link key={conv.id} href={`/brainstorms/${conv.id}`} className="block no-underline">
              <Card variant="interactive">
                <div className="flex items-center gap-2">
                  <span className="text-lg flex-shrink-0">{conv.emoji}</span>
                  <h3 className="text-sm font-semibold text-foreground truncate">{conv.title}</h3>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-normal">{conv.preview}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <IconMessageCircle className="size-3.5" stroke={1.75} />
                    {conv.messageCount}
                  </span>
                  <span>{conv.updatedAt}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </ContentArea>
    </>
  )
}
