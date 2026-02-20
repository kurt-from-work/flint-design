'use client'

import { useState, useEffect, useRef } from 'react'
import { IconSearch, IconMessageCircle, IconLayoutGrid, IconUser, IconPlus, IconMessagePlus } from '@tabler/icons-react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const recentItems = [
  { icon: IconMessageCircle, label: 'Create Grading Rubric' },
  { icon: IconLayoutGrid, label: 'São Paulo Activity' },
  { icon: IconUser, label: 'Lulu Gao' },
]

const quickActions = [
  { icon: IconPlus, label: 'Create new activity' },
  { icon: IconMessagePlus, label: 'Start new brainstorm' },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchValue, setSearchValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="search-modal">
        <div className="search-input-wrapper">
          <IconSearch size={18} className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div className="search-results">
          <div className="search-section-title">Recent</div>
          {recentItems.map((item, i) => (
            <div key={i} className="search-item" onClick={onClose}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </div>
          ))}

          <div className="search-section-title" style={{ marginTop: 16 }}>Quick actions</div>
          {quickActions.map((item, i) => (
            <div key={i} className="search-item" onClick={onClose}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1001;
        }

        .search-modal {
          position: fixed;
          top: 80px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 500px;
          background: var(--paper);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          z-index: 1002;
          overflow: hidden;
        }

        .search-input-wrapper {
          padding: 16px;
          position: relative;
        }

        .search-input-wrapper :global(.search-icon) {
          position: absolute;
          left: 28px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .search-input-wrapper input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 16px;
          color: var(--text-primary);
          background: var(--paper);
          outline: none;
          transition: border-color 100ms ease;
        }

        .search-input-wrapper input:focus {
          border-color: var(--border-medium);
        }

        .search-input-wrapper input::placeholder {
          color: var(--text-muted);
        }

        .search-results {
          border-top: 1px solid var(--border-light);
          padding: 16px;
          max-height: 400px;
          overflow-y: auto;
        }

        .search-section-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }

        .search-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          font-size: 14px;
          color: var(--text-primary);
          cursor: pointer;
          border-radius: var(--radius-md);
          transition: background 50ms ease;
        }

        .search-item:hover {
          background: var(--hover-bg);
        }

        .search-item :global(svg) {
          color: var(--text-muted);
        }
      `}</style>
    </>
  )
}
