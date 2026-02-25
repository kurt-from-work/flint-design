'use client'

import Link from 'next/link'
import {
  IconArrowLeft,
  IconMail,
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
  IconUsers,
  IconBook,
  IconBolt,
} from '@tabler/icons-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { mockClasses } from '@/common/constants'

/* ── Staff directory data ── */
const staffDirectory = [
  {
    slug: 'max-medina',
    name: 'Max Medina',
    title: 'Science Department Chair',
    department: 'Science',
    email: 'mmedina@oceanschool.edu',
    avatarGradient: 'from-[#3730A3] to-[#6366F1]',
    initials: 'MM',
    bio: 'Max Medina leads the Science department at Ocean School, teaching Chemistry and Biology across all grade levels. Known for hands-on lab experiments and high student engagement.',
    yearsAtSchool: 8,
    avgClassScore: 86,
    trend: 'up' as const,
    sparkyUsage: 94,
    totalStudents: 174,
    activitiesCreated: 48,
  },
  {
    slug: 'dr-louise-grant',
    name: 'Dr. Louise Grant',
    title: 'English Department Chair',
    department: 'English',
    email: 'lgrant@oceanschool.edu',
    avatarGradient: 'from-[#047857] to-[#10B981]',
    initials: 'LG',
    bio: 'Dr. Louise Grant is a veteran English educator with a focus on rhetorical analysis and creative writing. She sponsors the school newspaper and debate team.',
    yearsAtSchool: 12,
    avgClassScore: 82,
    trend: 'up' as const,
    sparkyUsage: 88,
    totalStudents: 194,
    activitiesCreated: 62,
  },
  {
    slug: 'ms-rachel-kim',
    name: 'Ms. Rachel Kim',
    title: 'Mathematics Teacher',
    department: 'Math',
    email: 'rkim@oceanschool.edu',
    avatarGradient: 'from-[#BE123C] to-[#E11D48]',
    initials: 'RK',
    bio: 'Ms. Rachel Kim teaches the full range of mathematics from Algebra through AP Calculus BC. She runs the school math olympiad team and tutoring center.',
    yearsAtSchool: 5,
    avgClassScore: 79,
    trend: 'stable' as const,
    sparkyUsage: 91,
    totalStudents: 197,
    activitiesCreated: 55,
  },
  {
    slug: 'mr-james-sawyer',
    name: 'Mr. James Sawyer',
    title: 'Social Studies Teacher',
    department: 'Social Studies',
    email: 'jsawyer@oceanschool.edu',
    avatarGradient: 'from-[#D4431A] to-[#F05023]',
    initials: 'JS',
    bio: 'Mr. James Sawyer brings history to life through document-based learning and simulations. He coaches the model UN team and organizes the annual history fair.',
    yearsAtSchool: 7,
    avgClassScore: 81,
    trend: 'up' as const,
    sparkyUsage: 76,
    totalStudents: 206,
    activitiesCreated: 41,
  },
  {
    slug: 'ms-patricia-yang',
    name: 'Ms. Patricia Yang',
    title: 'World Languages Department Chair',
    department: 'World Languages',
    email: 'pyang@oceanschool.edu',
    avatarGradient: 'from-[#6B665C] to-[#908A7D]',
    initials: 'PY',
    bio: 'Ms. Patricia Yang teaches Spanish, French, and Mandarin. She coordinates the school exchange program and cultural immersion trips.',
    yearsAtSchool: 10,
    avgClassScore: 85,
    trend: 'up' as const,
    sparkyUsage: 82,
    totalStudents: 174,
    activitiesCreated: 38,
  },
]

export default function StaffProfilePage({ slug }: { slug: string }) {
  const staff = staffDirectory.find((s) => s.slug === slug)

  if (!staff) {
    return (
      <div className="pt-16 pb-6 px-4 md:pt-20 md:pb-8 md:px-6 max-w-[900px] mx-auto">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground no-underline hover:text-foreground mb-6">
          <IconArrowLeft className="size-4" stroke={1.75} />
          Back to home
        </Link>
        <h1 className="font-display text-2xl font-semibold text-foreground">Staff member not found</h1>
        <p className="text-muted-foreground mt-2">This profile doesn&apos;t exist yet.</p>
      </div>
    )
  }

  const teacherClasses = mockClasses.filter((c) => c.teacher === staff.name)
  const TrendIcon = staff.trend === 'up' ? IconTrendingUp : staff.trend === 'down' ? IconTrendingDown : IconMinus
  const trendColor = staff.trend === 'up' ? 'text-ui-green' : staff.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'

  return (
    <div className="pt-16 pb-6 px-4 md:pt-20 md:pb-8 md:px-6 max-w-[900px] mx-auto">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground no-underline hover:text-foreground mb-6 transition-colors">
        <IconArrowLeft className="size-4" stroke={1.75} />
        Back to home
      </Link>

      {/* Profile header */}
      <div className="flex items-start gap-5 mb-8">
        <div className={cn('w-16 h-16 rounded-2xl bg-gradient-to-br text-white flex items-center justify-center text-xl font-semibold flex-shrink-0 ring-1 ring-border/20', staff.avatarGradient)}>
          {staff.initials}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-2xl font-semibold text-foreground tracking-tight">{staff.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary" className="text-xs">{staff.department}</Badge>
            <span className="text-sm text-muted-foreground">{staff.title}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
            <IconMail className="size-3.5" stroke={1.75} />
            <span>{staff.email}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-[600px]">{staff.bio}</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <Card className="p-4 gap-1 border-border/60">
          <span className="text-xs text-muted-foreground font-medium">Avg. Class Score</span>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-semibold text-foreground">{staff.avgClassScore}%</span>
            <TrendIcon className={cn('size-4 mb-1', trendColor)} stroke={1.75} />
          </div>
        </Card>
        <Card className="p-4 gap-1 border-border/60">
          <span className="text-xs text-muted-foreground font-medium">Total Students</span>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-semibold text-foreground">{staff.totalStudents}</span>
            <IconUsers className="size-4 mb-1 text-muted-foreground" stroke={1.75} />
          </div>
        </Card>
        <Card className="p-4 gap-1 border-border/60">
          <span className="text-xs text-muted-foreground font-medium">Activities Created</span>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-semibold text-foreground">{staff.activitiesCreated}</span>
            <IconBook className="size-4 mb-1 text-muted-foreground" stroke={1.75} />
          </div>
        </Card>
        <Card className="p-4 gap-1 border-border/60">
          <span className="text-xs text-muted-foreground font-medium">Sparky Usage</span>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-semibold text-foreground">{staff.sparkyUsage}%</span>
            <IconBolt className="size-4 mb-1 text-sparky" stroke={1.75} />
          </div>
        </Card>
      </div>

      {/* Classes */}
      <div className="mb-8">
        <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
          Classes ({teacherClasses.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {teacherClasses.map((cls) => (
            <Link key={cls.id} href="/groups" className="no-underline">
              <Card className="p-4 gap-1 border-border/60 cursor-pointer transition-all hover:shadow-md dark:hover:border-[rgba(255,255,255,0.18)] group">
                <div className="flex items-center gap-2">
                  <span className="text-base">{cls.emoji}</span>
                  <span className="text-sm font-semibold text-foreground group-hover:underline">{cls.name}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{cls.grade} Grade</span>
                  <span>·</span>
                  <span>{cls.studentCount} students</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick info */}
      <Card className="p-4 gap-2 border-border/60">
        <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">Details</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Years at Ocean School</span>
            <span className="text-sm font-semibold text-foreground">{staff.yearsAtSchool}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Department</span>
            <span className="text-sm font-semibold text-foreground">{staff.department}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Classes this semester</span>
            <span className="text-sm font-semibold text-foreground">{teacherClasses.length}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
