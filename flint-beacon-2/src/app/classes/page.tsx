'use client'

import { useState } from 'react'
import { IconSearch, IconPlus } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ClassCard } from '@/client/components/cards/class-card'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { useRole } from '@/client/components/role-context'
import { Button } from '@/components/ui/button'
import { mockClasses } from '@/common/constants'

export default function ClassesPage() {
  const { isAdmin, isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const [search, setSearch] = useState('')
  const filtered = mockClasses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <PageHeader
        title="All Classes"
        description={isAdmin ? 'All classes across the school.' : 'View and manage your classes.'}
      >
        <Button>
          <IconPlus className="size-4" stroke={1.75} />
          New class
        </Button>
      </PageHeader>
      <ContentArea>
        <div className="relative max-w-sm mb-6">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" stroke={1.75} />
          <input
            type="text"
            placeholder="Search classes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-2.5 pl-9 pr-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-border-hover placeholder:text-muted-foreground"
            aria-label="Search classes"
          />
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          {filtered.length} {filtered.length === 1 ? 'class' : 'classes'}
        </p>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((cls) => (
              <ClassCard key={cls.id} cls={cls} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-sm text-muted-foreground">No classes match your search.</p>
          </div>
        )}
      </ContentArea>
    </>
  )
}
