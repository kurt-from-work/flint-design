'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Sparkles, Table2, FileText, MessageCircle, ClipboardList, BookOpen, BarChart3, Users } from 'lucide-react'
import { IconPencilPlus } from '@tabler/icons-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { ChatBox } from '@/client/components/chat/chat-box'
import { ChatMessage } from '@/client/components/chat/chat-message'
import { useRole } from '@/client/components/role-context'
import type { Role } from '@/common/types'

interface SparkyPanelProps { isOpen: boolean; onClose: () => void; sidebarCollapsed: boolean }

interface RecentItem { id: string; icon: 'table' | 'file' | 'message' | 'clipboard' | 'chart' | 'book' | 'users'; color: 'peach' | 'blue' | 'green' | 'purple'; title: string; type: string; time: string }

interface Message { id: string; role: 'user' | 'assistant'; content: string }

interface MockSession { name: string; messages: Message[] }

/* ── Mock session data for returning users ── */
const returningUserSessions: Record<Role, MockSession> = {
  teacher: {
    name: 'Grading Rubric',
    messages: [
      { id: 'h1', role: 'user', content: 'Can you help me create a rubric for the cell division lab report?' },
      { id: 'h2', role: 'assistant', content: "Here's a draft rubric for the Cell Division Lab Report with 4 criteria:\n\n**Scientific Accuracy (30%)** — correct identification of mitosis phases, accurate descriptions of cellular processes\n\n**Lab Procedure (25%)** — proper documentation of methods, materials list, safety protocols followed\n\n**Data Analysis & Diagrams (25%)** — labeled diagrams of each phase, data tables completed, microscope observations recorded\n\n**Conclusion (20%)** — connects observations to concepts, addresses hypothesis, suggests improvements\n\nEach criterion scored 1\u20134. Want me to adjust the weights or export this for your Honors Bio class?" },
      { id: 'h3', role: 'user', content: 'Can you add a section for proper diagram labeling? Some students have been skipping labels.' },
      { id: 'h4', role: 'assistant', content: "Good call \u2014 I've added a **Diagram Labeling (10%)** criterion and adjusted the weights:\n\n- All cell structures labeled correctly\n- Phase names included on each diagram\n- Arrows or annotations showing key processes\n- Neat, legible labels with leader lines\n\nUpdated weights: Scientific Accuracy 25%, Lab Procedure 20%, Data Analysis 20%, Diagram Labeling 10%, Conclusion 15%. Want me to assign this to Honors Biology?" },
    ],
  },
  admin: {
    name: 'Monthly Engagement Report',
    messages: [
      { id: 'h1', role: 'user', content: 'Pull the engagement data for February \u2014 I need it for the board meeting next week.' },
      { id: 'h2', role: 'assistant', content: "Here's the February engagement summary for Chilton Preparatory:\n\n**Overall:** 847 activities completed across 12 active teachers, up 14% from January.\n\n**Top performers:** Ms. Rodriguez (Chemistry) \u2014 94% student completion rate. Mr. Park (English) \u2014 89%.\n\n**Areas to watch:** 7th grade math dropped 12% in participation since mid-February. Two teachers haven't created new activities in 3+ weeks.\n\nWant me to generate the full PDF report or dig into a specific department?" },
      { id: 'h3', role: 'user', content: "What's going on with the 7th grade math drop?" },
      { id: 'h4', role: 'assistant', content: "The drop correlates with the transition to the fractions unit that started Feb 10:\n\n- Pre-unit average completion: 86%\n- Post-unit start: 74% and declining\n- 8 students haven't completed any activities since Feb 15\n\nThis pattern is common when content difficulty spikes. I'd suggest checking in with Mr. Davis about whether the activities are scaffolded appropriately \u2014 or I can draft some differentiated practice activities for the unit." },
    ],
  },
  student: {
    name: 'Chemistry Study Guide',
    messages: [
      { id: 'h1', role: 'user', content: 'I need to study for the periodic table trends quiz on Friday. Where should I start?' },
      { id: 'h2', role: 'assistant', content: "Let's build a study plan for periodic table trends! Key concepts:\n\n1. **Atomic radius** \u2014 increases down a group, decreases across a period\n2. **Ionization energy** \u2014 opposite of atomic radius pattern\n3. **Electronegativity** \u2014 increases up and to the right (fluorine is highest)\n4. **Electron affinity** \u2014 similar to electronegativity trend\n\nStart with atomic radius since it's the foundation for the others. Want me to quiz you, or would you prefer a concept walkthrough first?" },
      { id: 'h3', role: 'user', content: 'Quiz me! Start with something medium difficulty.' },
      { id: 'h4', role: 'assistant', content: "Here's your first question:\n\n**Arrange these elements in order of increasing atomic radius: Na, Mg, K, Ca**\n\nTake your time \u2014 think about both the period and group trends. Let me know your answer!" },
    ],
  },
  parent: {
    name: "Paris's Chemistry Progress",
    messages: [
      { id: 'h1', role: 'user', content: 'How is Paris doing in chemistry this month?' },
      { id: 'h2', role: 'assistant', content: "Paris is doing well in Honors Chemistry:\n\n**Current grade:** 87% (B+), up 3 points from January\n\n**Strengths:** Scored 94% on the atomic structure unit test, all homework submitted on time.\n\n**Areas for growth:** Lab report scores averaging 78% \u2014 her teacher noted conclusions could include more detailed analysis.\n\n**Upcoming:** Periodic Table Trends Quiz this Friday, Stoichiometry Problem Set due next Wednesday.\n\nWant more detail on anything, or should I check on Eli too?" },
      { id: 'h3', role: 'user', content: "What about Eli's math? He mentioned struggling with it." },
      { id: 'h4', role: 'assistant', content: "Eli's 7th grade math is worth watching:\n\n**Current grade:** 74% (C), down from 81% in January\n\nThe drop started with the fractions and ratios unit. Eli hasn't completed the last two practice activities, and quiz scores are averaging 68% on this unit.\n\n**Teacher note from Mr. Davis:** \"Eli participates in class but rushes through written work. Would benefit from extra practice on fraction operations.\"\n\nI can suggest study activities for Eli, or would you like to message Mr. Davis about extra support?" },
    ],
  },
}

/* ── Mock session data for new users ── */
const newUserSessions: Record<Role, MockSession> = {
  teacher: {
    name: 'Welcome session',
    messages: [
      { id: 'w1', role: 'assistant', content: "Welcome to Flint, Max! I'm Sparky, your AI teaching assistant. Here's how I can help:\n\n**Create content** \u2014 quizzes, worksheets, rubrics, and interactive activities aligned to your curriculum\n\n**Grade & give feedback** \u2014 I'll help review student work and write personalized comments\n\n**Plan lessons** \u2014 tell me your topic and I'll draft a lesson plan with activities\n\n**Track progress** \u2014 I'll surface insights about which students need support\n\nTo get the most out of Flint, I'd recommend **building out your classes first** so I can personalize everything. You can also browse the activity library for ready-made content.\n\nWhat would you like to do first?" },
    ],
  },
  admin: {
    name: 'Welcome session',
    messages: [
      { id: 'w1', role: 'assistant', content: "Welcome to Flint! I'm Sparky, your school's AI assistant. Here's what I can help with:\n\n**Analytics & reports** \u2014 engagement data, grade trends, and board-ready reports\n\n**Curriculum management** \u2014 upload standards and track coverage across classes\n\n**Staff oversight** \u2014 see teacher activity and how students are responding\n\n**School-wide insights** \u2014 I'll flag areas needing attention and celebrate wins\n\nTo get Chilton Preparatory set up, I'd recommend:\n\n1. **Connect Edlink** \u2014 sync your LMS for automatic roster and grade imports\n2. **Invite your teachers** \u2014 so they can start creating AI-powered activities\n3. **Upload curriculum standards** \u2014 for alignment tracking across classes\n\nWhat would you like to do first?" },
    ],
  },
  student: {
    name: 'Welcome session',
    messages: [
      { id: 'w1', role: 'assistant', content: "Hey Paris! I'm Sparky, your AI study buddy. Here's how I can help:\n\n**Homework help** \u2014 I'll explain concepts step by step without giving away the answer\n\n**Quiz me** \u2014 I can create practice quizzes on any topic for test prep\n\n**Study plans** \u2014 tell me what's coming up and I'll build a schedule\n\n**Essay feedback** \u2014 share a draft and I'll give suggestions to improve it\n\nYour teachers will assign activities through Flint too \u2014 you'll see them on your home page.\n\nWhat would you like to do first?" },
    ],
  },
  parent: {
    name: 'Welcome session',
    messages: [
      { id: 'w1', role: 'assistant', content: "Welcome, David! I'm Sparky, and I'll help you stay connected to your children's education.\n\n**Progress updates** \u2014 ask me how Paris or Eli are doing in any class\n\n**Upcoming deadlines** \u2014 I'll keep you informed about tests, projects, and assignments\n\n**Teacher feedback** \u2014 I can summarize what teachers have said about your children's work\n\n**Insights** \u2014 I'll flag anything that needs attention, like grade drops or missed assignments\n\nYou're connected to **Paris** (11th grade) and **Eli** (7th grade) at Chilton Preparatory.\n\nWhat would you like to do first?" },
    ],
  },
}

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

const sparkyResponses = [
  "I'd be happy to help with that! Let me think about the best approach...",
  "Great question! Let me look into that for you...",
  "Sure thing \u2014 here's what I'm thinking...",
  "Absolutely! Let me work on that...",
  "Good idea! Let me help you with that...",
]

export function SparkyPanel({ isOpen, onClose, sidebarCollapsed }: SparkyPanelProps) {
  const { role, user, isNewUser } = useRole()
  const [isExpanded, setIsExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentConversation, setCurrentConversation] = useState<string | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const recentItems = recentItemsByRole[role]
  // Initialize conversation from mock data on role/newUser change
  useEffect(() => {
    const session = isNewUser ? newUserSessions[role] : returningUserSessions[role]
    setMessages(session.messages)
    setCurrentConversation(session.name)
  }, [role, isNewUser])

  useEffect(() => { if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight }, [messages])

  const handleSend = (value: string) => {
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', content: value }])
    setTimeout(() => {
      const response = sparkyResponses[Math.floor(Math.random() * sparkyResponses.length)]
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }])
    }, 1000)
  }

  const handleNewConversation = () => {
    setMessages([{ id: 'new', role: 'assistant', content: 'Hey! What would you like to work on?' }])
    setCurrentConversation(null)
    setDropdownOpen(false)
  }
  const handleSelectConversation = (item: RecentItem) => { setCurrentConversation(item.title); setMessages([{ id: '1', role: 'assistant', content: `Continuing our conversation about "${item.title}"...` }]); setDropdownOpen(false) }

  return (
    <>
      <div className={cn('fixed inset-0 bg-black/30 z-[1001] transition-opacity duration-200 lg:hidden', isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none hidden')} onClick={onClose} />
      <aside aria-label="Sparky AI assistant" className={cn('fixed top-0 right-0 h-screen bg-[#FFFDFB] dark:bg-background border-l border-border z-[1002] flex flex-col transition-[transform,width] duration-250 ease-in-out', isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0', isExpanded ? (sidebarCollapsed ? 'w-[calc(100vw-56px)]' : 'w-[calc(100vw-231px)]') : 'w-[400px]', 'max-md:w-full')}>
        <div className="flex items-center justify-between p-4 border-b border-border relative shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-transparent border border-border rounded-full py-1 pl-1 pr-2.5 cursor-pointer transition-all hover:bg-secondary hover:border-muted-foreground" onClick={() => setDropdownOpen(!dropdownOpen)} aria-expanded={dropdownOpen} aria-label="Switch conversation">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sparky.png`} alt="Sparky" className="w-7 h-7 rounded-full object-cover" />
              {currentConversation && <span className="text-sm font-medium text-foreground">{currentConversation}</span>}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <TooltipProvider delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground" onClick={handleNewConversation} aria-label="New session">
                    <IconPencilPlus className="size-[18px]" stroke={1.75} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={4}>New session</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground" aria-label="Train Sparky">
                    <Sparkles className="size-[18px]" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={4}>Train Sparky</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          {dropdownOpen && (
            <div className="absolute top-full left-4 right-4 mt-1 bg-card border border-border rounded-xl shadow-lg z-[100] max-h-[300px] overflow-y-auto">
              <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-secondary border-b border-border" onClick={handleNewConversation}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-secondary text-foreground"><IconPencilPlus className="size-3.5" stroke={1.75} /></div>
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
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              avatar={message.role === 'user' ? user.avatar : undefined}
              name={message.role === 'user' ? user.name : 'Sparky'}
              className="mb-4"
            />
          ))}
        </div>
        <div className={cn('px-4 pt-2 pb-3', isExpanded && 'flex flex-col items-center')}>
          <ChatBox
            placeholder="Reply..."
            onSend={handleSend}
            className={cn(isExpanded && 'max-w-[72ch] w-full')}
          />
          <p className={cn('text-[11px] text-muted-foreground mt-2 text-center', isExpanded && 'max-w-[72ch] w-full')}>
            Use / to add an action and @ to describe a member
          </p>
        </div>
      </aside>
    </>
  )
}
