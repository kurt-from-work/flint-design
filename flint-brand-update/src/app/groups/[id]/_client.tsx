/**
 * @migration GroupDetailPage
 * @replaces Mantine Container + Mantine Tabs + Mantine SimpleGrid + Mantine Paper
 * @changes
 *   - Mantine Tabs → shadcn Tabs for Activities/Gradebook toggle
 *   - Mantine SimpleGrid → CSS grid with responsive columns
 *   - Mantine Paper → bg-card div for header section
 *   - Gradebook tab now shows a real score grid with color-coded cells
 * @tokens
 *   - bg-card / border-border for card surfaces
 *   - font-display for group name heading
 */

'use client'

import { IconUsers, IconSettings, IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ContentArea } from '@/client/components/layout/content-area'
import { ActivityCard } from '@/client/components/cards/activity-card'
import { mockGroups, mockGroupActivities, mockStudents, beaconActivities } from '@/common/mock-data'
import { mockClasses } from '@/common/constants'
import { useGradebook } from '@/client/components/gradebook-context'
import { getScoreColor } from '@/lib/score-utils'
import { cn } from '@/lib/utils'

export default function GroupDetailPage() {
  const group = mockGroups[0] // Using first group for demo

  return (
    <div>
      {/* Group header */}
      <div className="border-b border-border px-6 py-5 md:px-8">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-3xl flex-shrink-0">{group.emoji}</span>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-foreground font-display tracking-tight truncate">
                {group.name}
              </h1>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  <IconUsers className="size-3 mr-1" stroke={1.75} />
                  {group.memberCount} members
                </Badge>
                <Badge variant="outline" className="text-xs capitalize">
                  {group.visibility}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" className="gap-1.5">
              <IconSettings className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Settings</span>
            </Button>
            <Button size="sm" className="gap-1.5">
              <IconPlus className="size-3.5" stroke={1.75} />
              <span className="hidden sm:inline">Add activity</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs: Activities / Gradebook */}
      <ContentArea className="py-5">
        <Tabs defaultValue="activities">
          <TabsList className="mb-5">
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="gradebook">Gradebook</TabsTrigger>
          </TabsList>

          <TabsContent value="activities">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockGroupActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="gradebook">
            <GradebookSection />
          </TabsContent>
        </Tabs>
      </ContentArea>
    </div>
  )
}

/* ── Gradebook Section ── */
function GradebookSection() {
  const { getScore, getStudentAverage } = useGradebook()

  // Use Honors Chemistry as the demo class
  const classId = 'honors-chemistry-10'
  const cls = mockClasses.find((c) => c.id === classId)

  // Students in this class
  const classStudents = mockStudents
    .filter((s) => s.classIds.includes(classId))
    .sort((a, b) => a.name.localeCompare(b.name))

  // Activities for this class (active + completed only)
  const classActivities = beaconActivities
    .filter((a) => a.classIds.includes(classId) && (a.status === 'active' || a.status === 'completed'))
    .slice(0, 6) // Show up to 6 columns

  const activityIds = classActivities.map((a) => a.id)

  return (
    <div>
      {/* Score key legend */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <span className="font-medium">Score key:</span>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-ui-green/15" />
          <span>80-100%</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-ui-gold/15" />
          <span>60-79%</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-destructive/10" />
          <span>Below 60%</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-secondary" />
          <span>Missing</span>
        </div>
      </div>

      {/* Gradebook table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="text-left p-3 font-semibold text-foreground sticky left-0 bg-muted/50 z-10 min-w-[180px]">
                  Student
                </th>
                {classActivities.map((activity) => (
                  <th
                    key={activity.id}
                    className="text-center p-3 font-medium text-muted-foreground min-w-[100px]"
                  >
                    <div className="truncate max-w-[100px]" title={activity.title}>
                      {activity.title.length > 14 ? activity.title.slice(0, 14) + '...' : activity.title}
                    </div>
                    <div className="text-[10px] text-muted-foreground/70 font-normal mt-0.5">
                      {activity.subject}
                    </div>
                  </th>
                ))}
                <th className="text-center p-3 font-semibold text-foreground min-w-[80px] bg-muted/50 sticky right-0 z-10">
                  Avg
                </th>
              </tr>
            </thead>
            <tbody>
              {classStudents.map((student) => {
                const avg = getStudentAverage(student.id, activityIds)
                return (
                  <tr key={student.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-3 sticky left-0 bg-card z-10">
                      <div className="flex items-center gap-2.5">
                        {student.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3730A3] to-[#6366F1] text-white flex items-center justify-center text-[10px] font-semibold flex-shrink-0">
                            {student.initials}
                          </div>
                        )}
                        <span className="text-[13px] font-medium text-foreground whitespace-nowrap">{student.name}</span>
                      </div>
                    </td>
                    {classActivities.map((activity) => {
                      const score = getScore(student.id, activity.id)
                      return (
                        <td key={activity.id} className="p-3 text-center">
                          <span className={cn(
                            'inline-block min-w-[42px] px-2 py-1 rounded-md text-xs font-semibold',
                            getScoreColor(score)
                          )}>
                            {score !== null ? `${score}%` : '—'}
                          </span>
                        </td>
                      )
                    })}
                    <td className="p-3 text-center sticky right-0 bg-card z-10">
                      <span className={cn(
                        'inline-block min-w-[42px] px-2 py-1 rounded-md text-xs font-bold',
                        getScoreColor(avg)
                      )}>
                        {avg !== null ? `${avg}%` : '—'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Class info footer */}
      <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
        <span>{cls?.emoji} {cls?.name}</span>
        <span>·</span>
        <span>{classStudents.length} students</span>
        <span>·</span>
        <span>{classActivities.length} activities shown</span>
      </div>
    </div>
  )
}
