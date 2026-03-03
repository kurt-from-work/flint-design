'use client'

import { useState } from 'react'
import { IconSend } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { mockBrainstorms } from '@/common/mock-data'

interface BrainstormDetailClientProps {
  brainstormId: string
}

const mockMessages = [
  { id: '1', role: 'user' as const, content: 'I need ideas for teaching stoichiometry in a way that connects to real-world applications.' },
  { id: '2', role: 'assistant' as const, content: 'Great topic! Here are a few approaches:\n\n1. **Cooking ratios** \u2014 Use recipes as an analogy. If a recipe calls for 2 cups flour per 1 cup sugar, what happens when you need to make 3x the batch?\n\n2. **Pharmaceutical dosing** \u2014 How pharmacists calculate drug concentrations.\n\n3. **Rocket fuel mixing** \u2014 NASA engineers use stoichiometric ratios to determine fuel/oxidizer mixtures.' },
  { id: '3', role: 'user' as const, content: 'I love the cooking analogy. Can you help me design a full lesson around that?' },
  { id: '4', role: 'assistant' as const, content: 'Absolutely! Here\'s a lesson outline:\n\n**Title:** "The Chemistry Kitchen"\n\n**Objective:** Students understand mole ratios through cooking proportions.\n\n**Materials:** Recipe cards, measuring cups, calculators\n\n**Activity flow:**\n- Warm-up: Scale a cookie recipe from 12 to 48 servings\n- Mini-lesson: Connect recipe ratios to chemical equations\n- Lab: Given a "chemical recipe," calculate product amounts\n- Exit ticket: Balance an equation and predict products' },
]

export default function BrainstormDetailClient({ brainstormId }: BrainstormDetailClientProps) {
  const brainstorm = mockBrainstorms.find((b) => b.id === brainstormId) || mockBrainstorms[0]
  const [input, setInput] = useState('')

  return (
    <>
      <PageHeader
        title={brainstorm.title}
        breadcrumbs={[
          { label: 'Brainstorms', href: '/brainstorms' },
          { label: brainstorm.title },
        ]}
      />
      <ContentArea>
        <div className="max-w-2xl mx-auto space-y-6">
          {mockMessages.map((msg) => (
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

          {/* Input */}
          <div className="sticky bottom-4 bg-background pt-4">
            <div className="flex items-end gap-2 border border-border rounded-xl px-4 py-3 bg-card focus-within:border-border-hover transition-colors">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Continue the conversation..."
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
