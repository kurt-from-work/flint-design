'use client'

import { useParams } from 'next/navigation'
import { Star, Plus, BookOpen } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'

const mockLibrary = {
  id: 'lib-1',
  title: 'Exploring the Solar System',
  subject: 'Science',
  description: 'Interactive activity for students to learn about planets, orbits, and space exploration. Includes quizzes, interactive simulations, and collaborative projects.',
  activityCount: 12,
  author: 'Flint Team',
  popularity: 94,
  activities: [
    { id: 'la-1', title: 'The Inner Planets', type: 'Quiz' },
    { id: 'la-2', title: 'Outer Gas Giants', type: 'Reading' },
    { id: 'la-3', title: 'Planetary Orbits Simulation', type: 'Interactive' },
    { id: 'la-4', title: 'Design a Space Mission', type: 'Project' },
    { id: 'la-5', title: 'Solar System Scale Model', type: 'Lab' },
    { id: 'la-6', title: 'Moon Phases Journal', type: 'Journal' },
  ],
}

export default function LibraryDetailPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const params = useParams()

  return (
    <>
      <PageHeader
        title={mockLibrary.title}
        breadcrumbs={[
          { label: 'Libraries', href: '/libraries' },
          { label: mockLibrary.title },
        ]}
        actions={
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            Add all to my activities
          </button>
        }
      />
      <ContentArea>
        {/* Library info */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-border">
          <Badge variant="secondary">{mockLibrary.subject}</Badge>
          <span className="text-sm text-muted-foreground">{mockLibrary.activityCount} activities</span>
          <span className="text-sm text-muted-foreground">by {mockLibrary.author}</span>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="size-3.5 fill-current text-ui-orange" /> {mockLibrary.popularity}% popularity
          </span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-2xl">
          {mockLibrary.description}
        </p>

        {/* Activities in this library */}
        <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3.5">
          Activities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockLibrary.activities.map((act) => (
            <Card key={act.id} className="p-4 gap-3 cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-muted-foreground" />
                <Badge variant="outline" className="text-[11px]">{act.type}</Badge>
              </div>
              <h3 className="text-sm font-semibold text-foreground">{act.title}</h3>
              <button className="text-xs font-medium text-primary bg-transparent border-none cursor-pointer p-0 text-left hover:underline">
                Preview →
              </button>
            </Card>
          ))}
        </div>
      </ContentArea>
    </>
  )
}
