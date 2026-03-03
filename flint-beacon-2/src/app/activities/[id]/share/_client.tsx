'use client'

import { useState } from 'react'
import { IconCopy, IconCheck } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { mockActivities } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'

interface Props { activityId: string }

export default function ActivityShareClient({ activityId }: Props) {
  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]
  const [copied, setCopied] = useState(false)
  const [selectedClasses, setSelectedClasses] = useState<string[]>([])
  const shareUrl = `https://app.flint.com/activities/${activityId}`

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleClass = (id: string) => {
    setSelectedClasses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  return (
    <>
      <PageHeader
        title="Share Activity"
        breadcrumbs={[
          { label: 'Activities', href: '/activities' },
          { label: activity.name, href: `/activities/${activityId}/overview` },
          { label: 'Share' },
        ]}
      />
      <ContentArea>
        <div className="max-w-lg space-y-8">
          {/* Share link */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-2">Share link</h2>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 py-2.5 px-3 border border-border rounded-lg text-sm text-muted-foreground bg-secondary/50 outline-none"
              />
              <Button variant="secondary" onClick={handleCopy}>
                {copied ? (
                  <IconCheck className="size-4" stroke={1.75} />
                ) : (
                  <IconCopy className="size-4" stroke={1.75} />
                )}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Assign to classes */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-2">Assign to classes</h2>
            <div className="space-y-2">
              {mockClasses.slice(0, 7).map((cls) => (
                <label
                  key={cls.id}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-lg border border-border cursor-pointer hover:bg-secondary/30 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedClasses.includes(cls.id)}
                    onChange={() => toggleClass(cls.id)}
                    className="accent-foreground"
                  />
                  <span className="text-base">{cls.emoji}</span>
                  <span className="text-sm text-foreground">{cls.name}</span>
                  <span className="text-xs text-muted-foreground ml-auto">{cls.studentCount} students</span>
                </label>
              ))}
            </div>
          </div>

          <Button>
            Share with {selectedClasses.length} class{selectedClasses.length !== 1 ? 'es' : ''}
          </Button>
        </div>
      </ContentArea>
    </>
  )
}
