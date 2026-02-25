'use client'

import { toast } from 'sonner'
import Link from 'next/link'
import { Home, Clock } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChatBox } from '@/client/components/chat/chat-box'
import { cn } from '@/lib/utils'
import { sparkyRecommendations } from '@/common/mock-data'
import { useRole } from '@/client/components/role-context'

const difficultyConfig: Record<string, { label: string; classes: string }> = {
  easy: { label: 'Easy', classes: 'bg-ui-green/10 text-ui-green' },
  medium: { label: 'Medium', classes: 'bg-ui-orange/10 text-ui-orange' },
  hard: { label: 'Hard', classes: 'bg-destructive/10 text-destructive' },
}

const subjectColors: Record<string, string> = {
  Physics: 'bg-learning-lavender/60 text-ui-violet',
  English: 'bg-learning-blue/60 text-ui-blue',
  Math: 'bg-learning-buttercup/60 text-ui-orange-900',
  History: 'bg-learning-mauve/60 text-ui-red-900',
}

export default function PracticePage() {
  const { isStudent } = useRole()

  if (!isStudent) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Home className="size-5 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground mb-2">This page is for students</p>
          <p className="text-sm text-muted-foreground mb-6">
            Switch to the student role to access practice activities.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium no-underline hover:bg-secondary-hover transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    )
  }

  const suggestionChips = [
    { label: 'Quiz me on stoichiometry', onClick: () => toast.info('Sparky is creating a custom practice activity...') },
    { label: 'Explain cell division stages', onClick: () => toast.info('Sparky is creating a custom practice activity...') },
    { label: 'Practice balancing equations', onClick: () => toast.info('Sparky is creating a custom practice activity...') },
  ]

  return (
    <>
      <PageHeader
        title="Practice"
        subtitle="Create custom practice activities based on what you need to learn."
        breadcrumbs={[
          { label: 'My Work', href: '/activities' },
          { label: 'Practice' },
        ]}
      />
      <ContentArea>
        {/* Sparky Recommends */}
        <div className="mb-8">
          <SectionHeader label="Recommended for you" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sparkyRecommendations.map((rec) => {
              const diffCfg = difficultyConfig[rec.difficulty] || difficultyConfig.medium
              const subjectCls = subjectColors[rec.subject] || 'bg-secondary text-foreground'
              return (
                <Card key={rec.id} className="p-5 gap-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <Badge className={cn('text-[11px]', subjectCls)}>{rec.subject}</Badge>
                    <h3 className="text-sm font-semibold text-foreground">{rec.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{rec.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <span className={cn('text-[11px] font-semibold px-2 py-0.5 rounded-full', diffCfg.classes)}>
                        {diffCfg.label}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="size-3" />
                        {rec.estimatedTime}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => toast.success('Starting practice session...')}
                    className="mt-2 w-full px-3 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
                  >
                    Start Practice
                  </button>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Create Your Own */}
        <div>
          <SectionHeader label="Create your own" />
          <ChatBox
            placeholder="Tell Sparky what you want to practice..."
            onSubmit={(value) => toast.info(`Sparky is creating a practice activity for: "${value}"`)}
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {suggestionChips.map((chip) => (
              <button
                key={chip.label}
                onClick={chip.onClick}
                className="px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-secondary/50 text-foreground cursor-pointer transition-all hover:bg-secondary hover:border-muted-foreground"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </ContentArea>
    </>
  )
}

/* ── Sub-components ── */

function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-baseline gap-2.5 mb-3">
      <span className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px]">
        {label}
      </span>
    </div>
  )
}
