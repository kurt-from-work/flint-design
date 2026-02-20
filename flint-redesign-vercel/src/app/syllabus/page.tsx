'use client'

import { Plus, BookOpen, FileText, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Syllabus {
  id: string
  title: string
  description: string
  icon: typeof BookOpen
  color: string
  iconColor: string
  completedUnits: number
  totalUnits: number
  lastUpdated: string
}

const syllabi: Syllabus[] = [
  {
    id: '1',
    title: '11th Grade Physics',
    description: 'Covers mechanics, thermodynamics, waves, and electricity.',
    icon: BookOpen,
    color: 'bg-learning-blue/40',
    iconColor: 'text-learning-blue-text',
    completedUnits: 3,
    totalUnits: 8,
    lastUpdated: '2 days ago',
  },
  {
    id: '2',
    title: 'AP English Literature',
    description: 'American and British literature analysis and composition.',
    icon: FileText,
    color: 'bg-learning-green/40',
    iconColor: 'text-learning-green-text',
    completedUnits: 5,
    totalUnits: 10,
    lastUpdated: '1 week ago',
  },
  {
    id: '3',
    title: 'Algebra II',
    description: 'Polynomial functions, logarithms, and conic sections.',
    icon: Calculator,
    color: 'bg-learning-mauve/40',
    iconColor: 'text-learning-purple',
    completedUnits: 7,
    totalUnits: 12,
    lastUpdated: '3 days ago',
  },
]

export default function SyllabusPage() {
  return (
    <div className="p-6 md:p-8 max-w-[1000px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">Syllabus</h1>
        <Button>
          <Plus className="size-[18px]" /> Create syllabus
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Create Card */}
        <Card className="border-dashed border-2 border-muted-foreground/30 cursor-pointer transition-all hover:border-primary hover:bg-accent/10 flex items-center justify-center min-h-[220px]">
          <CardContent className="flex flex-col items-center gap-3 text-center p-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Plus className="size-6 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">Create new syllabus</div>
              <div className="text-xs text-muted-foreground mt-1">Start from scratch or use AI</div>
            </div>
          </CardContent>
        </Card>

        {/* Syllabus Cards */}
        {syllabi.map((syllabus) => {
          const Icon = syllabus.icon
          const progress = Math.round((syllabus.completedUnits / syllabus.totalUnits) * 100)

          return (
            <Card key={syllabus.id} className="cursor-pointer transition-all hover:border-muted-foreground hover:shadow-md">
              <CardContent className="p-5">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', syllabus.color)}>
                  <Icon className={cn('size-5', syllabus.iconColor)} />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{syllabus.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">{syllabus.description}</p>

                {/* Progress */}
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>{syllabus.completedUnits} of {syllabus.totalUnits} units</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="text-[11px] text-muted-foreground mt-3">
                  Last updated {syllabus.lastUpdated}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
