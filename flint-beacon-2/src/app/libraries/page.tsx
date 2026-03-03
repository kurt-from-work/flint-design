'use client'

import Link from 'next/link'
import { IconPlus, IconBook, IconStar } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { mockLibraries } from '@/common/mock-data'

export default function LibrariesPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  return (
    <>
      <PageHeader title="Libraries" description="Curated collections of activities and resources.">
        <Button size="sm">
          <IconPlus className="size-4" stroke={1.75} />
          Create library
        </Button>
      </PageHeader>
      <ContentArea>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockLibraries.map((lib) => (
            <Link key={lib.id} href={`/libraries/${lib.id}`} className="block no-underline">
              <Card variant="interactive">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <IconBook className="size-5 text-muted-foreground" stroke={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-foreground truncate">{lib.title}</h3>
                    <p className="text-xs text-muted-foreground">{lib.subject}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-normal">{lib.description}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{lib.activityCount} activities</span>
                  <span>·</span>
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
      </ContentArea>
    </>
  )
}
