'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Search,
  ArrowUpDown,
  Plus,
  Paperclip,
  Mic,
  ArrowUp,
  GitBranch,
  UserPlus,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface Brainstorm {
  id: string
  title: string
  preview: string
  time: string
  summary: string
  actionItems: string[]
}

const brainstorms: Brainstorm[] = [
  {
    id: '1',
    title: 'Create Grading Rubric',
    preview: 'I need help creating a comprehensive grading rubric for...',
    time: '4 days ago',
    summary:
      'This brainstorm focused on creating a comprehensive grading rubric for AP English essays. We discussed key criteria including thesis quality, evidence usage, analysis depth, and writing mechanics.',
    actionItems: [
      'Draft rubric with 4 scoring categories (1-4 scale)',
      'Include exemplar responses for each score level',
      'Add specific feedback templates for common issues',
      'Review alignment with AP College Board standards',
    ],
  },
  {
    id: '2',
    title: 'Physics Lab Safety Protocol',
    preview: 'Can we review the safety protocols for the upcoming...',
    time: '1 week ago',
    summary:
      'Reviewed and updated lab safety protocols for the air resistance experiment. Covered equipment handling, safety gear requirements, and emergency procedures.',
    actionItems: [
      'Update safety checklist for air resistance lab',
      'Order additional safety goggles (12 units)',
      'Schedule safety briefing for Thursday',
    ],
  },
  {
    id: '3',
    title: 'Differentiated Instruction Strategies',
    preview: "Let's brainstorm ways to differentiate instruction for...",
    time: '2 weeks ago',
    summary:
      'Explored strategies for differentiated instruction in mixed-ability classrooms. Focused on tiered assignments, flexible grouping, and choice boards.',
    actionItems: [
      'Create tiered assignment templates',
      'Design 3 choice boards for next unit',
      'Set up flexible grouping spreadsheet',
    ],
  },
  {
    id: '4',
    title: 'End-of-Year Project Ideas',
    preview: 'I want to create an engaging end-of-year project...',
    time: '3 weeks ago',
    summary:
      'Brainstormed creative end-of-year project ideas that incorporate multiple physics concepts. Students will design and build simple machines.',
    actionItems: [
      'Write project brief and requirements',
      'Create materials list and budget',
      'Design peer evaluation rubric',
    ],
  },
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function BrainstormsPage() {
  const [selectedId, setSelectedId] = useState(brainstorms[0].id)
  const [searchQuery, setSearchQuery] = useState('')
  const [chatMode, setChatMode] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [mobileShowDetail, setMobileShowDetail] = useState(false)
  const inputRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const selected = brainstorms.find((b) => b.id === selectedId) || brainstorms[0]

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: inputValue.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    if (inputRef.current) inputRef.current.textContent = ''

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: "That's a great point! Let me build on that idea..." },
      ])
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSelect = (id: string) => {
    setSelectedId(id)
    setChatMode(false)
    setMessages([])
    setMobileShowDetail(true)
  }

  const filteredBrainstorms = brainstorms.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-full">
      {/* Left Panel - Brainstorm List */}
      <div className={cn('w-full md:w-[280px] lg:w-[320px] flex-shrink-0 border-r border-border flex flex-col', mobileShowDetail && 'max-md:hidden')}>
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search brainstorms"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground placeholder:text-muted-foreground"
              />
            </div>
            <button className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground cursor-pointer transition-all hover:bg-accent/10">
              <ArrowUpDown className="size-[18px]" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredBrainstorms.map((brainstorm) => (
            <div
              key={brainstorm.id}
              className={cn(
                'px-4 py-3 cursor-pointer border-b border-border transition-colors',
                'hover:bg-accent/10',
                selectedId === brainstorm.id && 'bg-accent/20'
              )}
              onClick={() => handleSelect(brainstorm.id)}
            >
              <div className="text-sm font-medium text-foreground mb-1 truncate">{brainstorm.title}</div>
              <div className="text-xs text-muted-foreground truncate">{brainstorm.preview}</div>
              <div className="text-[11px] text-muted-foreground mt-1">{brainstorm.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Detail/Chat */}
      <div className={cn('flex-1 flex flex-col', !mobileShowDetail && 'max-md:hidden')}>
        {/* Mobile Back Button */}
        <button
          className="md:hidden flex items-center gap-2 px-4 py-3 text-sm text-primary font-medium border-b border-border bg-transparent border-none cursor-pointer"
          onClick={() => setMobileShowDetail(false)}
        >
          <ArrowLeft className="size-4" /> Back
        </button>

        {!chatMode ? (
          /* Summary View */
          <div className="flex-1 overflow-y-auto p-6 md:p-8" ref={contentRef}>
            <div className="max-w-[700px] mx-auto">
              <h1 className="text-xl font-bold text-foreground mb-4">{selected.title}</h1>
              <div className="flex items-center gap-3 mb-6">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground bg-card cursor-pointer transition-all hover:bg-accent/10 hover:border-muted-foreground">
                  <GitBranch className="size-3.5" /> Branch
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground bg-card cursor-pointer transition-all hover:bg-accent/10 hover:border-muted-foreground">
                  <UserPlus className="size-3.5" /> Add members
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
                  Summary
                </h3>
                <p className="text-sm text-foreground leading-relaxed">{selected.summary}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-[0.5px] mb-3">
                  Action Items
                </h3>
                <ul className="space-y-2">
                  {selected.actionItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                      <input type="checkbox" className="mt-1 w-4 h-4 rounded border-border accent-primary cursor-pointer" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card
                className="cursor-pointer transition-all hover:border-primary hover:shadow-md"
                onClick={() => setChatMode(true)}
              >
                <CardContent className="p-5 text-center">
                  <div className="text-sm font-semibold text-foreground mb-1">Continue this brainstorm</div>
                  <div className="text-xs text-muted-foreground">Pick up where you left off with Sparky</div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* Chat View */
          <>
            <div className="flex-1 overflow-y-auto p-6" ref={contentRef}>
              <div className="max-w-[700px] mx-auto">
                {messages.length === 0 && (
                  <div className="text-center py-10">
                    <div className="text-sm text-muted-foreground">Continuing: {selected.title}</div>
                  </div>
                )}
                {messages.map((msg) => (
                  <div key={msg.id} className={cn('flex mb-4', msg.role === 'user' && 'justify-end')}>
                    <div className="flex flex-col max-w-[80%]">
                      <div
                        className={cn(
                          'px-4 py-3 rounded-2xl text-sm leading-relaxed',
                          msg.role === 'assistant'
                            ? 'bg-accent/20 text-foreground rounded-tl-sm'
                            : 'bg-foreground text-background rounded-tr-sm'
                        )}
                      >
                        {msg.content}
                      </div>
                      {msg.role === 'assistant' && (
                        <div className="flex gap-1 mt-1 ml-1">
                          <button className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground bg-transparent border-none cursor-pointer hover:bg-accent/10">
                            <ThumbsUp className="size-3.5" />
                          </button>
                          <button className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground bg-transparent border-none cursor-pointer hover:bg-accent/10">
                            <ThumbsDown className="size-3.5" />
                          </button>
                          <button className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground bg-transparent border-none cursor-pointer hover:bg-accent/10">
                            <Copy className="size-3.5" />
                          </button>
                          <button className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground bg-transparent border-none cursor-pointer hover:bg-accent/10">
                            <RefreshCw className="size-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-border">
              <div className="max-w-[700px] mx-auto">
                <div className="rounded-xl border border-border bg-card overflow-hidden">
                  <div
                    ref={inputRef}
                    className="px-4 py-3 min-h-[40px] max-h-[120px] overflow-y-auto text-sm outline-none text-foreground empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:pointer-events-none"
                    contentEditable
                    data-placeholder="Continue brainstorming..."
                    onInput={(e) => setInputValue(e.currentTarget.textContent || '')}
                    onKeyDown={handleKeyDown}
                  />
                  <div className="flex justify-between items-center px-3 py-2 border-t border-border bg-muted/30">
                    <div className="flex gap-0.5">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground hover:bg-accent/10 hover:text-foreground">
                        <Plus className="size-[18px]" />
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground hover:bg-accent/10 hover:text-foreground">
                        <Paperclip className="size-[18px]" />
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer border-none bg-transparent text-muted-foreground hover:bg-accent/10 hover:text-foreground">
                        <Mic className="size-[18px]" />
                      </button>
                    </div>
                    <button
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-white border-none cursor-pointer transition-all',
                        inputValue ? 'bg-primary hover:bg-primary/90' : 'bg-muted text-muted-foreground cursor-default'
                      )}
                      onClick={handleSend}
                      disabled={!inputValue}
                    >
                      <ArrowUp className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
