'use client'

import { useState } from 'react'
import { IconSend } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'

const mockConversation = [
  { id: '1', role: 'assistant' as const, content: 'Welcome to your practice session! Let\'s work on stoichiometry today. Ready to start with a warm-up problem?' },
  { id: '2', role: 'user' as const, content: 'Yes, I\'m ready!' },
  { id: '3', role: 'assistant' as const, content: 'Great! Here\'s your first problem:\n\nBalance this chemical equation:\n**Fe + O\u2082 \u2192 Fe\u2082O\u2083**\n\nHow many iron atoms do you need on the left side?' },
]

export default function PracticePage() {
  const [input, setInput] = useState('')

  return (
    <>
      <PageHeader
        title="Practice Session"
        breadcrumbs={[
          { label: 'My Work', href: '/activities' },
          { label: 'Practice' },
        ]}
      />
      <ContentArea>
        <div className="max-w-2xl mx-auto space-y-6">
          {mockConversation.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-foreground text-background'
                  : 'bg-secondary/70 text-foreground'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
              </div>
            </div>
          ))}

          <div className="sticky bottom-4 bg-background pt-4">
            <div className="flex items-end gap-2 border border-border rounded-xl px-4 py-3 bg-card focus-within:border-border-hover transition-colors">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your answer..."
                rows={1}
                className="flex-1 resize-none bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <Button size="icon-sm" className="flex-shrink-0">
                <IconSend className="size-4" stroke={1.75} />
              </Button>
            </div>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
