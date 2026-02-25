'use client'

import { useState } from 'react'
import { Plus, MessageCircle, Clock, List } from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ChatBox } from '@/client/components/chat/chat-box'
import { cn } from '@/lib/utils'
import { useRole } from '@/client/components/role-context'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import type { BrainstormConversation } from '@/common/types'

const mockBrainstorms: BrainstormConversation[] = [
  // Chemistry
  { id: '1', title: 'Periodic trends teaching strategies', preview: 'Looking for creative ways to help students visualize and remember periodic trends. Want to move beyond rote memorization of electronegativity and atomic radius.', updatedAt: '2 hours ago', messageCount: 12 },
  { id: '2', title: 'Lab safety protocol review', preview: 'Need to update our chemistry lab safety handbook for the spring semester. Want to address common student mistakes and add QR-code safety stations.', updatedAt: '1 day ago', messageCount: 8 },
  { id: '3', title: 'Stoichiometry teaching approach', preview: 'Students consistently struggle with mole-to-mole conversions. Brainstorming scaffolded problem sets and real-world analogies to make stoichiometry click.', updatedAt: '3 days ago', messageCount: 15 },
  { id: '4', title: 'Acid-base demo ideas for AP Chem', preview: 'Planning a demo day for the acid-base equilibrium unit. Need visually striking experiments that reinforce titration curves and buffer concepts.', updatedAt: '4 days ago', messageCount: 6 },
  { id: '5', title: 'Student misconceptions in chemical bonding', preview: 'Compiling the most common misconceptions my students have about ionic vs. covalent bonding. Want to design targeted formative assessments to address them.', updatedAt: '1 week ago', messageCount: 18 },
  // Biology
  { id: '6', title: 'Evolution evidence discussion strategies', preview: 'Need engaging discussion prompts for the evidence-of-evolution unit. Looking for ways to facilitate respectful, evidence-based classroom conversations.', updatedAt: '2 days ago', messageCount: 10 },
  { id: '7', title: 'Genetics lab design for 10th grade', preview: 'Designing a multi-day genetics lab that covers Mendelian inheritance through gel electrophoresis. Want it accessible for 10th graders without dumbing it down.', updatedAt: '5 days ago', messageCount: 14 },
  { id: '8', title: 'Ecology field trip planning — spring', preview: 'Planning a spring field trip to the local wetland preserve for the ecology unit. Need to coordinate data collection activities and align them with state standards.', updatedAt: '3 days ago', messageCount: 9 },
  { id: '9', title: 'Cell division animation tools', preview: 'Looking for interactive animation tools and simulations that clearly illustrate mitosis and meiosis. Want something students can manipulate, not just watch.', updatedAt: '1 week ago', messageCount: 7 },
  { id: '10', title: 'AP Bio exam prep strategy 2026', preview: 'The AP Bio exam is approaching and I want a structured review plan. Thinking about practice FRQs, concept mapping, and targeted review sessions for weak areas.', updatedAt: '6 days ago', messageCount: 20 },
  // Cross-subject
  { id: '11', title: 'Science fair judging criteria', preview: 'Developing a standardized rubric for the Chilton science fair. Need criteria that work across chemistry, biology, and physics projects without favoring any discipline.', updatedAt: '4 days ago', messageCount: 11 },
  { id: '12', title: 'Integrating Sparky into lab activities', preview: 'Exploring ways to use Sparky during lab activities for real-time student support. Want to set guardrails so it guides inquiry without giving away answers.', updatedAt: '2 days ago', messageCount: 16 },
]

const mockStudentBrainstorms: BrainstormConversation[] = [
  { id: 's1', title: 'Help with stoichiometry homework', preview: 'Working through mole-to-mole conversion problems from the Stoichiometry Problem Set. Need help understanding limiting reagents.', updatedAt: '1 hour ago', messageCount: 8 },
  { id: 's2', title: 'Explain cell division stages', preview: 'Studying the differences between mitosis and meiosis for the Cell Division Lab Report. The phases keep getting mixed up.', updatedAt: '3 hours ago', messageCount: 5 },
  { id: 's3', title: 'Study guide for chemistry midterm', preview: 'Creating a study plan for the Honors Chemistry midterm. Need to review periodic trends, bonding, and stoichiometry.', updatedAt: '1 day ago', messageCount: 12 },
  { id: 's4', title: 'Punnett square practice', preview: 'Practicing dihybrid crosses and calculating phenotype ratios for the Genetics quiz. The probability part is confusing.', updatedAt: '2 days ago', messageCount: 6 },
  { id: 's5', title: 'Lab report writing tips', preview: 'Need help structuring the discussion section of my Acid-Base Titration lab report. Not sure how to analyze the error sources.', updatedAt: '3 days ago', messageCount: 10 },
  { id: 's6', title: 'AP English essay outline', preview: 'Brainstorming thesis ideas for the comparative analysis essay on rhetorical strategies. Working through multiple angles.', updatedAt: '4 days ago', messageCount: 7 },
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const teacherMessages: Message[] = [
  { id: '1', role: 'user', content: 'What are the best ways to teach Newton\'s third law interactively?' },
  { id: '2', role: 'assistant', content: 'Great question! Here are some interactive approaches for teaching Newton\'s third law:\n\n1. **Balloon rockets** — Students tape a balloon to a straw threaded on a string and observe the action-reaction pair.\n\n2. **Skateboard push** — Two students on skateboards push off each other to demonstrate equal and opposite forces.\n\n3. **Water bottle rockets** — A classic that shows how expelling water creates thrust.\n\n4. **Force sensor pairs** — Use two force sensors to measure the forces when objects interact.\n\nWould you like me to develop any of these into a full lesson plan?' },
  { id: '3', role: 'user', content: 'Yes, let\'s develop the balloon rockets into a full lesson plan with a rubric.' },
  { id: '4', role: 'assistant', content: 'I\'d love to help with that! Here\'s a framework:\n\n**Balloon Rocket Lab — Newton\'s Third Law**\n\n**Objective:** Students will demonstrate understanding of Newton\'s third law through hands-on experimentation.\n\n**Materials:** Balloons, string, straws, tape, measuring tape, timer\n\n**Procedure:**\n1. Build a balloon rocket along the string\n2. Measure distance traveled with different balloon sizes\n3. Record observations and identify action-reaction force pairs\n\nShall I also create the rubric with specific criteria?' },
]

const studentMessages: Message[] = [
  { id: '1', role: 'user', content: 'I\'m stuck on this stoichiometry problem. How do I find the limiting reagent when I have 5g of Mg and 10g of HCl?' },
  { id: '2', role: 'assistant', content: 'Let\'s work through this step by step!\n\nFirst, write the balanced equation:\n**Mg + 2HCl → MgCl₂ + H₂**\n\nNow let\'s convert both reactants to moles:\n1. **Mg:** 5g ÷ 24.31 g/mol = 0.206 mol\n2. **HCl:** 10g ÷ 36.46 g/mol = 0.274 mol\n\nFrom the equation, we need 2 mol HCl for every 1 mol Mg. So for 0.206 mol Mg, we need 0.412 mol HCl.\n\nWe only have 0.274 mol HCl — that\'s less than 0.412! So **HCl is the limiting reagent.**\n\nDoes that make sense? Want to try another one?' },
  { id: '3', role: 'user', content: 'Yes that makes sense! Can you give me a similar practice problem?' },
]

export default function BrainstormsPage() {
  const { isStudent } = useRole()

  const brainstorms = isStudent ? mockStudentBrainstorms : mockBrainstorms
  const defaultMessages = isStudent ? studentMessages : teacherMessages

  const [selectedId, setSelectedId] = useState(brainstorms[0].id)
  const [messages, setMessages] = useState<Message[]>(defaultMessages)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  const selected = brainstorms.find((b) => b.id === selectedId)

  const handleSend = (value: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: 'user', content: value },
    ])
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: isStudent
          ? 'Great question! Let me help you work through that step by step...'
          : 'That\'s a great point! Let me think about how we can incorporate that into the lesson...'
        },
      ])
    }, 1000)
  }

  const handleSelectConversation = (id: string) => {
    setSelectedId(id)
    setMobileSheetOpen(false)
  }

  /* ── Shared conversation list ── */
  function ConversationList({ onSelect }: { onSelect: (id: string) => void }) {
    return (
      <div className="p-3 space-y-0.5">
        {brainstorms.map((brainstorm) => (
          <button
            key={brainstorm.id}
            onClick={() => onSelect(brainstorm.id)}
            className={cn(
              'w-full text-left p-3 rounded-lg cursor-pointer transition-all border-none',
              selectedId === brainstorm.id
                ? 'bg-secondary'
                : 'bg-transparent hover:bg-secondary/50'
            )}
          >
            <div className="text-sm font-medium text-foreground mb-1 truncate">{brainstorm.title}</div>
            <div className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-1.5">{brainstorm.preview}</div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-0.5"><Clock className="size-3" />{brainstorm.updatedAt}</span>
              <span className="flex items-center gap-0.5"><MessageCircle className="size-3" />{brainstorm.messageCount}</span>
            </div>
          </button>
        ))}
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Brainstorms"
        subtitle={isStudent ? 'Chat with Sparky to explore ideas and get help.' : 'Explore ideas with Sparky.'}
        actions={
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            New brainstorm
          </button>
        }
      />

      {/* Split panel layout */}
      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 160px)' }}>
        {/* Left: Conversation list (desktop) */}
        <div className="w-[300px] flex-shrink-0 border-r border-border overflow-y-auto bg-card max-md:hidden">
          <ConversationList onSelect={handleSelectConversation} />
        </div>

        {/* Right: Conversation detail */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Conversation header */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-border flex-shrink-0">
            {/* Mobile conversation picker trigger */}
            <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
              <SheetTrigger asChild>
                <button className="md:hidden flex items-center gap-2 text-sm font-semibold text-foreground bg-transparent border-none cursor-pointer p-0">
                  <List className="size-4 text-muted-foreground" />
                  {selected?.title}
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[320px] p-0">
                <SheetHeader className="px-4 py-3 border-b border-border">
                  <SheetTitle className="text-sm">Conversations</SheetTitle>
                </SheetHeader>
                <div className="overflow-y-auto h-full">
                  <ConversationList onSelect={handleSelectConversation} />
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop title */}
            <h2 className="text-sm font-semibold text-foreground max-md:hidden">{selected?.title}</h2>
            <span className="text-xs text-muted-foreground">{selected?.messageCount} messages</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={cn('flex', msg.role === 'user' && 'justify-end')}>
                {msg.role === 'assistant' && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/images/sparky.png" alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0 mr-2 mt-1" />
                )}
                <div className={cn(
                  'px-4 py-3 rounded-2xl text-sm leading-relaxed max-w-[80%] whitespace-pre-wrap',
                  msg.role === 'assistant'
                    ? 'bg-secondary text-foreground rounded-tl-sm'
                    : 'bg-foreground text-background rounded-tr-sm'
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* ChatBox */}
          <div className="p-4 border-t border-border flex-shrink-0">
            <ChatBox
              placeholder={isStudent ? 'Ask Sparky for help...' : 'Continue the brainstorm...'}
              onSubmit={handleSend}
              showCamera={false}
            />
          </div>
        </div>
      </div>
    </>
  )
}
