'use client'

import Link from 'next/link'
import { IconUsers } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import type { FlintClass } from '@/common/types'

interface ClassCardProps {
  cls: FlintClass
  className?: string
}

export function ClassCard({ cls, className }: ClassCardProps) {
  return (
    <Link href={`/classes/${cls.id}`} className={cn('block no-underline', className)}>
      <Card variant="interactive">
        <div className="flex items-center gap-3">
          <span className="text-2xl flex-shrink-0 leading-none">{cls.emoji}</span>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground leading-tight truncate">
              {cls.name}
            </h3>
            {cls.grade && cls.subject && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {cls.grade} · {cls.subject}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <IconUsers className="size-3.5" stroke={1.75} />
            {cls.studentCount} students
          </span>
          {cls.teacher && (
            <span className="truncate">{cls.teacher}</span>
          )}
        </div>
      </Card>
    </Link>
  )
}
