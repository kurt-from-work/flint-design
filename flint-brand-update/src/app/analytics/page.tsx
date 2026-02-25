/**
 * @migration AnalyticsPage
 * @replaces Mantine Container + Mantine Paper + custom split layout + Recharts pie charts
 * @changes
 *   - Mantine Container → full-height flex split layout
 *   - Mantine Paper → bg-card div for dashboard cards
 *   - Left panel: Sparky chat with greeting + suggested prompts + ChatBox
 *   - Right panel: Date range picker + pie chart cards + student strengths feed
 *   - Split ratio matches production (~40% chat / ~60% dashboard)
 * @tokens
 *   - bg-card / border-border for card surfaces
 *   - text-foreground for values, text-muted-foreground for labels
 *   - bg-ui-blue / bg-ui-green for chart segments
 */

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { IconChevronLeft, IconChevronRight, IconVolume } from '@tabler/icons-react'
import { ChatBox } from '@/client/components/chat/chat-box'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/* ── Mock data ── */

const suggestedPrompts = [
  { emoji: '📊', text: 'How is [student] doing across activities?' },
  { emoji: '🔍', text: 'What misconceptions do you see in their work?' },
  { emoji: '📈', text: 'Where do my students excel and struggle?' },
]

const dateRangeOptions = [
  'Last 7 days',
  'Last 30 days',
  'Last 60 days',
  'Last 90 days',
  'All time',
  'Custom',
]

const activityTypeData = [
  { label: 'Written', percent: 66.7, color: 'var(--ui-blue)' },
  { label: 'Oral', percent: 33.3, color: 'var(--ui-green)' },
]

const subjectData = [
  { label: 'World Lang', percent: 59.1, color: '#1A7C7C' },
  { label: 'Science', percent: 9.1, color: '#E84530' },
  { label: 'English', percent: 9.1, color: '#6366F1' },
  { label: 'Math', percent: 9.1, color: '#3730A3' },
  { label: 'Social Studies', percent: 9.1, color: '#E11D48' },
  { label: 'Comp Sci', percent: 4.5, color: '#2AA89A' },
]

const studentStrengths = [
  {
    id: 1,
    student: 'Ava R.',
    activity: 'French Daily Routines Flashcards',
    detail: 'Correctly identified all 12 vocabulary words on the first attempt.',
    date: 'Dec 18',
  },
  {
    id: 2,
    student: 'Marcus T.',
    activity: 'Mean Median Mode and Range Quiz',
    detail: 'Demonstrated strong understanding of range calculations.',
    date: 'Dec 17',
  },
  {
    id: 3,
    student: 'Sofia L.',
    activity: 'Persuasive Essay Peer Review',
    detail: 'Provided detailed, constructive feedback to three peers.',
    date: 'Dec 16',
  },
  {
    id: 4,
    student: 'James K.',
    activity: 'Lab Safety Scenarios',
    detail: 'Applied proper procedure in all 8 simulated lab scenarios.',
    date: 'Dec 15',
  },
]

/* ── Simple SVG Pie Chart ── */

function PieChart({
  segments,
  size = 160,
}: {
  segments: { percent: number; color: string; label: string }[]
  size?: number
}) {
  const radius = size / 2 - 8
  const center = size / 2
  let cumulativePercent = 0

  const paths = segments.map((seg) => {
    const startAngle = cumulativePercent * 3.6 * (Math.PI / 180)
    cumulativePercent += seg.percent
    const endAngle = cumulativePercent * 3.6 * (Math.PI / 180)

    const largeArc = seg.percent > 50 ? 1 : 0
    const x1 = center + radius * Math.sin(startAngle)
    const y1 = center - radius * Math.cos(startAngle)
    const x2 = center + radius * Math.sin(endAngle)
    const y2 = center - radius * Math.cos(endAngle)

    const d = [
      `M ${center} ${center}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      'Z',
    ].join(' ')

    // Label position at midpoint of arc
    const midAngle = (startAngle + endAngle) / 2
    const labelRadius = radius * 0.6
    const lx = center + labelRadius * Math.sin(midAngle)
    const ly = center - labelRadius * Math.cos(midAngle)

    return { ...seg, d, lx, ly }
  })

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {paths.map((p) => (
        <g key={p.label}>
          <path d={p.d} fill={p.color} stroke="white" strokeWidth="2" />
          {p.percent > 8 && (
            <text
              x={p.lx}
              y={p.ly}
              textAnchor="middle"
              dominantBaseline="central"
              fill="white"
              fontSize="11"
              fontWeight="600"
            >
              {p.percent}%
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

/* ── Page ── */

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('Last 30 days')
  const [displayDate, setDisplayDate] = useState('Nov 26 – Dec 25, 2025')

  return (
    <div className="flex h-full min-h-0">
      {/* ── Left: Sparky chat panel ── */}
      <div className="w-[400px] flex-shrink-0 border-r border-border flex-col bg-background hidden lg:flex">
        {/* Sparky greeting — top */}
        <div className="px-6 py-6">
          <div className="flex items-start gap-3">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
              alt="Sparky"
              width={36}
              height={36}
              className="rounded-full flex-shrink-0 mt-0.5"
              unoptimized
            />
            <div className="bg-[#E8EEFF] dark:bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
              <p className="text-sm text-foreground leading-relaxed">
                Hi, I&apos;m Sparky! I&apos;m here to help you understand your students&apos; learning journey. What would you like to explore?
              </p>
              <button className="flex items-center gap-1.5 mt-2.5 text-xs text-accent hover:text-accent/80 font-medium transition-colors bg-white dark:bg-card rounded px-2.5 py-1 border border-transparent hover:border-border">
                <IconVolume className="size-3.5" stroke={1.75} />
                Listen
              </button>
            </div>
          </div>
        </div>

        {/* Spacer pushes prompts + chatbox to bottom */}
        <div className="flex-1" />

        {/* Suggested prompts — just above chatbox */}
        <div className="px-6">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt.text}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm text-muted-foreground bg-transparent border-none cursor-pointer rounded-lg hover:bg-secondary hover:text-foreground transition-colors"
            >
              <span>{prompt.emoji}</span>
              <span>{prompt.text}</span>
            </button>
          ))}
        </div>

        {/* Chat input */}
        <div className="px-6 pb-4 pt-2">
          <ChatBox placeholder="Type a message here." />
        </div>
      </div>

      {/* ── Right: Dashboard ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-5">
          {/* Date range picker */}
          <div className="flex items-center gap-2 mb-6">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Previous date range"
            >
              <IconChevronLeft className="size-4" stroke={1.75} />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs font-medium min-w-[180px]"
                >
                  {displayDate}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="rounded-xl">
                {dateRangeOptions.map((option) => (
                  <DropdownMenuItem
                    key={option}
                    onClick={() => setDateRange(option)}
                  >
                    {option}
                    {option === dateRange && (
                      <span className="ml-auto text-muted-foreground">✓</span>
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Next date range"
            >
              <IconChevronRight className="size-4" stroke={1.75} />
            </Button>
          </div>

          {/* Activity Types */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-foreground mb-4">Activity Types</h2>
            <div className="flex items-center gap-4 mb-2">
              {activityTypeData.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <PieChart segments={activityTypeData} size={180} />
            </div>
          </div>

          <div className="h-px bg-border mb-8" />

          {/* Activities Per Subject */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-foreground mb-4">Activities Per Subject</h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
              {subjectData.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <PieChart segments={subjectData} size={180} />
            </div>
          </div>

          <div className="h-px bg-border mb-8" />

          {/* Student Strengths feed */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-foreground">Student Strengths</h2>
              <button className="text-xs text-accent hover:underline font-medium">
                View all
              </button>
            </div>
            <div className="space-y-4">
              {studentStrengths.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-foreground flex-shrink-0 mt-0.5">
                    {item.student.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium text-foreground">{item.student}</span>
                      <span className="text-[10px] text-muted-foreground">{item.date}</span>
                    </div>
                    <p className="text-xs text-accent font-medium mb-0.5">{item.activity}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
