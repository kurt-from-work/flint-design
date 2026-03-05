'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { IconPlayerPlay, IconArrowLeft, IconMessage, IconRobot, IconChevronDown } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { ChatMessage } from '@/client/components/chat/chat-message'
import { ChatBox } from '@/client/components/chat/chat-box'
import type { ContentBlock } from '@/common/types'

interface SessionPreviewProps {
  activityName: string
  activityEmoji: string
  firstMessage: string
  contentBlocks: ContentBlock[]
}

interface MockMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function SessionPreview({
  activityName,
  activityEmoji,
  firstMessage,
  contentBlocks,
}: SessionPreviewProps) {
  const [mode, setMode] = useState<'preview' | 'chat'>('preview')
  const [messages, setMessages] = useState<MockMessage[]>([])
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleStartChat = () => {
    setMode('chat')
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: firstMessage || "Hi! I'm Sparky. Let's get started with this activity. What would you like to work on first?",
      },
    ])
  }

  const handleSendMessage = (text: string) => {
    const userMsg: MockMessage = { id: Date.now().toString(), role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Great question! Let me help you think through that. What do you already know about this topic?",
        },
      ])
    }, 1000)
  }

  if (mode === 'chat') {
    return (
      <div className="flex flex-col h-full">
        <div className="px-5 py-3 border-b border-border flex items-center gap-2">
          <button
            onClick={() => { setMode('preview'); setMessages([]) }}
            className="bg-transparent border-none cursor-pointer text-muted-foreground hover:text-foreground transition-colors p-0"
          >
            <IconArrowLeft className="size-4" stroke={1.75} />
          </button>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Test Session
          </p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
          ))}
          <div ref={chatEndRef} />
        </div>
        <div className="px-4 pb-4">
          <ChatBox placeholder="Type your answer..." onSend={handleSendMessage} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Session Preview
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Activity card preview */}
        <div className="px-5 pb-5">
          <div className="rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl leading-none">{activityEmoji || '📝'}</span>
              <span className="text-sm font-semibold text-foreground leading-tight">
                {activityName || 'Untitled Activity'}
              </span>
            </div>

            {/* First message preview */}
            <div className="flex items-start gap-2.5">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`}
                alt="Sparky"
                width={28}
                height={28}
                className="rounded-full flex-shrink-0 mt-0.5"
                unoptimized
              />
              <div className="bg-secondary rounded-2xl rounded-bl-md px-3 py-2 text-sm text-foreground max-w-[240px]">
                {firstMessage || 'Hello! Ready to get started?'}
              </div>
            </div>

            {/* Content block count */}
            {contentBlocks.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <IconMessage className="size-3.5" stroke={1.75} />
                {contentBlocks.length} content block{contentBlocks.length !== 1 ? 's' : ''} attached
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-5 space-y-3">
          <Button
            variant="outline"
            className="w-full gap-2 justify-center"
            onClick={handleStartChat}
          >
            <IconPlayerPlay className="size-4" stroke={1.75} />
            Test this session as a student
          </Button>

          <AutomatedSessionButton />
        </div>
      </div>
    </div>
  )
}

const gradeOptions = ['Excellent', 'Good', 'Fair', 'Poor'] as const

function AutomatedSessionButton() {
  const [grade, setGrade] = useState<(typeof gradeOptions)[number]>('Excellent')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <div className="space-y-2.5">
      <Button
        variant="outline"
        className="w-full gap-2 justify-center"
      >
        <IconRobot className="size-4" stroke={1.75} />
        Play automated session
      </Button>

      <p className="text-xs text-muted-foreground text-center px-2 leading-relaxed">
        See generated responses based on a student receiving a grade of{' '}
        <span className="relative inline-block">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="inline-flex items-center gap-0.5 bg-transparent border-none cursor-pointer p-0 text-xs font-semibold text-foreground underline underline-offset-2 decoration-primary"
          >
            {grade.toLowerCase()}
            <IconChevronDown className="size-3" stroke={2} />
          </button>
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-1 bg-popover border border-border rounded-lg shadow-lg py-1 z-50 min-w-[100px]">
              {gradeOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setGrade(opt); setDropdownOpen(false) }}
                  className={`w-full text-left px-3 py-1.5 text-xs bg-transparent border-none cursor-pointer transition-colors ${
                    opt === grade ? 'text-foreground font-semibold bg-secondary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </span>
      </p>

      <div className="text-center">
        <Link
          href="/gradebook"
          className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
        >
          Update activity grading rubric
        </Link>
      </div>
    </div>
  )
}
