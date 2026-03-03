'use client'

import Link from 'next/link'
import { IconPlus, IconMessageCircle } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { mockBrainstorms } from '@/common/mock-data'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'

function timeAgo(dateStr: string): string {
  const ms = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return `${Math.floor(days / 7)}w ago`
}

export default function BrainstormsPage() {
  const { role } = useRole()
  if (role !== 'teacher') return <StudentBlockedPage />
  return (
    <>
      <PageHeader title="Brainstorms" description="AI-powered conversations for lesson planning and creativity.">
        <Button size="sm">
          <IconPlus className="size-4" stroke={1.75} />
          New brainstorm
        </Button>
      </PageHeader>
      <ContentArea>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockBrainstorms.map((b) => (
            <Link key={b.id} href={`/brainstorms/${b.id}`} className="block no-underline">
              <Card variant="interactive">
                <h3 className="text-sm font-semibold text-foreground truncate">{b.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-normal">{b.preview}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <IconMessageCircle className="size-3.5" stroke={1.75} />
                    {b.messageCount}
                  </span>
                  <span>{timeAgo(b.updatedAt)}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </ContentArea>
    </>
  )
}
