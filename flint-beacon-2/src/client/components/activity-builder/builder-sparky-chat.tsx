'use client'

import { useRef, useEffect } from 'react'
import {
  IconPencil,
  IconFileText,
  IconTargetArrow,
} from '@tabler/icons-react'
import { ChatBox } from '@/client/components/chat/chat-box'
import { ChatMessage } from '@/client/components/chat/chat-message'
import type { BuilderChatMessage } from '@/common/types'

const toolCallIcons: Record<string, typeof IconPencil> = {
  update_name: IconPencil,
  create_block: IconFileText,
  create_rubric: IconTargetArrow,
}

interface BuilderSparkyChatProps {
  messages: BuilderChatMessage[]
  suggestions: string[]
  onSend: (text: string) => void
}

export function BuilderSparkyChat({ messages, suggestions, onSend }: BuilderSparkyChatProps) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const lastMessage = messages[messages.length - 1]

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id}>
            <ChatMessage
              role={msg.role}
              content={msg.content}
              className="whitespace-pre-wrap"
            />

            {/* Tool call card */}
            {msg.toolCall && (
              <div className="mt-2">
                <div className="inline-flex items-center gap-2 bg-secondary/60 border border-border rounded-lg px-3 py-2 text-xs text-muted-foreground">
                  {(() => {
                    const Icon = toolCallIcons[msg.toolCall.type] || IconFileText
                    return <Icon className="size-3.5 flex-shrink-0" stroke={1.75} />
                  })()}
                  <span>{msg.toolCall.label}</span>
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Suggestion chips — only show after last assistant message */}
      {lastMessage?.role === 'assistant' && suggestions.length > 0 && (
        <div className="px-5 pb-2 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => onSend(s)}
              className="text-xs px-3 py-1.5 rounded-full border border-border bg-card
                text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-5 pb-4">
        <ChatBox placeholder="Tell Sparky what to build..." onSend={onSend} />
      </div>
    </div>
  )
}
