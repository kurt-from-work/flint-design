'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Check, Calendar, Users, Settings2 } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockActivities } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'

interface ClassShareConfig {
  classId: string
  selected: boolean
  dueDate: string
  allowLateSubmission: boolean
  differentiation: 'none' | 'simplified' | 'extended'
}

export default function ActivitySharePage() {
  const { isStudent } = useRole()
  const params = useParams()
  const router = useRouter()
  const activityId = params.id as string

  if (isStudent) return <StudentBlockedPage />
  const activity = mockActivities.find((a) => a.id === activityId) || mockActivities[0]

  const [classConfigs, setClassConfigs] = useState<ClassShareConfig[]>(
    mockClasses.map((cls) => ({
      classId: cls.id,
      selected: activity.classIds.includes(cls.id),
      dueDate: '',
      allowLateSubmission: true,
      differentiation: 'none',
    }))
  )

  const [expandedClass, setExpandedClass] = useState<string | null>(null)

  const toggleClass = (classId: string) => {
    setClassConfigs((prev) =>
      prev.map((c) => (c.classId === classId ? { ...c, selected: !c.selected } : c))
    )
  }

  const toggleExpand = (classId: string) => {
    setExpandedClass((prev) => (prev === classId ? null : classId))
  }

  const selectedCount = classConfigs.filter((c) => c.selected).length

  return (
    <>
      <PageHeader
        title={`Share: ${activity.title}`}
        breadcrumbs={[
          { label: 'Activities', href: '/activities' },
          { label: activity.title, href: `/activities/${activityId}` },
          { label: 'Share' },
        ]}
        actions={
          <button
            className={cn(
              'px-4 py-2.5 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors',
              selectedCount > 0
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-secondary text-muted-foreground pointer-events-none'
            )}
            disabled={selectedCount === 0}
            onClick={() => {
              toast.success(`Activity shared to ${selectedCount} ${selectedCount === 1 ? 'class' : 'classes'}`, {
                description: classConfigs.filter(c => c.selected).map(c => {
                  const cls = mockClasses.find(mc => mc.id === c.classId)
                  return cls?.name
                }).filter(Boolean).join(', '),
              })
              router.push(`/activities/${activityId}`)
            }}
          >
            Share to {selectedCount} {selectedCount === 1 ? 'class' : 'classes'}
          </button>
        }
      />
      <ContentArea>
        <div className="max-w-[680px]">
          {/* Instructions */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-foreground mb-1">Select classes to share with</h2>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Choose which classes will receive this activity. You can set different due dates
              and differentiation options per class.
            </p>
          </div>

          {/* Class list */}
          <div className="flex flex-col gap-3">
            {mockClasses.map((cls) => {
              const config = classConfigs.find((c) => c.classId === cls.id)!
              const isExpanded = expandedClass === cls.id

              return (
                <Card key={cls.id} className={cn('p-0 gap-0 transition-all', config.selected && 'border-primary/40')}>
                  {/* Class row */}
                  <div className="flex items-center gap-3 px-4 py-3">
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleClass(cls.id)}
                      className={cn(
                        'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all cursor-pointer',
                        config.selected
                          ? 'bg-primary border-primary text-primary-foreground'
                          : 'border-border bg-transparent hover:border-muted-foreground'
                      )}
                      role="checkbox"
                      aria-checked={config.selected}
                      aria-label={`Share with ${cls.name}`}
                    >
                      {config.selected && <Check className="size-3" />}
                    </button>

                    {/* Class info */}
                    <span className="text-sm w-[18px] text-center flex-shrink-0">{cls.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground">{cls.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="size-3" /> {cls.studentCount} students
                      </div>
                    </div>

                    {/* Settings toggle */}
                    {config.selected && (
                      <button
                        onClick={() => toggleExpand(cls.id)}
                        className={cn(
                          'w-7 h-7 rounded-md flex items-center justify-center border-none cursor-pointer transition-all',
                          isExpanded ? 'bg-primary/10 text-primary' : 'bg-transparent text-muted-foreground hover:bg-secondary'
                        )}
                        aria-label={`Configure ${cls.name}`}
                        aria-expanded={isExpanded}
                      >
                        <Settings2 className="size-4" />
                      </button>
                    )}
                  </div>

                  {/* Expanded settings */}
                  {config.selected && isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-border mt-0">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5">
                            <Calendar className="size-3" /> Due Date
                          </label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-muted-foreground mb-1.5">Differentiation</label>
                          <select className="w-full px-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground cursor-pointer">
                            <option value="none">None</option>
                            <option value="simplified">Simplified</option>
                            <option value="extended">Extended</option>
                          </select>
                        </div>
                      </div>
                      <label className="flex items-center gap-2 mt-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-border" />
                        <span className="text-xs text-muted-foreground">Allow late submissions</span>
                      </label>
                    </div>
                  )}
                </Card>
              )
            })}
          </div>
        </div>
      </ContentArea>
    </>
  )
}
