'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { ChevronDown, Sparkles, Table2, FileText, MessageCircle, ClipboardList, BookOpen, BarChart3, Users } from 'lucide-react'
import { IconPencilPlus, IconMaximize, IconMinimize, IconX } from '@tabler/icons-react'
import { usePathname } from 'next/navigation'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { ChatBox } from '@/client/components/chat/chat-box'
import { ChatMessage } from '@/client/components/chat/chat-message'
import { useRole } from '@/client/components/role-context'
import type { Role } from '@/common/types'

interface SparkyPanelProps {
  isOpen: boolean
  onClose: () => void
  sidebarCollapsed: boolean
  pendingPrompt?: string | null
  pendingIsVideoRequest?: boolean
  onPromptConsumed?: () => void
  isExpanded: boolean
  onExpandedChange: (expanded: boolean) => void
}

interface RecentItem { id: string; icon: 'table' | 'file' | 'message' | 'clipboard' | 'chart' | 'book' | 'users'; color: 'peach' | 'blue' | 'green' | 'purple'; title: string; type: string; time: string }

interface Message { id: string; role: 'user' | 'assistant'; content: string; animation?: 'wiggle' | 'thought-bubble' | 'text-stream'; contentType?: 'text' | 'video'; videoSrc?: string }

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

/* ── Tip messages that rotate below the chatbox ── */
const tipMessages = [
  'Use / to add an action and @ to describe a member',
  'Drag any file here and Sparky will analyze it',
  'Sparky can now generate videos on any subject',
  'Tell Sparky if you need it to remember something forever',
  'Use Command+K to search or just ask Sparky',
]

/* ── Role-aware mock responses for capability cards + quick starts ── */
const capabilityResponses: Record<string, Record<Role, string>> = {
  'audio overview': {
    teacher: "I'll create an audio overview for your class! What topic should I cover, and how long should it be?",
    student: "I'll create an audio overview for you! What topic would you like me to explain?",
    admin: "I can generate audio overviews for your school. What topic should it cover?",
    parent: "I can create an audio overview on any topic. What would you like to learn about?",
  },
  'video overview': {
    teacher: "Let's make a video overview! Tell me the topic and I'll create an engaging visual walkthrough for your students.",
    student: "A video overview, nice choice! What topic should I make it about?",
    admin: "I can create video overviews for the school. What topic and audience?",
    parent: "I can create a video overview on any topic. What are you curious about?",
  },
  'mind map': {
    teacher: "I'll build a mind map to help your students visualize the connections. What's the central topic?",
    student: "Mind maps are great for seeing the big picture! What topic should I map out for you?",
    admin: "I can create organizational mind maps. What concept should be at the center?",
    parent: "I'll create a mind map to help visualize ideas. What topic?",
  },
  'report': {
    teacher: "I can generate a report with data and analysis. What should the report cover?",
    student: "I'll help you write a report! What's the topic and any requirements from your teacher?",
    admin: "I'll draft a report for you. What data or topic should it cover?",
    parent: "I can summarize information into a report. What would you like to know about?",
  },
  'flashcard': {
    teacher: "I'll create a flashcard set for your students! What topic and how many cards?",
    student: "Flashcards are perfect for memorization! What subject should I create them for?",
    admin: "I can create flashcard sets for any subject. What topic?",
    parent: "I can create study flashcards. What topic should they cover?",
  },
  'quiz': {
    teacher: "I'll build a quiz for your class! What topic, and what format \u2014 multiple choice, short answer, or mixed?",
    student: "Let's do a quiz! What topic should I test you on, and how hard should I make it?",
    admin: "I can generate quizzes for any subject. What topic and difficulty level?",
    parent: "I can create a practice quiz. What subject should it cover?",
  },
  'infographic': {
    teacher: "I'll design an infographic for your class! What topic should it visualize?",
    student: "Infographics make complex topics click! What should I visualize for you?",
    admin: "I can create data-driven infographics. What should it display?",
    parent: "I'll create a visual infographic. What topic interests you?",
  },
  'slide deck': {
    teacher: "I'll put together a slide deck for your lesson! What's the topic and how many slides?",
    student: "I'll create a slide deck for you! What topic is your presentation on?",
    admin: "I can build a presentation deck. What's the topic and audience?",
    parent: "I'll create a slide deck. What topic should it cover?",
  },
  'data table': {
    teacher: "I'll create a data table for your class! What data should it organize?",
    student: "A data table will help organize your information! What data should I structure?",
    admin: "I can create data tables and comparisons. What data should I organize?",
    parent: "I'll create a structured data table. What information should it contain?",
  },
}

const genericResponses = [
  "Great question! Let me help you with that. Can you give me a bit more detail?",
  "I'd love to help! Let me think about the best approach for this...",
  "Sure thing \u2014 here's what I'm thinking. Let me work on that for you...",
  "Absolutely! Let me pull that together. One moment...",
  "Good idea! Let me help you with that right away...",
]

function getContextualResponse(prompt: string, role: Role): string {
  const lower = prompt.toLowerCase()
  for (const [key, responses] of Object.entries(capabilityResponses)) {
    if (lower.includes(key)) return responses[role]
  }
  return genericResponses[Math.floor(Math.random() * genericResponses.length)]
}

export function SparkyPanel({ isOpen, onClose, sidebarCollapsed, pendingPrompt, pendingIsVideoRequest, onPromptConsumed, isExpanded, onExpandedChange }: SparkyPanelProps) {
  const { role, user, isNewUser } = useRole()
  const pathname = usePathname()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [currentConversation, setCurrentConversation] = useState<string | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [tipIndex, setTipIndex] = useState(0)
  const [tipPhase, setTipPhase] = useState<'in' | 'out'>('in')

  const recentItems = recentItemsByRole[role]
  // Initialize conversation from mock data on role/newUser change
  useEffect(() => {
    const session = isNewUser ? newUserSessions[role] : returningUserSessions[role]
    setMessages(session.messages)
    setCurrentConversation(session.name)
  }, [role, isNewUser])

  // Auto-collapse expanded panel on navigation
  useEffect(() => { onExpandedChange(false) }, [pathname, onExpandedChange])

  useEffect(() => { if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight }, [messages])

  // Rotating tip messages — 30-second interval
  useEffect(() => {
    const interval = setInterval(() => {
      setTipPhase('out')
      setTimeout(() => {
        setTipIndex((prev) => (prev + 1) % tipMessages.length)
        setTipPhase('in')
      }, 600)
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  // Animated send flow: user message (wiggle) → thought bubble → response (stream)
  const sendWithAnimation = useCallback((prompt: string, options?: { isVideoRequest?: boolean }) => {
    const userMsg: Message = {
      id: `prompt-${Date.now()}`,
      role: 'user',
      content: prompt,
      animation: 'wiggle',
    }
    setMessages((prev) => [...prev, userMsg])

    const thoughtId = `thought-${Date.now()}`
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: thoughtId, role: 'assistant', content: '\u{1F4AD}', animation: 'thought-bubble' },
      ])
      setTimeout(() => {
        setMessages((prev) => {
          const withoutThought = prev.filter((m) => m.id !== thoughtId)
          if (options?.isVideoRequest) {
            return [
              ...withoutThought,
              {
                id: `resp-${Date.now()}`,
                role: 'assistant' as const,
                content: "Here's your custom Flint walkthrough! Click to watch:",
                contentType: 'video' as const,
                videoSrc: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/97dde5bd-b3ad-4a5d-a8f0-1a0c6c2fc1da.mp4`,
                animation: 'text-stream' as const,
              },
            ]
          }
          return [
            ...withoutThought,
            {
              id: `resp-${Date.now()}`,
              role: 'assistant' as const,
              content: getContextualResponse(prompt, role),
              animation: 'text-stream' as const,
            },
          ]
        })
      }, 500)
    }, 300)
  }, [role])

  // Handle programmatic sends from quick start / capability cards
  useEffect(() => {
    if (pendingPrompt && isOpen) {
      sendWithAnimation(pendingPrompt, { isVideoRequest: pendingIsVideoRequest || false })
      onPromptConsumed?.()
    }
  }, [pendingPrompt, isOpen, sendWithAnimation, onPromptConsumed, pendingIsVideoRequest])

  const handleSend = (value: string) => {
    sendWithAnimation(value)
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
      <aside aria-label="Sparky AI assistant" className={cn('fixed top-0 right-0 h-screen bg-[#FFFDFB] dark:bg-background border-l border-border z-[1002] flex flex-col transition-[transform,width] duration-250 ease-in-out', isOpen ? 'translate-x-0' : 'translate-x-full', isExpanded ? (sidebarCollapsed ? 'w-[calc(100vw-56px)]' : 'w-[calc(100vw-231px)]') : 'w-[400px]', 'max-md:w-full')}>
        <div className="flex items-center justify-between p-4 border-b border-border relative shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-2">
            <TooltipProvider delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground" aria-label="Train Sparky">
                    <Sparkles className="size-[18px]" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={4} className="z-[1100]">Train Sparky</TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
                  <button
                    onClick={() => onExpandedChange(!isExpanded)}
                    className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground"
                    aria-label={isExpanded ? 'Minimize panel' : 'Maximize panel'}
                  >
                    {isExpanded ? (
                      <IconMinimize className="size-[18px]" stroke={1.75} />
                    ) : (
                      <IconMaximize className="size-[18px]" stroke={1.75} />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={4} className="z-[1100]">{isExpanded ? 'Minimize' : 'Maximize'}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-lg border-none bg-transparent text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-secondary hover:text-foreground"
                    aria-label="Close Sparky"
                  >
                    <IconX className="size-[18px]" stroke={1.75} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={4} className="z-[1100]">Close</TooltipContent>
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
              animation={message.animation}
              contentType={message.contentType}
              videoSrc={message.videoSrc}
              onVideoClick={(src) => window.dispatchEvent(new CustomEvent('play-video', { detail: { src } }))}
            />
          ))}
        </div>
        <div className={cn('px-4 pt-2 pb-3', isExpanded && 'flex flex-col items-center')}>
          <ChatBox
            placeholder="Reply..."
            onSend={handleSend}
            className={cn(isExpanded && 'max-w-[72ch] w-full')}
          />
          <p
            key={tipIndex}
            className={cn(
              'text-[11px] text-muted-foreground mt-2 text-center',
              tipPhase === 'in' ? 'animate-tip-in' : 'animate-tip-out',
              isExpanded && 'max-w-[72ch] w-full'
            )}
          >
            {tipMessages[tipIndex]}
          </p>
        </div>
      </aside>
    </>
  )
}
