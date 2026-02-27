'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { mockActivities } from '@/common/mock-data'

interface Props { activityId: string }

export default function ActivityEditClient({ activityId }: Props) {
  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]
  const [name, setName] = useState(activity.name)
  const [description, setDescription] = useState(activity.description)
  const [emoji, setEmoji] = useState(activity.emoji)

  return (
    <>
      <PageHeader
        title="Edit Activity"
        breadcrumbs={[
          { label: 'Activities', href: '/activities' },
          { label: activity.name, href: `/activities/${activity.id}/overview` },
          { label: 'Edit' },
        ]}
      />
      <ContentArea>
        <div className="max-w-lg space-y-6">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              className="w-14 h-14 text-3xl text-center border border-border rounded-xl bg-card outline-none focus:border-border-hover"
              maxLength={2}
            />
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Visibility</label>
            <select className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover">
              <option value="open">Open</option>
              <option value="unlisted">Unlisted</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Button>Save changes</Button>
            <Button variant="secondary" asChild>
              <Link href={`/activities/${activityId}/overview`}>Cancel</Link>
            </Button>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
