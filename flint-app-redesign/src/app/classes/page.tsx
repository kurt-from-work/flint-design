'use client'

import Link from 'next/link'
import { Plus, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const classes = [
  { id: '11th-grade-physics', emoji: '⚛️', name: '11th Grade Physics', members: 24, activities: 6 },
  { id: 'ap-english', emoji: '📚', name: 'AP English', members: 18, activities: 12 },
  { id: 'algebra', emoji: '🔢', name: 'Algebra', members: 30, activities: 8 },
  { id: 'geometry', emoji: '📐', name: 'Geometry', members: 28, activities: 5 },
  { id: 'biology', emoji: '🧬', name: 'Biology 101', members: 22, activities: 9 },
  { id: 'world-history', emoji: '🌍', name: 'World History', members: 26, activities: 7 },
]

export default function ClassesPage() {
  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">Classes</h1>
        <Button>
          <Plus className="size-[18px]" />
          New class
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls) => (
          <Link key={cls.id} href={`/classes/${cls.id}`} className="no-underline">
            <Card className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
              <CardContent className="p-5">
                <div className="text-4xl mb-3">{cls.emoji}</div>
                <h3 className="text-base font-semibold text-foreground mb-2">{cls.name}</h3>
                <div className="flex items-center gap-4 text-[13px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="size-3.5" /> {cls.members} students
                  </span>
                  <span>{cls.activities} activities</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
