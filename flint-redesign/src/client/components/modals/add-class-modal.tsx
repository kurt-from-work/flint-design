'use client'

import { useState, useEffect } from 'react'
import { IconX, IconInfoCircle, IconRefresh, IconPhoto } from '@tabler/icons-react'

interface AddClassModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AddClassModal({ isOpen, onClose }: AddClassModalProps) {
  const [showInfoBanner, setShowInfoBanner] = useState(true)
  const [color, setColor] = useState('#352703')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const generateRandomColor = () => {
    const colors = ['#352703', '#1e3a5f', '#2e1f3d', '#1e3e28', '#3d1e2e', '#6366f1', '#10b981', '#f59e0b', '#ef4444']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    setColor(randomColor)
  }

  if (!isOpen) return null

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="add-class-modal">
        <div className="modal-header">
          <span className="modal-title">New class</span>
          <button className="modal-close" onClick={onClose}>
            <IconX size={20} />
          </button>
        </div>
        <div className="modal-body">
          {showInfoBanner && (
            <div className="info-banner">
              <IconInfoCircle size={20} className="info-icon" />
              <div className="info-content">
                <div className="info-title">What's a class?</div>
                <div className="info-text">
                  A class can be your class, department, or extracurricular club. With classes, you can more easily organize your activities in Flint.
                </div>
                <button className="learn-more-btn">Learn more</button>
              </div>
              <button className="info-close" onClick={() => setShowInfoBanner(false)}>
                <IconX size={16} />
              </button>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Name <span className="required">*</span></label>
            <input type="text" className="input" placeholder='E.g., "U.S. History I"' />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Logo</label>
              <div className="logo-upload">
                <IconPhoto size={24} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Color</label>
              <div className="color-picker">
                <div className="color-swatch" style={{ background: color }} />
                <span className="color-value">{color}</span>
                <button className="refresh-btn" onClick={generateRandomColor}>
                  <IconRefresh size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="input textarea" placeholder="Describe your class..." />
          </div>

          <div className="form-group">
            <label className="form-label">
              Learning goals and background
              <span className="experimental-badge">EXPERIMENTAL</span>
            </label>
            <p className="section-description">
              Help Sparky understand the context of this class by sharing the grade level, subject, and key learning goals. <a href="#" className="learn-link">Learn more</a>
            </p>
            <div className="textarea-with-count">
              <textarea
                className="input textarea"
                placeholder='E.g., "This is a 5th grade math class focused on building problem-solving skills and supporting students with different learning styles."'
              />
              <span className="char-count">0 / 1000 characters</span>
            </div>
          </div>

          <div className="form-group">
            <div className="section-header">Moderation settings</div>
            <p className="section-description">
              Configure content moderation settings to help maintain a safe learning environment.
            </p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">Create class</button>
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

        .add-class-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 90%;
          max-width: 500px;
          max-height: 85vh;
          background: var(--paper);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          z-index: 1002;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-light);
          flex-shrink: 0;
        }

        .modal-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .modal-close {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 50ms ease;
        }
        .modal-close:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .modal-body {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
        }

        .info-banner {
          display: flex;
          gap: 12px;
          padding: 16px;
          background: var(--activity-blue);
          border-radius: var(--radius-lg);
          margin-bottom: 16px;
          position: relative;
        }
        .info-banner :global(.info-icon) {
          color: var(--activity-blue-text);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .info-content {
          flex: 1;
        }

        .info-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--activity-blue-text);
          margin-bottom: 4px;
        }

        .info-text {
          font-size: 13px;
          color: var(--activity-blue-text);
          opacity: 0.9;
          line-height: 1.5;
        }

        .learn-more-btn {
          margin-top: 8px;
          padding: 6px 12px;
          background: var(--paper);
          border: none;
          border-radius: var(--radius-md);
          font-size: 12px;
          font-weight: 500;
          color: var(--activity-blue-text);
          cursor: pointer;
          transition: all 100ms ease;
        }
        .learn-more-btn:hover {
          background: rgba(255, 255, 255, 0.9);
        }

        .info-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 24px;
          height: 24px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--activity-blue-text);
          cursor: pointer;
          transition: all 50ms ease;
        }
        .info-close:hover {
          background: rgba(0, 0, 0, 0.1);
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .required {
          color: var(--primary-orange);
        }

        .experimental-badge {
          padding: 2px 6px;
          background: var(--activity-purple);
          color: var(--activity-purple-text);
          font-size: 10px;
          font-weight: 600;
          border-radius: var(--radius-sm);
        }

        .input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-primary);
          background: var(--paper);
          transition: border-color 100ms ease;
        }
        .input:focus {
          outline: none;
          border-color: var(--border-medium);
        }
        .input::placeholder {
          color: var(--text-muted);
        }

        .textarea {
          min-height: 80px;
          resize: vertical;
          font-family: inherit;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }
        .form-row .form-group {
          flex: 1;
        }

        .logo-upload {
          width: 100%;
          height: 80px;
          border: 1px dashed var(--border-medium);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 100ms ease;
        }
        .logo-upload:hover {
          border-color: var(--text-muted);
          background: var(--hover-bg);
        }

        .color-picker {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          height: 80px;
        }

        .color-swatch {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
        }

        .color-value {
          flex: 1;
          font-size: 13px;
          color: var(--text-secondary);
          font-family: monospace;
        }

        .refresh-btn {
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 50ms ease;
        }
        .refresh-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .section-header {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .section-description {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 8px;
        }

        .learn-link {
          color: var(--status-success);
          text-decoration: none;
        }
        .learn-link:hover {
          text-decoration: underline;
        }

        .textarea-with-count {
          position: relative;
        }
        .textarea-with-count .textarea {
          min-height: 100px;
        }
        .char-count {
          position: absolute;
          bottom: 8px;
          right: 12px;
          font-size: 11px;
          color: var(--text-muted);
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          padding: 16px 20px;
          border-top: 1px solid var(--border-light);
          flex-shrink: 0;
        }

        .btn {
          padding: 10px 16px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
          border: none;
        }

        .btn-secondary {
          background: var(--paper);
          color: var(--text-secondary);
          border: 1px solid var(--border-light);
        }
        .btn-secondary:hover {
          background: var(--hover-bg);
          border-color: var(--border-medium);
        }

        .btn-primary {
          background: var(--primary-orange);
          color: white;
        }
        .btn-primary:hover {
          background: var(--primary-hover);
        }
      `}</style>
    </>
  )
}
