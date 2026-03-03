'use client'

import { IconPlus, IconPin } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { RoleGate } from '@/client/components/role-gate'
import { mockBulletinPosts } from '@/common/mock-data'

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

export default function BulletinBoardPage() {
  const pinned = mockBulletinPosts.filter((p) => p.pinned)
  const unpinned = mockBulletinPosts.filter((p) => !p.pinned)

  return (
    <>
      <PageHeader title="Bulletin Board" description="School-wide announcements and updates.">
        <RoleGate allow={['teacher', 'admin']}>
          <Button>
            <IconPlus className="size-4" stroke={1.75} />
            New announcement
          </Button>
        </RoleGate>
      </PageHeader>
      <ContentArea>
        <div className="max-w-2xl space-y-4">
          {pinned.map((post) => (
            <Card key={post.id} className="border-border">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <IconPin className="size-3.5 text-muted-foreground" stroke={1.75} />
                    <span className="text-[0.625rem] font-semibold text-muted-foreground uppercase tracking-wider">Pinned</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                    <span className="font-medium">{post.author}</span>
                    <span>·</span>
                    <span>{timeAgo(post.createdAt)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {unpinned.map((post) => (
            <Card key={post.id} className="border-border">
              <h3 className="text-sm font-semibold text-foreground mb-1">{post.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{post.content}</p>
              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <span className="font-medium">{post.author}</span>
                <span>·</span>
                <span>{timeAgo(post.createdAt)}</span>
              </div>
            </Card>
          ))}
        </div>
      </ContentArea>
    </>
  )
}
