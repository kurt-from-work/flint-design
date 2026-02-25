'use client'

import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ClassCard } from '@/client/components/cards/class-card'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { mockClasses } from '@/common/constants'

export default function ClassesPage() {
  const { isAdmin, isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />
  const [searchValue, setSearchValue] = useState('')

  const filtered = mockClasses.filter((cls) =>
    cls.name.toLowerCase().includes(searchValue.toLowerCase())
  )

  return (
    <>
      <PageHeader
        title="All Classes"
        subtitle={isAdmin ? 'All classes across the school.' : 'View and manage your classes.'}
        actions={
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            New class
          </button>
        }
      />
      <ContentArea>
        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search classes..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
            aria-label="Search classes"
          />
        </div>

        {/* Results count */}
        <div className="text-xs text-muted-foreground mb-4">
          {filtered.length} {filtered.length === 1 ? 'class' : 'classes'}
        </div>

        {/* Classes Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((cls) => (
              <ClassCard key={cls.id} cls={cls} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground text-sm">
              No classes match your search.
            </p>
          </div>
        )}
      </ContentArea>
    </>
  )
}
