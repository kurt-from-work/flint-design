'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IconPlus,
  IconBook,
  IconStar,
  IconSearch,
  IconWorld,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockLibraries } from '@/common/mock-data'

/* ── Public library mock data ── */

const publicActivities = [
  {
    id: 'pub-1',
    title: 'Intro to Photosynthesis',
    subject: 'Biology',
    author: 'Sarah T.',
    school: 'Lincoln High',
    uses: 1240,
    description:
      'Interactive activity walking students through the photosynthesis process.',
  },
  {
    id: 'pub-2',
    title: 'Spanish Conversation Practice',
    subject: 'World Languages',
    author: 'Maria R.',
    school: 'Westview Academy',
    uses: 890,
    description:
      'Voice-based conversation practice for intermediate Spanish learners.',
  },
  {
    id: 'pub-3',
    title: 'Civil War Primary Sources',
    subject: 'History',
    author: 'James M.',
    school: 'Heritage Prep',
    uses: 675,
    description:
      'Analyze primary source documents from the American Civil War era.',
  },
  {
    id: 'pub-4',
    title: 'Quadratic Equations Deep Dive',
    subject: 'Math',
    author: 'Linda K.',
    school: 'Summit School',
    uses: 1520,
    description:
      'Step-by-step guided practice with quadratic equations and graphing.',
  },
  {
    id: 'pub-5',
    title: 'Creative Writing Workshop',
    subject: 'English',
    author: 'David P.',
    school: 'Ocean School',
    uses: 430,
    description:
      'AI-guided creative writing prompts with real-time feedback.',
  },
  {
    id: 'pub-6',
    title: 'Climate Change Data Analysis',
    subject: 'Science',
    author: 'Amy W.',
    school: 'Green Valley HS',
    uses: 780,
    description:
      'Students analyze real climate datasets and draw conclusions.',
  },
]

export default function LibrariesPage() {
  const { isStudent } = useRole()
  const [search, setSearch] = useState('')

  if (isStudent) return <StudentBlockedPage />

  return (
    <>
      <PageHeader
        title="Libraries"
        description="Curated collections of activities and resources."
      >
        <Button size="sm">
          <IconPlus className="size-4" stroke={1.75} />
          Create library
        </Button>
      </PageHeader>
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

          {/* ═══ School Library ═══ */}
          <TabsContent value="school">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {mockLibraries.map((lib) => (
                <Link
                  key={lib.id}
                  href={`/libraries/${lib.id}`}
                  className="block no-underline"
                >
                  <Card variant="interactive">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                        <IconBook
                          className="size-5 text-muted-foreground"
                          stroke={1.75}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-foreground truncate">
                          {lib.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {lib.subject}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-normal">
                      {lib.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{lib.activityCount} activities</span>
                      <span>&middot;</span>
                      <span>{lib.author}</span>
                      <span className="ml-auto flex items-center gap-1">
                        <IconStar className="size-3" stroke={1.75} />
                        {lib.popularity}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* ═══ Public Library ═══ */}
          <TabsContent value="public">
            {/* Search */}
            <div className="relative mt-4 mb-4">
              <IconSearch
                className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                stroke={1.75}
              />
              <input
                type="text"
                placeholder="Search public activities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-2.5 pl-10 pr-3 border border-border rounded-lg text-sm
                  text-foreground bg-card outline-none focus:border-border-hover
                  placeholder:text-muted-foreground"
                aria-label="Search public activities"
              />
            </div>

            {/* Activity grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {publicActivities
                .filter(
                  (a) =>
                    !search ||
                    a.title.toLowerCase().includes(search.toLowerCase()) ||
                    a.subject.toLowerCase().includes(search.toLowerCase())
                )
                .map((act) => (
                  <Card key={act.id} variant="interactive">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                        <IconWorld
                          className="size-5 text-muted-foreground"
                          stroke={1.75}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-foreground truncate">
                          {act.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {act.subject}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-normal mb-2">
                      {act.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {act.author} &middot; {act.school}
                      </span>
                      <Button size="sm" variant="outline">
                        Add to my activities
                      </Button>
                    </div>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </ContentArea>
    </>
  )
}
