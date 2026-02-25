'use client'

import Link from 'next/link'
import { Users } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { FlintClass } from '@/common/types'

interface ClassCardProps {
  cls: FlintClass
  className?: string
}

export function ClassCard({ cls, className }: ClassCardProps) {
  return (
    <Card className={cn('p-0 gap-0 overflow-hidden transition-all hover:border-muted-foreground hover:shadow-md', className)}>
      <Link href={`/classes/${cls.id}`} className="block no-underline">
        {/* Color banner */}
        <div className="h-16 relative" style={{ backgroundColor: cls.color }}>
          <span className="absolute bottom-2 left-4 text-2xl">{cls.emoji}</span>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-1">{cls.name}</h3>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="size-3" /> {cls.studentCount} students
            </span>
            {cls.grade && <span>{cls.grade} grade</span>}
            {cls.subject && <span>{cls.subject}</span>}
          </div>
          {cls.teacher && (
            <div className="text-xs text-muted-foreground mt-2">
              {cls.teacher}
            </div>
          )}
        </div>
      </Link>
    </Card>
  )
}
