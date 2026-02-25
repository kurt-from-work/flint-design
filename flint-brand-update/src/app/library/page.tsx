/**
 * @migration SchoolLibraryPage
 * @replaces Mantine Container + Mantine Paper + Mantine SimpleGrid + Mantine Carousel (subject pills)
 * @changes
 *   - Mantine Container → ContentArea
 *   - Mantine SimpleGrid → CSS grid with responsive columns
 *   - Mantine Paper → hero banner with bg-gradient
 *   - Mantine Carousel → horizontal scrollable div with Embla or flex overflow-x-auto
 *   - Mantine Chip → shadcn Button variant="outline" with rounded-full for subject pills
 * @tokens
 *   - bg-gradient-to-r from-ui-blue/10 for hero (school library uses blue accent)
 *   - bg-card / border-border for activity cards
 */

'use client'

import { useState } from 'react'
import { IconSearch, IconLibrary } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ContentArea } from '@/client/components/layout/content-area'
import { ActivityCard } from '@/client/components/cards/activity-card'
import { mockLibraryActivities } from '@/common/mock-data'
import { searchCategories } from '@/common/mock-data'
import { cn } from '@/lib/utils'

export default function SchoolLibraryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = mockLibraryActivities.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-ui-blue/10 to-transparent px-6 py-6 md:px-8">
        <div className="flex items-center gap-3 mb-2">
          <IconLibrary className="size-6 text-ui-blue" stroke={1.75} />
          <h1 className="text-2xl font-bold text-foreground font-display tracking-tight">
            School Library
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Browse activities shared across your school workspace.
        </p>
      </div>

      <ContentArea className="py-5">
        {/* Search */}
        <div className="relative max-w-md mb-5">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" stroke={1.75} />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search the school library..."
            className="pl-10"
          />
        </div>

        {/* Subject pills carousel */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          <Button
            variant={activeCategory === null ? 'default' : 'outline'}
            size="sm"
            className="rounded-full text-xs flex-shrink-0"
            onClick={() => setActiveCategory(null)}
          >
            All
          </Button>
          {searchCategories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              className={cn('rounded-full text-xs flex-shrink-0')}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Activity grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </ContentArea>
    </div>
  )
}
