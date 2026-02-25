/**
 * @migration MyChatsPage
 * @replaces Mantine AppShell.Aside + Mantine Paper + custom chat layout
 * @changes
 *   - Chat list navigation moved to ChatsSidebar (replaces main sidebar on /chats/* routes)
 *   - This page is just the chat content area — Sparky greeting + suggested prompts + input
 *   - Mantine ScrollArea → native overflow-y-auto
 *   - Production layout: Sparky bubble at top, prompts pinned just above chatbox at bottom
 *   - Sparky bubble max-w matches production (max-w-lg ≈ 512px)
 *   - "Listen" action inside Sparky bubble (blue text, speaker icon)
 * @tokens
 *   - bg-background for main area
 *   - border-border for dividers
 */

'use client'

import Image from 'next/image'
import { IconVolume } from '@tabler/icons-react'
import { ChatBox } from '@/client/components/chat/chat-box'

const suggestedPrompts = [
  { emoji: '📄', label: 'Lower the reading level of text for my students.' },
  { emoji: '📁', label: 'Create a worksheet for me.' },
  { emoji: '🍔', label: 'Create a lesson plan for me.' },
  { emoji: '🎯', label: 'Create a grading rubric for me.' },
  { emoji: '💯', label: "Grade my students' papers/worksheets." },
  { emoji: '📝', label: 'Write report card comments for me.' },
  { emoji: '💌', label: 'Write an email for me.' },
]

export default function MyChatsPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Sparky greeting — top of chat area */}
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
          <div className="max-w-lg bg-[#E8EEFF] dark:bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
            <p className="text-sm text-foreground leading-relaxed">
              Hi! I&apos;m Sparky, your AI teaching assistant.
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              What can I help you with today?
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
            key={prompt.label}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm text-muted-foreground bg-transparent border-none cursor-pointer rounded-lg hover:bg-secondary hover:text-foreground transition-colors"
          >
            <span>{prompt.emoji}</span>
            <span>{prompt.label}</span>
          </button>
        ))}
      </div>

      {/* Chat input — pinned to bottom */}
      <div className="px-6 pb-4 pt-2 flex-shrink-0">
        <ChatBox placeholder="Type a message here." />
      </div>
    </div>
  )
}
