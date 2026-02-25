/**
 * @migration PublicLibraryPage
 * @replaces Same layout as SchoolLibraryPage with blue accent → public accent
 * @changes
 *   - Same template as SchoolLibraryPage
 *   - Uses mockPublicLibraryActivities instead of mockLibraryActivities
 *   - Different hero gradient color (blue/violet accent)
 * @tokens
 *   - bg-gradient-to-r from-ui-blue/10 for hero
 *   - All other tokens same as SchoolLibraryPage
 */

'use client'

import { useState } from 'react'
import { IconSearch, IconGlobe } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ContentArea } from '@/client/components/layout/content-area'
import { ActivityCard } from '@/client/components/cards/activity-card'
import { mockPublicLibraryActivities, searchCategories } from '@/common/mock-data'
import { cn } from '@/lib/utils'

export default function PublicLibraryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filtered = mockPublicLibraryActivities.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-ui-violet/10 to-transparent px-6 py-6 md:px-8">
        <div className="flex items-center gap-3 mb-2">
          <IconGlobe className="size-6 text-ui-violet" stroke={1.75} />
          <h1 className="text-2xl font-bold text-foreground font-display tracking-tight">
            Public Library
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Explore activities shared by the Flint community.
        </p>
      </div>

      <ContentArea className="py-5">
        {/* Search */}
        <div className="relative max-w-md mb-5">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" stroke={1.75} />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search the public library..."
            className="pl-10"
          />
        </div>

        {/* Subject pills */}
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
