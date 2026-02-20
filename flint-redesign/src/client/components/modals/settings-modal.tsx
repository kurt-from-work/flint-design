'use client'

import { useState, useEffect } from 'react'
import { IconSettings, IconUsers, IconSparkles, IconShieldCheck, IconPlug, IconCalendar, IconX, IconCopy, IconSearch } from '@tabler/icons-react'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

const tabs = [
  { id: 'general', icon: IconSettings, label: 'General' },
  { id: 'members', icon: IconUsers, label: 'Members' },
  { id: 'sparky', icon: IconSparkles, label: 'Sparky customizations' },
  { id: 'moderation', icon: IconShieldCheck, label: 'Moderation and access' },
  { id: 'sis', icon: IconPlug, label: 'SIS and LMS' },
  { id: 'terms', icon: IconCalendar, label: 'Terms' },
]

const members = [
  { name: 'Kurt Jeske', email: 'kurt@flintk12.com', initials: 'KJ', color: '#17090E', role: 'Owner' },
  { name: 'Lulu Gao', email: 'lulu@flintk12.com', initials: 'LG', color: '#10b981', role: 'Member' },
  { name: 'Sohan Choudhury', email: 'sohan@flintk12.com', initials: 'SC', color: '#f59e0b', role: 'Admin' },
]

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState('general')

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
      <div className="settings-modal">
        <div className="modal-header">
          <span className="modal-title">Settings & members</span>
          <button className="modal-close" onClick={onClose}>
            <IconX size={20} />
          </button>
        </div>
        <div className="modal-body">
          <div className="modal-sidebar">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`modal-sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </div>
            ))}
          </div>
          <div className="modal-content-area">
            {activeTab === 'general' && (
              <div className="tab-content">
                <div className="form-group">
                  <label className="form-label">Name <span className="required">*</span></label>
                  <input type="text" className="input" defaultValue="Orchard Academy" />
                </div>
                <div className="form-group">
                  <label className="form-label">URL</label>
                  <div className="url-field">
                    <input type="text" className="input" defaultValue="https://app.flintk12.com/workspaces/orchard" readOnly />
                    <button className="copy-btn">
                      <IconCopy size={16} />
                    </button>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Logo</label>
                    <div className="logo-preview">
                      <img
                        src="https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png"
                        alt="Orchard Academy"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Color</label>
                    <div className="color-preview" style={{ background: '#c80420' }}>
                      <span>#c80420</span>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Visibility</label>
                  <select className="select">
                    <option>Visible</option>
                    <option>Hidden</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Creator</label>
                  <div className="creator-info">
                    <div className="avatar">KJ</div>
                    <span>Kurt Jeske</span>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">Update</button>
                </div>
              </div>
            )}
            {activeTab === 'members' && (
              <div className="tab-content">
                <div className="members-header">
                  <div className="filter-btns">
                    <button className="filter-btn active">All</button>
                    <button className="filter-btn">Owners</button>
                    <button className="filter-btn">Admins</button>
                    <button className="filter-btn">Members</button>
                  </div>
                  <button className="btn btn-primary btn-sm">+ Add member</button>
                </div>
                <div className="search-wrapper">
                  <IconSearch size={16} className="search-icon" />
                  <input type="text" placeholder="Search members..." />
                </div>
                <div className="members-list">
                  {members.map((member, i) => (
                    <div key={i} className="member-row">
                      <div className="member-info">
                        <div className="avatar" style={{ background: member.color }}>{member.initials}</div>
                        <div>
                          <div className="member-name">{member.name}</div>
                          <div className="member-email">{member.email}</div>
                        </div>
                      </div>
                      <select className="select" defaultValue={member.role}>
                        <option>Owner</option>
                        <option>Admin</option>
                        <option>Member</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab !== 'general' && activeTab !== 'members' && (
              <div className="tab-content">
                <p className="placeholder-text">Settings for "{tabs.find(t => t.id === activeTab)?.label}" coming soon.</p>
              </div>
            )}
          </div>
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

        .settings-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 90%;
          max-width: 800px;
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
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .modal-sidebar {
          width: 200px;
          flex-shrink: 0;
          padding: 16px;
          border-right: 1px solid var(--border-light);
          background: var(--light-desk);
        }

        .modal-sidebar-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 50ms ease;
          margin-bottom: 2px;
        }
        .modal-sidebar-item:hover {
          background: var(--hover-bg);
        }
        .modal-sidebar-item.active {
          background: var(--paper);
          color: var(--text-primary);
          font-weight: 500;
        }

        .modal-content-area {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .required {
          color: var(--primary-orange);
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

        .select {
          padding: 10px 12px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-primary);
          background: var(--paper);
          cursor: pointer;
          width: 100%;
        }

        .url-field {
          display: flex;
          gap: 8px;
        }
        .url-field .input {
          color: var(--text-muted);
        }

        .copy-btn {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          background: var(--paper);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 100ms ease;
        }
        .copy-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }

        .form-row {
          display: flex;
          gap: 16px;
        }
        .form-row .form-group {
          flex: 1;
        }

        .logo-preview {
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .logo-preview img {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-md);
        }

        .color-preview {
          height: 100px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 13px;
          font-weight: 500;
        }

        .creator-info {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          color: var(--text-secondary);
        }

        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--chalkboard);
          color: var(--paper);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 24px;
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

        .btn-primary {
          background: var(--primary-orange);
          color: white;
        }
        .btn-primary:hover {
          background: var(--primary-hover);
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 13px;
        }

        /* Members Tab */
        .members-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .filter-btns {
          display: flex;
          gap: 8px;
        }

        .filter-btn {
          padding: 6px 12px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 13px;
          background: var(--paper);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 100ms ease;
        }
        .filter-btn:hover {
          border-color: var(--border-medium);
        }
        .filter-btn.active {
          background: var(--chalkboard);
          color: var(--paper);
          border-color: var(--chalkboard);
        }

        .search-wrapper {
          position: relative;
          margin-bottom: 16px;
        }
        .search-wrapper :global(.search-icon) {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-wrapper input {
          width: 100%;
          padding: 10px 12px 10px 40px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-primary);
          background: var(--paper);
        }
        .search-wrapper input:focus {
          outline: none;
          border-color: var(--border-medium);
        }

        .members-list {
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .member-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-light);
        }
        .member-row:last-child {
          border-bottom: none;
        }

        .member-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .member-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .member-email {
          font-size: 12px;
          color: var(--text-muted);
        }

        .member-row .select {
          width: auto;
        }

        .placeholder-text {
          color: var(--text-muted);
          text-align: center;
          padding: 40px;
        }
      `}</style>
    </>
  )
}
