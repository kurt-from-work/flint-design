'use client'

import { useState, useRef, useEffect } from 'react'
import {
  IconX,
  IconArrowBarLeft,
  IconArrowBarRight,
  IconChevronDown,
  IconPlus,
  IconPaperclip,
  IconMicrophone,
  IconArrowUp,
  IconTable,
  IconFileText,
  IconMessageCircle,
  IconClipboardList
} from '@tabler/icons-react'

interface SparkyPanelProps {
  isOpen: boolean
  onClose: () => void
  sidebarCollapsed: boolean
}

interface RecentItem {
  id: string
  icon: 'table' | 'file' | 'message' | 'clipboard'
  color: 'peach' | 'blue' | 'green' | 'purple'
  title: string
  type: string
  time: string
}

const recentItems: RecentItem[] = [
  { id: '1', icon: 'table', color: 'peach', title: 'Grading Rubric', type: 'Activity', time: '4 days ago' },
  { id: '2', icon: 'file', color: 'blue', title: 'Weekly Lesson Plan', type: 'Activity', time: '1 week ago' },
  { id: '3', icon: 'message', color: 'green', title: 'Create Grading Rubric', type: 'Brainstorm', time: '2 weeks ago' },
  { id: '4', icon: 'clipboard', color: 'purple', title: 'Student Progress Review', type: 'Activity', time: '2 weeks ago' },
]

const getIcon = (icon: string) => {
  switch (icon) {
    case 'table': return IconTable
    case 'file': return IconFileText
    case 'message': return IconMessageCircle
    case 'clipboard': return IconClipboardList
    default: return IconFileText
  }
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function SparkyPanel({ isOpen, onClose, sidebarCollapsed }: SparkyPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [currentConversation, setCurrentConversation] = useState<string | null>(null)
  const inputRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // Handle body class for content shifting
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('sparky-panel-open')
    } else {
      document.body.classList.remove('sparky-panel-open')
    }
    return () => {
      document.body.classList.remove('sparky-panel-open')
    }
  }, [isOpen])

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250)
    }
  }, [isOpen])

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight
    }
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
        content: "I'd be happy to help you with that! Let me think about the best approach..."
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

  const handleNewConversation = () => {
    setMessages([])
    setCurrentConversation(null)
    setDropdownOpen(false)
  }

  const handleSelectConversation = (item: RecentItem) => {
    setCurrentConversation(item.title)
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `Continuing our conversation about "${item.title}"...`
      }
    ])
    setDropdownOpen(false)
  }

  const handleClose = () => {
    setIsExpanded(false)
    onClose()
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`sparky-panel-overlay ${isOpen ? 'visible' : ''}`}
        onClick={handleClose}
      />

      {/* Panel */}
      <div className={`sparky-panel ${isOpen ? 'visible' : ''} ${isExpanded ? 'expanded' : ''}`}>
        {/* Header */}
        <div className="sparky-panel-header">
          <div className="sparky-panel-title">
            <button
              className="sparky-header-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <img src="/images/sparky.png" alt="Sparky" className="sparky-header-icon" />
              {currentConversation && (
                <span className="sparky-header-label">{currentConversation}</span>
              )}
              <IconChevronDown size={14} className="sparky-header-caret" />
            </button>
          </div>
          <div className="sparky-panel-actions">
            <button
              className="sparky-panel-expand"
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? <IconArrowBarRight size={18} /> : <IconArrowBarLeft size={18} />}
            </button>
            <button className="sparky-panel-close" onClick={handleClose}>
              <IconX size={18} />
            </button>
          </div>

          {/* Dropdown */}
          <div className={`sparky-dropdown ${dropdownOpen ? 'visible' : ''}`}>
            <div className="sparky-dropdown-item sparky-dropdown-new" onClick={handleNewConversation}>
              <div className="recent-icon">
                <IconPlus size={14} />
              </div>
              <div className="sparky-dropdown-item-info">
                <div className="sparky-dropdown-item-title">New</div>
              </div>
            </div>
            <div className="sparky-dropdown-header">Recent</div>
            {recentItems.map((item) => {
              const Icon = getIcon(item.icon)
              return (
                <div
                  key={item.id}
                  className="sparky-dropdown-item"
                  onClick={() => handleSelectConversation(item)}
                >
                  <div className={`recent-icon ${item.color}`}>
                    <Icon size={14} />
                  </div>
                  <div className="sparky-dropdown-item-info">
                    <div className="sparky-dropdown-item-title">{item.title}</div>
                    <div className="sparky-dropdown-item-meta">{item.type} · {item.time}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Content */}
        <div className="sparky-panel-content" ref={contentRef}>
          {messages.length === 0 ? (
            <div className="sparky-greeting">
              <div className="sparky-greeting-bubble">Hey! What would you like to work on today?</div>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.role}`}>
                <div className="chat-bubble">{message.content}</div>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className="sparky-panel-input">
          <div className="editor-card">
            <div
              ref={inputRef}
              className="editor-inner"
              contentEditable
              data-placeholder="Ask Sparky anything..."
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

      <style jsx>{`
        .sparky-panel-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.3);
          z-index: 1001;
          opacity: 0;
          transition: opacity 200ms ease;
        }

        .sparky-panel-overlay.visible {
          display: block;
          opacity: 1;
        }

        .sparky-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: 400px;
          height: 100vh;
          background: var(--paper);
          box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
          z-index: 1002;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 250ms ease, width 250ms ease;
        }

        .sparky-panel.visible {
          transform: translateX(0);
        }

        .sparky-panel.expanded {
          width: calc(100vw - ${sidebarCollapsed ? 'var(--sidebar-width-collapsed)' : 'var(--sidebar-width-expanded)'});
        }

        .sparky-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4);
          border-bottom: 1px solid var(--border-light);
          position: relative;
        }

        .sparky-panel-title {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .sparky-header-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: 1px solid var(--border-light);
          border-radius: 20px;
          padding: 4px 10px 4px 4px;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .sparky-header-btn:hover {
          background: var(--hover-bg);
          border-color: var(--border-medium);
        }

        .sparky-header-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          object-fit: cover;
        }

        .sparky-header-label {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .sparky-header-btn :global(.sparky-header-caret) {
          color: var(--text-muted);
        }

        .sparky-panel-actions {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        .sparky-panel-expand,
        .sparky-panel-close {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 50ms ease;
        }

        .sparky-panel-expand:hover,
        .sparky-panel-close:hover {
          background: var(--hover-bg);
          color: var(--text-secondary);
        }

        .sparky-dropdown {
          display: none;
          position: absolute;
          top: 100%;
          left: 16px;
          right: 16px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          z-index: 100;
          max-height: 300px;
          overflow-y: auto;
          margin-top: 4px;
        }

        .sparky-dropdown.visible {
          display: block;
        }

        .sparky-dropdown-header {
          padding: 12px 16px 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .sparky-dropdown-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          cursor: pointer;
          transition: background 100ms ease;
        }

        .sparky-dropdown-item:hover {
          background: var(--hover-bg);
        }

        .sparky-dropdown-new {
          border-bottom: 1px solid var(--border-light);
        }

        .sparky-dropdown-new .recent-icon {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .recent-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .recent-icon.peach {
          background: var(--activity-orange);
          color: var(--activity-orange-text);
        }

        .recent-icon.blue {
          background: var(--activity-blue);
          color: var(--activity-blue-text);
        }

        .recent-icon.green {
          background: var(--activity-green);
          color: var(--activity-green-text);
        }

        .recent-icon.purple {
          background: var(--activity-purple);
          color: var(--activity-purple-text);
        }

        .sparky-dropdown-item-info {
          flex: 1;
          min-width: 0;
        }

        .sparky-dropdown-item-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sparky-dropdown-item-meta {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .sparky-panel-content {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-4);
        }

        .sparky-panel.expanded .sparky-panel-content {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .sparky-panel.expanded .sparky-panel-content > * {
          width: 100%;
          max-width: 72ch;
        }

        .sparky-greeting {
          display: flex;
          padding: var(--space-4);
        }

        .sparky-greeting-bubble {
          background: var(--hover-bg);
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-lg);
          border-top-left-radius: 4px;
          font-size: 14px;
          color: var(--text-primary);
          max-width: 80%;
        }

        .chat-message {
          display: flex;
          margin-bottom: 16px;
        }

        .chat-message.user {
          justify-content: flex-end;
        }

        .chat-bubble {
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 14px;
          line-height: 1.5;
          max-width: 90%;
        }

        .chat-message.assistant .chat-bubble {
          background: var(--hover-bg);
          color: var(--text-primary);
          border-top-left-radius: 4px;
        }

        .chat-message.user .chat-bubble {
          background: var(--chalkboard);
          color: var(--paper);
          border-top-right-radius: 4px;
        }

        .sparky-panel-input {
          padding: var(--space-4);
          border-top: 1px solid var(--border-light);
        }

        .sparky-panel.expanded .sparky-panel-input {
          display: flex;
          justify-content: center;
        }

        .sparky-panel.expanded .sparky-panel-input .editor-card {
          max-width: 72ch;
        }

        .editor-card {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-light);
          width: 100%;
          background: var(--paper);
          overflow: hidden;
        }

        .editor-inner {
          padding: 12px 16px;
          min-height: 40px;
          max-height: 120px;
          overflow-y: auto;
          font-size: 13px;
          outline: none;
          color: var(--text-primary);
        }

        .editor-inner:empty::before {
          content: attr(data-placeholder);
          color: var(--text-muted);
          pointer-events: none;
        }

        .editor-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          border-top: 1px solid var(--border-light);
          background: #FAFAF8;
        }

        :global([data-theme="dark"]) .editor-toolbar {
          background: #3D3637;
          border-top-color: #4D4344;
        }

        .toolbar-left,
        .toolbar-right {
          display: flex;
          gap: 2px;
        }

        .tool-btn {
          width: 32px;
          height: 32px;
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
          width: 32px;
          height: 32px;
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
          .sparky-panel {
            width: 100%;
          }
        }
      `}</style>
    </>
  )
}
