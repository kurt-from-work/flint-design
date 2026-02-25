'use client'

import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockClasses } from '@/common/constants'

export default function ClassGradebookPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const params = useParams()
  const classId = params.classId as string
  const cls = mockClasses.find((c) => c.id === classId) || mockClasses[0]

  // In a real app, this would redirect to the main gradebook with a pre-selected class.
  // For the prototype, we show the same view.
  return (
    <>
      <PageHeader
        title={`Gradebook — ${cls.name}`}
        breadcrumbs={[
          { label: 'Gradebook', href: '/gradebook' },
          { label: cls.name },
        ]}
      />
      <ContentArea fullWidth>
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <p className="text-sm text-muted-foreground">
            This view filters the main gradebook to show only <strong>{cls.name}</strong>.
            <br />
            <a href="/gradebook" className="text-primary no-underline hover:underline mt-2 inline-block">
              Open full gradebook →
            </a>
          </p>
        </div>
      </ContentArea>
    </>
  )
}
