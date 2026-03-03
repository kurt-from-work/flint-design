'use client'

import { useState, useRef, useEffect } from 'react'
import { X, PanelRightClose, PanelRightOpen, ChevronDown, Plus, Table2, FileText, MessageCircle, ClipboardList, BookOpen, BarChart3, GraduationCap, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SparkyInputBox } from './sparky-input-box'
import { useRole } from '@/client/components/role-context'
import { sparkyGreetings, sparkyChatBoxPlaceholders, sparkyQuickActions } from '@/common/constants'
import type { Role } from '@/common/types'

interface SparkyPanelProps { isOpen: boolean; onClose: () => void; sidebarCollapsed: boolean }

interface RecentItem { id: string; icon: 'table' | 'file' | 'message' | 'clipboard' | 'chart' | 'book' | 'users'; color: 'peach' | 'blue' | 'green' | 'purple'; title: string; type: string; time: string }

/* ── Role-specific conversation history ── */
const recentItemsByRole: Record<Role, RecentItem[]> = {
  teacher: [
    { id: 't1', icon: 'table', color: 'peach', title: 'Grading Rubric', type: 'Activity', time: '4 days ago' },
    { id: 't2', icon: 'file', color: 'blue', title: 'Weekly Lesson Plan', type: 'Brainstorm', time: '1 week ago' },
    { id: 't3', icon: 'message', color: 'green', title: 'Create Grading Rubric', type: 'Brainstorm', time: '2 weeks ago' },
    { id: 't4', icon: 'clipboard', color: 'purple', title: 'Student Progress Review', type: 'Activity', time: '2 weeks ago' },
  ],
  admin: [
    { id: 'a1', icon: 'chart', color: 'blue', title: 'Monthly Engagement Report', type: 'Report', time: '2 days ago' },
    { id: 'a2', icon: 'users', color: 'green', title: 'Staff Activity Summary', type: 'Report', time: '1 week ago' },
    { id: 'a3', icon: 'book', color: 'purple', title: 'Curriculum Gap Analysis', type: 'Analysis', time: '1 week ago' },
    { id: 'a4', icon: 'file', color: 'peach', title: 'New Teacher Onboarding', type: 'Brainstorm', time: '2 weeks ago' },
  ],
  student: [
    { id: 's1', icon: 'book', color: 'blue', title: 'Chemistry Study Guide', type: 'Study', time: '1 day ago' },
    { id: 's2', icon: 'message', color: 'green', title: 'Essay Feedback Review', type: 'Chat', time: '3 days ago' },
    { id: 's3', icon: 'clipboard', color: 'purple', title: 'Precalc Practice Quiz', type: 'Quiz', time: '1 week ago' },
    { id: 's4', icon: 'file', color: 'peach', title: 'Biology Lab Report Help', type: 'Chat', time: '1 week ago' },
  ],
  parent: [
    { id: 'p1', icon: 'chart', color: 'blue', title: "Paris's Chemistry Progress", type: 'Insight', time: '2 days ago' },
    { id: 'p2', icon: 'message', color: 'green', title: 'Upcoming Deadlines', type: 'Summary', time: '4 days ago' },
    { id: 'p3', icon: 'book', color: 'purple', title: "Eli's Math Improvement", type: 'Insight', time: '1 week ago' },
    { id: 'p4', icon: 'clipboard', color: 'peach', title: 'Teacher Feedback Summary', type: 'Summary', time: '2 weeks ago' },
  ],
}

const iconMap = {
  table: Table2,
  file: FileText,
  message: MessageCircle,
  clipboard: ClipboardList,
  chart: BarChart3,
  book: BookOpen,
  users: Users,
}
const colorMap = { peach: 'bg-learning-peach/30 text-ui-orange-900', blue: 'bg-learning-blue/30 text-ui-blue-900', green: 'bg-learning-green/30 text-ui-green-900', purple: 'bg-learning-lavender/30 text-brand-brown' }

interface Message { id: string; role: 'user' | 'assistant'; content: string }

export function SparkyPanel({ isOpen, onClose, sidebarCollapsed }: SparkyPanelProps) {
  const { role } = useRole()
  const [isExpanded, setIsExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentConversation, setCurrentConversation] = useState<string | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const recentItems = recentItemsByRole[role]
  const greeting = sparkyGreetings[role]
  const placeholder = sparkyChatBoxPlaceholders[role]
  const quickActions = sparkyQuickActions[role]

  // Reset conversation when role changes
  useEffect(() => {
    setMessages([])
    setCurrentConversation(null)
  }, [role])

  useEffect(() => { if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight }, [messages])

  const handleSend = (value: string) => {
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', content: value }])
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: "I'd be happy to help you with that! Let me think about the best approach..." }])
    }, 1000)
  }

  const handleNewConversation = () => { setMessages([]); setCurrentConversation(null); setDropdownOpen(false) }
  const handleSelectConversation = (item: RecentItem) => { setCurrentConversation(item.title); setMessages([{ id: '1', role: 'assistant', content: `Continuing our conversation about "${item.title}"...` }]); setDropdownOpen(false) }
  const handleClose = () => { setIsExpanded(false); onClose() }

  const chips = quickActions.map((qa) => ({
    label: `${qa.emoji} ${qa.label}`,
    onClick: () => handleSend(qa.label),
  }))

  return (
    <>
      <div className={cn('fixed inset-0 bg-black/30 z-[1001] transition-opacity duration-200 lg:hidden', isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none hidden')} onClick={handleClose} />
      <aside aria-label="Sparky AI assistant" className={cn('fixed top-0 right-0 h-screen bg-card shadow-[-4px_0_24px_rgba(0,0,0,0.15)] z-[1002] flex flex-col transition-[transform,width] duration-250 ease-in-out', isOpen ? 'translate-x-0' : 'translate-x-full', isExpanded ? (sidebarCollapsed ? 'w-[calc(100vw-56px)]' : 'w-[calc(100vw-231px)]') : 'w-[400px]', 'max-md:w-full')}>
        <div className="flex items-center justify-between p-4 border-b border-border relative">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-transparent border border-border rounded-full py-1 pl-1 pr-2.5 cursor-pointer transition-all hover:bg-secondary hover:border-muted-foreground" onClick={() => setDropdownOpen(!dropdownOpen)} aria-expanded={dropdownOpen} aria-label="Switch conversation">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="Sparky" className="w-7 h-7 rounded-full object-cover" />
              {currentConversation && <span className="text-sm font-medium text-foreground">{currentConversation}</span>}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground" onClick={() => setIsExpanded(!isExpanded)} aria-label={isExpanded ? 'Collapse panel' : 'Expand panel'}>
              {isExpanded ? <PanelRightOpen className="size-[18px]" /> : <PanelRightClose className="size-[18px]" />}
            </button>
            <button className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground" onClick={handleClose} aria-label="Close Sparky">
              <X className="size-[18px]" />
            </button>
          </div>
          {dropdownOpen && (
            <div className="absolute top-full left-4 right-4 mt-1 bg-card border border-border rounded-xl shadow-lg z-[100] max-h-[300px] overflow-y-auto">
              <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-secondary border-b border-border" onClick={handleNewConversation}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-secondary text-foreground"><Plus className="size-3.5" /></div>
                <div className="text-sm font-medium text-foreground">New conversation</div>
              </div>
              <div className="px-4 pt-3 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-[0.5px]">Recent</div>
              {recentItems.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <div key={item.id} className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-secondary" onClick={() => handleSelectConversation(item)}>
                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', colorMap[item.color])}><Icon className="size-3.5" /></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground whitespace-nowrap overflow-hidden text-ellipsis">{item.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{item.type} · {item.time}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
        <div ref={contentRef} className={cn('flex-1 overflow-y-auto p-4', isExpanded && 'flex flex-col items-center [&>*]:w-full [&>*]:max-w-[72ch]')}>
          {messages.length === 0 ? (
            <div className="flex p-4"><div className="bg-secondary px-4 py-3 rounded-xl rounded-tl-sm text-sm text-foreground max-w-[80%]">{greeting}</div></div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={cn('flex mb-4', message.role === 'user' && 'justify-end')}>
                <div className={cn('px-4 py-3 rounded-2xl text-sm leading-relaxed max-w-[90%]', message.role === 'assistant' ? 'bg-secondary text-foreground rounded-tl-sm' : 'bg-foreground text-background rounded-tr-sm')}>{message.content}</div>
              </div>
            ))
          )}
        </div>
        <div className={cn('p-4', isExpanded && 'flex justify-center')}>
          <SparkyInputBox
            placeholder={placeholder}
            onSubmit={handleSend}
            showCamera={false}
            autoFocus={isOpen}
            className={cn(isExpanded && 'max-w-[72ch]')}
            chips={messages.length === 0 ? chips : undefined}
          />
        </div>
      </aside>
    </>
  )
}
