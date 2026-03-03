'use client'

import { IconBook } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockLibraries } from '@/common/mock-data'

interface Props { libraryId: string }

const mockLibraryActivities = [
  { id: 'la-1', title: 'Introduction to Chemical Bonding', type: 'Quiz', difficulty: 'Medium' },
  { id: 'la-2', title: 'Periodic Table Exploration', type: 'Interactive', difficulty: 'Easy' },
  { id: 'la-3', title: 'Stoichiometry Practice Set', type: 'Problem Set', difficulty: 'Hard' },
  { id: 'la-4', title: 'Lab Safety Assessment', type: 'Assessment', difficulty: 'Easy' },
  { id: 'la-5', title: 'Molecular Geometry Models', type: 'Interactive', difficulty: 'Medium' },
]

export default function LibraryDetailClient({ libraryId }: Props) {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const library = mockLibraries.find((l) => l.id === libraryId) || mockLibraries[0]

  return (
    <>
      <PageHeader
        title={library.title}
        description={`${library.subject} · ${library.activityCount} activities · by ${library.author}`}
        breadcrumbs={[
          { label: 'Libraries', href: '/libraries' },
          { label: library.title },
        ]}
      />
      <ContentArea>
        <div className="max-w-2xl space-y-2">
          {mockLibraryActivities.map((act) => (
            <div key={act.id} className="flex items-center justify-between py-3 px-4 rounded-xl border border-border hover:border-border-hover transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <IconBook className="size-4 text-muted-foreground" stroke={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{act.title}</p>
                  <p className="text-xs text-muted-foreground">{act.type} · {act.difficulty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ContentArea>
    </>
  )
}
