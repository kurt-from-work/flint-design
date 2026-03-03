'use client'

import { useState } from 'react'
import {
  IconMailOpened,
  IconPencilPlus,
  IconSend,
  IconLock,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { useRole } from '@/client/components/role-context'
import { EmptyState } from '@/client/components/empty-state'
import { parentMessages } from '@/common/mock-data'
import { cn } from '@/lib/utils'

/* ── Mock full conversation for each thread ── */

interface MessageBubble {
  id: string
  sender: 'parent' | 'teacher'
  text: string
  time: string
}

const threadConversations: Record<string, MessageBubble[]> = {
  'pm-1': [
    { id: 'm1-1', sender: 'parent', text: 'Hi Mr. Medina — I heard there was a minor incident in lab today. Is Paris okay?', time: '3:15 PM' },
    { id: 'm1-2', sender: 'teacher', text: 'Hi David — yes, a beaker cracked during the experiment but Paris was completely fine. She actually helped clean up and showed great composure.', time: '3:42 PM' },
    { id: 'm1-3', sender: 'parent', text: "That's a relief. Thanks for letting me know.", time: '4:10 PM' },
    { id: 'm1-4', sender: 'teacher', text: 'No worries at all — Paris handled it well.', time: '4:30 PM' },
  ],
  'pm-2': [
    { id: 'm2-1', sender: 'teacher', text: "Hi Mr. Geller — I wanted to reach out about Eli's science fair project. He's been very enthusiastic about it!", time: '10:00 AM' },
    { id: 'm2-2', sender: 'parent', text: "That's great to hear! He's been talking about it at home too. What topic did he choose?", time: '10:30 AM' },
    { id: 'm2-3', sender: 'teacher', text: "Eli has picked a great topic! I'll help him refine the hypothesis.", time: '11:00 AM' },
  ],
  'pm-3': [
    { id: 'm3-1', sender: 'teacher', text: 'Good morning — the summer reading list for AP English is now posted on the class page. Paris can start anytime.', time: '9:00 AM' },
    { id: 'm3-2', sender: 'parent', text: "Thanks Dr. Grant, I'll make sure she sees it.", time: '9:45 AM' },
    { id: 'm3-3', sender: 'teacher', text: 'The summer reading list is now available on the class page.', time: '10:00 AM' },
  ],
  'pm-4': [
    { id: 'm4-1', sender: 'teacher', text: "Hi! Just a heads-up that we have after-school math tutoring available on Tuesdays and Thursdays.", time: '2:00 PM' },
    { id: 'm4-2', sender: 'parent', text: "That would be great for Eli. How does he sign up?", time: '2:30 PM' },
    { id: 'm4-3', sender: 'teacher', text: 'We offer Tuesday/Thursday after-school tutoring for anyone who wants extra practice.', time: '3:00 PM' },
  ],
}

function RestrictedPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-sm">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
          <IconLock className="size-5 text-muted-foreground" stroke={1.75} />
        </div>
        <p className="text-lg font-semibold text-foreground mb-2">Access restricted</p>
        <p className="text-sm text-muted-foreground">
          Messages are only available for parent accounts.
        </p>
      </div>
    </div>
  )
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function MessagesPage() {
  const { isParent, isNewUser } = useRole()
  const [selectedThread, setSelectedThread] = useState<string>(parentMessages[0]?.id ?? '')

  if (!isParent) return <RestrictedPage />

  if (isNewUser) {
    return (
      <>
        <PageHeader title="Messages" description="Communicate with your children's teachers.">
          <Button size="sm">
            <IconPencilPlus className="size-4" stroke={1.75} />
            New Message
          </Button>
        </PageHeader>
        <ContentArea>
          <EmptyState
            icon={<IconMailOpened className="size-5 text-muted-foreground" stroke={1.75} />}
            title="No messages yet"
            description="You can message your children's teachers directly from their profile pages. Conversations will appear here once you start."
            actions={[{ label: 'View Children', href: '/students/stu-1' }]}
          />
        </ContentArea>
      </>
    )
  }

  const activeThread = parentMessages.find((m) => m.id === selectedThread)
  const conversation = selectedThread ? threadConversations[selectedThread] ?? [] : []

  return (
    <>
      <PageHeader title="Messages" description="Communicate with your children's teachers.">
        <Button size="sm">
          <IconPencilPlus className="size-4" stroke={1.75} />
          New Message
        </Button>
      </PageHeader>

      <ContentArea>
        <div className="flex rounded-xl border border-border overflow-hidden bg-card min-h-[500px]">
          {/* ── Thread list (left panel) ── */}
          <div className="w-80 flex-shrink-0 border-r border-border flex flex-col">
            <div className="p-3 border-b border-border">
              <p className="text-xs font-medium text-muted-foreground">
                {parentMessages.length} conversations
              </p>
            </div>
            <div className="flex-1 overflow-y-auto">
              {parentMessages.map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => setSelectedThread(thread.id)}
                  className={cn(
                    'w-full text-left px-4 py-3 border-b border-border transition-colors',
                    selectedThread === thread.id
                      ? 'bg-secondary/70'
                      : 'hover:bg-secondary/40'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Avatar size="sm" className="mt-0.5">
                      {thread.teacherAvatar ? (
                        <AvatarImage src={thread.teacherAvatar} alt={thread.teacherName} />
                      ) : null}
                      <AvatarFallback className="text-[10px]">
                        {getInitials(thread.teacherName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-foreground truncate">
                          {thread.teacherName}
                        </span>
                        {thread.unread && (
                          <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        re: {thread.childName}
                      </p>
                      <p className="text-xs text-foreground truncate mt-1 font-medium">
                        {thread.subject}
                      </p>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {thread.lastMessage}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Conversation (right panel) ── */}
          <div className="flex-1 flex flex-col">
            {activeThread ? (
              <>
                {/* Thread header */}
                <div className="px-5 py-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      {activeThread.teacherAvatar ? (
                        <AvatarImage src={activeThread.teacherAvatar} alt={activeThread.teacherName} />
                      ) : null}
                      <AvatarFallback className="text-[10px]">
                        {getInitials(activeThread.teacherName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{activeThread.teacherName}</p>
                      <p className="text-xs text-muted-foreground">{activeThread.subject}</p>
                    </div>
                  </div>
                  <Badge variant="outline" size="sm" className="mt-2">
                    re: {activeThread.childName}
                  </Badge>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {conversation.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        'flex',
                        msg.sender === 'parent' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      <div
                        className={cn(
                          'max-w-[75%] rounded-xl px-4 py-2.5',
                          msg.sender === 'parent'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-foreground'
                        )}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p
                          className={cn(
                            'text-[10px] mt-1',
                            msg.sender === 'parent'
                              ? 'text-primary-foreground/70'
                              : 'text-muted-foreground'
                          )}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compose bar */}
                <div className="px-5 py-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Input placeholder="Type a message..." className="flex-1" />
                    <Button size="sm" variant="default">
                      <IconSend className="size-4" stroke={1.75} />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <IconMailOpened className="size-8 text-muted-foreground mx-auto mb-2" stroke={1.5} />
                  <p className="text-sm text-muted-foreground">Select a conversation to view</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </ContentArea>
    </>
  )
}
