'use client'

import { useState, useRef, useEffect } from 'react'
import {
  IconPlus,
  IconPaperclip,
  IconMicrophone,
  IconArrowUp,
  IconMessageCircle,
  IconSearch,
  IconArrowsSort,
  IconGitBranch,
  IconUsersPlus,
  IconArrowLeft,
  IconThumbUp,
  IconThumbDown,
  IconCopy,
  IconRefresh,
  IconFileText
} from '@tabler/icons-react'

interface Brainstorm {
  id: string
  title: string
  time: string
  summary: string
  actionItems: string[]
  createdAt: Date
}

const brainstormsList: Brainstorm[] = [
  {
    id: '1',
    title: 'Create Grading Rubric',
    time: '5 days ago',
    summary: 'Discussion about creating a comprehensive grading rubric for student essays, focusing on clarity, organization, evidence, and grammar criteria. The rubric will use a 4-point scale with specific descriptors for each performance level.',
    actionItems: [
      'Create 4-point scale for each criterion',
      'Add specific examples for each performance level',
      'Share rubric draft with department for feedback',
      'Test rubric on sample student work'
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  },
  {
    id: '2',
    title: 'Teaching French Independence',
    time: '1 week ago',
    summary: 'Planning a lesson on the French Independence movement, including key historical figures and events.',
    actionItems: [
      'Research primary sources',
      'Create timeline activity',
      'Design group discussion questions'
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: '3',
    title: 'French Language Learning',
    time: '2 months ago',
    summary: 'Strategies for teaching French vocabulary and grammar to beginners.',
    actionItems: [
      'Create vocabulary flashcards',
      'Design interactive exercises',
      'Plan speaking practice sessions'
    ],
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
  },
  {
    id: '4',
    title: 'Cold War Activities',
    time: '2 months ago',
    summary: 'Interactive activities for teaching about the Cold War era.',
    actionItems: [
      'Create debate activity',
      'Design map exercise',
      'Collect primary source documents'
    ],
    createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000)
  },
  {
    id: '5',
    title: 'Learn about Joan of Arc',
    time: '3 months ago',
    summary: 'Lesson planning for teaching about Joan of Arc and medieval France.',
    actionItems: [
      'Research historical accuracy',
      'Create character analysis worksheet',
      'Plan documentary viewing'
    ],
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
  }
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

type SortOption = 'newest' | 'oldest' | 'az' | 'za'

export default function BrainstormsPage() {
  const [selectedBrainstorm, setSelectedBrainstorm] = useState<Brainstorm | null>(brainstormsList[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState<SortOption>('newest')
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [isChatMode, setIsChatMode] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [viewingSummary, setViewingSummary] = useState(true)
  const inputRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Filter and sort brainstorms
  const filteredBrainstorms = brainstormsList
    .filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortOption) {
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime()
        case 'az':
          return a.title.localeCompare(b.title)
        case 'za':
          return b.title.localeCompare(a.title)
        default: // newest
          return b.createdAt.getTime() - a.createdAt.getTime()
      }
    })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    if (inputRef.current) {
      inputRef.current.textContent = ''
    }

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'd be happy to help you with that! Let me think about the best approach for your teaching needs."
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSelectBrainstorm = (brainstorm: Brainstorm) => {
    setSelectedBrainstorm(brainstorm)
    setIsChatMode(false)
    setMessages([])
    setViewingSummary(true)
  }

  const handleContinueBrainstorm = () => {
    setIsChatMode(true)
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `Continuing our conversation about "${selectedBrainstorm?.title}". How would you like to proceed?`
      }
    ])
  }

  const handleBackToList = () => {
    setViewingSummary(false)
  }

  return (
    <div className={`page-brainstorms ${viewingSummary ? 'viewing-summary' : ''}`}>
      <div className="split-view">
        {/* Mobile header with back button */}
        <div className="brainstorms-mobile-header">
          <button className="brainstorms-back-btn" onClick={handleBackToList}>
            <IconArrowLeft size={20} />
          </button>
          <span className="page-header-title">My brainstorms</span>
        </div>

        {/* Chat list panel */}
        <div className="split-left">
          <div className="page-header">
            <div className="page-header-left">
              <div className="page-header-icon">
                <IconFileText size={20} />
              </div>
              <span className="page-header-title">My brainstorms</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="brainstorms-search-container">
            <div className="brainstorms-search-wrapper">
              <IconSearch size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search brainstorms"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="brainstorms-sort-dropdown">
                <button
                  className="brainstorms-sort-btn"
                  onClick={() => setSortMenuOpen(!sortMenuOpen)}
                >
                  <IconArrowsSort size={18} />
                </button>
                <div className={`brainstorms-sort-menu ${sortMenuOpen ? 'visible' : ''}`}>
                  {(['newest', 'oldest', 'az', 'za'] as SortOption[]).map(option => (
                    <div
                      key={option}
                      className={`brainstorms-sort-option ${sortOption === option ? 'active' : ''}`}
                      onClick={() => {
                        setSortOption(option)
                        setSortMenuOpen(false)
                      }}
                    >
                      <span>{option === 'az' ? 'A-Z' : option === 'za' ? 'Z-A' : option.charAt(0).toUpperCase() + option.slice(1)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chat list */}
          <div className="chat-list">
            {filteredBrainstorms.map((brainstorm) => (
              <div
                key={brainstorm.id}
                className={`chat-list-item ${selectedBrainstorm?.id === brainstorm.id ? 'active' : ''}`}
                onClick={() => handleSelectBrainstorm(brainstorm)}
              >
                <div className="chat-list-item-icon">
                  <IconMessageCircle size={16} />
                </div>
                <div className="chat-list-item-content">
                  <div className="chat-list-item-title">{brainstorm.title}</div>
                  <div className="chat-list-item-time">{brainstorm.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary/Chat panel */}
        <div className="split-right">
          {selectedBrainstorm && !isChatMode && (
            <div className="chat-summary">
              <div className="chat-summary-header">
                <h2 className="chat-summary-title">{selectedBrainstorm.title}</h2>
                <div className="chat-summary-actions">
                  <button className="btn btn-secondary btn-sm">
                    <IconGitBranch size={16} /> Branch this brainstorm
                  </button>
                  <button className="btn btn-secondary btn-sm">
                    <IconUsersPlus size={16} /> Add members
                  </button>
                </div>
              </div>

              <div className="chat-summary-section">
                <h3>Summary</h3>
                <p>{selectedBrainstorm.summary}</p>
              </div>

              <div className="chat-summary-section">
                <h3>Action Items</h3>
                <ul className="action-items">
                  {selectedBrainstorm.actionItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="chat-summary-section">
                <button className="continue-chat-card" onClick={handleContinueBrainstorm}>
                  <IconMessageCircle size={20} />
                  <span>Continue this brainstorm</span>
                </button>
              </div>
            </div>
          )}

          {selectedBrainstorm && isChatMode && (
            <div className="chat-view">
              <div className="chat-messages">
                {messages.map((message) => (
                  <div key={message.id} className={`message ${message.role}`}>
                    {message.role === 'assistant' && (
                      <div className="avatar sparky">
                        <img src="/images/sparky.png" alt="Sparky" />
                      </div>
                    )}
                    <div className="message-content">
                      <div className="message-bubble">{message.content}</div>
                      {message.role === 'assistant' && (
                        <div className="message-actions">
                          <button className="action-btn"><IconThumbUp size={14} /></button>
                          <button className="action-btn"><IconThumbDown size={14} /></button>
                          <button className="action-btn"><IconCopy size={14} /></button>
                          <button className="action-btn"><IconRefresh size={14} /></button>
                        </div>
                      )}
                    </div>
                    {message.role === 'user' && (
                      <div className="avatar user">KJ</div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input">
                <div className="editor-card">
                  <div
                    ref={inputRef}
                    className="editor-inner"
                    contentEditable
                    data-placeholder="Continue the conversation..."
                    onInput={(e) => setInputValue(e.currentTarget.textContent || '')}
                    onKeyDown={handleKeyDown}
                  />
                  <div className="editor-toolbar">
                    <div className="toolbar-left">
                      <button className="tool-btn"><IconPlus size={18} /></button>
                      <button className="tool-btn"><IconPaperclip size={18} /></button>
                      <button className="tool-btn"><IconMicrophone size={18} /></button>
                    </div>
                    <div className="toolbar-right">
                      <button
                        className={`send-btn ${inputValue ? '' : 'disabled'}`}
                        onClick={handleSend}
                        disabled={!inputValue}
                      >
                        <IconArrowUp size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .page-brainstorms {
          height: 100%;
          overflow: hidden;
        }

        .split-view {
          display: flex;
          height: 100%;
          overflow: hidden;
        }

        .brainstorms-mobile-header {
          display: none;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: #FDF8F3;
          border-bottom: none;
        }

        .brainstorms-mobile-header .page-header-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .brainstorms-back-btn {
          display: none;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          color: var(--text-primary);
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: background 50ms ease;
        }

        .brainstorms-back-btn:hover {
          background: var(--hover-bg);
        }

        .split-left {
          width: 300px;
          min-width: 280px;
          max-width: 320px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          border-right: 1px solid var(--border-light);
          overflow: hidden;
          background: #FDF8F3;
        }

        [data-theme="dark"] .split-left {
          background: #2D2627;
          border-color: rgba(255, 255, 255, 0.1);
        }

        [data-theme="dark"] .page-header-icon {
          background: #3A3230;
          color: #A89F9F;
        }

        [data-theme="dark"] .brainstorms-search-wrapper input::placeholder {
          color: #888080;
        }

        [data-theme="dark"] .chat-list-item:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        [data-theme="dark"] .chat-list-item.active {
          background: rgba(255, 255, 255, 0.06);
        }

        .split-left .page-header {
          padding: var(--space-4);
          padding-bottom: 10px;
          border-bottom: none;
          background: transparent;
        }

        .page-header-left {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .page-header-icon {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          background: var(--hover-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
        }

        .page-header-title {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }

        [data-theme="dark"] .page-header-title {
          color: var(--paper);
        }

        .brainstorms-search-container {
          padding: 0 var(--space-4) var(--space-3);
        }

        .brainstorms-search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .brainstorms-search-wrapper :global(.search-icon) {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .brainstorms-search-wrapper input {
          width: 100%;
          padding: 10px 40px 10px 36px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 14px;
          background: var(--paper);
          color: var(--text-primary);
        }

        .brainstorms-search-wrapper input:focus {
          outline: none;
          border-color: var(--primary-orange);
        }

        .brainstorms-search-wrapper input::placeholder {
          color: var(--text-muted);
        }

        [data-theme="dark"] .brainstorms-search-wrapper input {
          background: #252120;
          border-color: #3A3230;
          color: var(--paper);
        }

        .brainstorms-sort-dropdown {
          position: absolute;
          right: 4px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
        }

        .brainstorms-sort-btn {
          position: relative;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          transition: all 100ms ease;
        }

        .brainstorms-sort-btn::before {
          content: '';
          position: absolute;
          left: -4px;
          top: 50%;
          transform: translateY(-50%);
          width: 1px;
          height: 16px;
          background: var(--border-light);
          opacity: 0.6;
        }

        .brainstorms-sort-btn:hover {
          color: var(--text-primary);
          background: var(--hover-bg);
        }

        .brainstorms-sort-menu {
          display: none;
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          min-width: 140px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          z-index: 100;
          overflow: hidden;
        }

        .brainstorms-sort-menu.visible {
          display: block;
        }

        .brainstorms-sort-option {
          display: flex;
          align-items: center;
          padding: 10px 16px;
          font-size: 14px;
          color: var(--text-secondary);
          cursor: pointer;
          transition: background 50ms ease;
        }

        .brainstorms-sort-option:hover {
          background: var(--hover-bg);
        }

        .brainstorms-sort-option.active {
          background: var(--hover-bg);
          color: var(--text-primary);
          font-weight: 500;
        }

        .chat-list {
          flex: 1;
          overflow-y: auto;
        }

        .chat-list-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          cursor: pointer;
          transition: background 50ms ease;
          border-left: 3px solid transparent;
        }

        .chat-list-item:hover {
          background: var(--hover-bg);
        }

        .chat-list-item.active {
          background: var(--hover-bg);
          border-left-color: var(--primary-orange);
        }

        [data-theme="dark"] .chat-list-item.active {
          border-left-color: var(--primary-orange);
        }

        .chat-list-item-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--hover-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          flex-shrink: 0;
        }

        [data-theme="dark"] .chat-list-item-icon {
          background: #3A3230;
          color: #A89F9F;
        }

        .chat-list-item-content {
          flex: 1;
          min-width: 0;
        }

        .chat-list-item-title {
          font-size: 14px;
          font-weight: 500;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        :global(html:not([data-theme="dark"])) .chat-list-item-title {
          color: #201515;
        }

        .chat-list-item-time {
          font-size: 12px;
          color: var(--text-muted);
        }

        .split-right {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--light-desk);
        }

        [data-theme="dark"] .split-right {
          background: var(--desk);
        }

        .chat-summary {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-6);
          max-width: 760px;
          margin: 0 auto;
          width: 100%;
        }

        .chat-summary-header {
          margin-bottom: var(--space-6);
        }

        .chat-summary-title {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0 0 var(--space-4) 0;
        }

        .chat-summary-actions {
          display: flex;
          gap: var(--space-2);
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .btn-secondary {
          background: #2D2623;
          border: 1px solid #3D322E;
          color: #F0EBE6;
        }

        .btn-secondary:hover {
          background: #3D322E;
        }

        :global(html:not([data-theme="dark"])) .btn-secondary {
          background: var(--paper);
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
        }

        :global(html:not([data-theme="dark"])) .btn-secondary:hover {
          border-color: var(--border-medium);
          color: var(--text-primary);
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 13px;
        }

        .chat-summary-section {
          margin-bottom: var(--space-6);
        }

        .chat-summary-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-secondary);
          margin: 0 0 var(--space-3) 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .chat-summary-section p {
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-primary);
          margin: 0;
        }

        .action-items {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .action-items li {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          font-size: 15px;
          color: var(--text-primary);
          padding: var(--space-2) 0;
        }

        .action-items li::before {
          content: '•';
          color: var(--primary-orange);
          font-size: 20px;
          line-height: 1.2;
          font-weight: bold;
        }

        .continue-chat-card {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-3);
          width: 100%;
          padding: var(--space-5);
          background: rgba(253, 85, 18, 0.06);
          border: 1px solid rgba(253, 85, 18, 0.2);
          border-radius: var(--radius-lg);
          color: var(--text-primary);
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .continue-chat-card :global(svg) {
          color: var(--primary-orange);
        }

        .continue-chat-card:hover {
          border-color: var(--primary-orange);
          background: rgba(253, 85, 18, 0.1);
        }

        [data-theme="dark"] .continue-chat-card {
          background: rgba(255, 107, 44, 0.08);
          border-color: rgba(255, 107, 44, 0.25);
        }

        [data-theme="dark"] .continue-chat-card:hover {
          background: rgba(255, 107, 44, 0.12);
          border-color: var(--primary-orange);
        }

        /* Chat view */
        .chat-view {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-6);
          max-width: 760px;
          margin: 0 auto;
          width: 100%;
        }

        .message {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .message.user {
          justify-content: flex-end;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }

        .avatar.sparky {
          background: var(--pale-orange);
          overflow: hidden;
        }

        .avatar.sparky img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar.user {
          background: var(--chalkboard);
          color: var(--paper);
        }

        .message-content {
          max-width: 70%;
        }

        .message-bubble {
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 14px;
          line-height: 1.6;
        }

        .message.assistant .message-bubble {
          background: var(--paper);
          color: var(--text-primary);
          border: 1px solid var(--border-light);
          border-radius: 16px 16px 16px 4px;
        }

        .message.user .message-bubble {
          background: var(--chalkboard);
          color: var(--paper);
          border-radius: 16px 16px 4px 16px;
        }

        .message-actions {
          display: flex;
          gap: 4px;
          margin-top: 8px;
          opacity: 0;
          transition: opacity 150ms ease;
        }

        .message:hover .message-actions {
          opacity: 1;
        }

        .action-btn {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .action-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .chat-input {
          padding: var(--space-4) var(--space-6);
          background: var(--light-desk);
          max-width: 760px;
          margin: 0 auto;
          width: 100%;
        }

        [data-theme="dark"] .chat-input {
          background: var(--desk);
        }

        .editor-card {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .editor-inner {
          padding: 16px;
          min-height: 60px;
          max-height: 200px;
          overflow-y: auto;
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-primary);
          outline: none;
        }

        .editor-inner:empty::before {
          content: attr(data-placeholder);
          color: var(--text-muted);
        }

        .editor-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          border-top: 1px solid var(--border-light);
          background: #FAFAF8;
        }

        [data-theme="dark"] .editor-toolbar {
          background: var(--hover-bg);
        }

        .toolbar-left, .toolbar-right {
          display: flex;
          gap: 2px;
        }

        .tool-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          background: transparent;
          color: var(--text-muted);
          transition: all 50ms ease;
        }

        .tool-btn:hover {
          background: var(--hover-bg);
          color: var(--text-secondary);
        }

        .send-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          background: var(--primary-orange);
          border: none;
          cursor: pointer;
          transition: all 50ms ease;
        }

        .send-btn:hover:not(:disabled) {
          background: var(--primary-hover);
        }

        .send-btn.disabled,
        .send-btn:disabled {
          background: var(--border-light);
          color: var(--text-muted);
          cursor: default;
        }

        @media (max-width: 768px) {
          .brainstorms-mobile-header {
            display: flex;
          }

          .split-left .page-header {
            display: none;
          }

          .split-view {
            flex-direction: column;
          }

          .split-left {
            width: 100%;
            max-width: none;
            border-right: none;
            border-bottom: 1px solid var(--border-light);
          }

          .split-right {
            display: none;
          }

          .page-brainstorms.viewing-summary .brainstorms-back-btn {
            display: flex;
          }

          .page-brainstorms.viewing-summary .split-left {
            display: none;
          }

          .page-brainstorms.viewing-summary .split-right {
            display: flex;
          }
        }
      `}</style>
    </div>
  )
}
