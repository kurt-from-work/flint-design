'use client'

import { useState, useEffect } from 'react'
import { Settings, Users, Sparkles, ShieldCheck, Plug, Calendar, X, Copy, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

const tabs = [
  { id: 'general', icon: Settings, label: 'General' },
  { id: 'members', icon: Users, label: 'Members' },
  { id: 'sparky', icon: Sparkles, label: 'Sparky customizations' },
  { id: 'moderation', icon: ShieldCheck, label: 'Moderation and access' },
  { id: 'sis', icon: Plug, label: 'SIS and LMS' },
  { id: 'terms', icon: Calendar, label: 'Terms' },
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
      <div className="fixed inset-0 bg-black/50 z-[1001]" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[800px] max-h-[85vh] bg-card rounded-2xl shadow-lg z-[1002] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <span className="text-lg font-semibold text-foreground">Settings & members</span>
          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none text-muted-foreground cursor-pointer transition-all hover:bg-accent hover:text-foreground"
            onClick={onClose}
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-[200px] flex-shrink-0 p-4 border-r border-border bg-muted/50">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground cursor-pointer transition-all mb-0.5',
                  'hover:bg-accent',
                  activeTab === tab.id && 'bg-card text-foreground font-medium'
                )}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon className="size-[18px]" />
                <span>{tab.label}</span>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-5 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                    defaultValue="Orchard Academy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 px-3 py-2.5 border border-border rounded-lg text-sm text-muted-foreground bg-card outline-none"
                      defaultValue="https://app.flintk12.com/workspaces/orchard"
                      readOnly
                    />
                    <button className="w-10 h-10 flex-shrink-0 border border-border rounded-lg bg-card text-muted-foreground cursor-pointer flex items-center justify-center transition-all hover:bg-accent hover:text-foreground">
                      <Copy className="size-4" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1.5">Logo</label>
                    <div className="border border-border rounded-xl p-6 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png"
                        alt="Orchard Academy"
                        className="w-16 h-16 rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1.5">Color</label>
                    <div
                      className="h-[100px] rounded-xl flex items-center justify-center text-white text-[13px] font-medium"
                      style={{ background: '#c80420' }}
                    >
                      #c80420
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Visibility</label>
                  <select className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer">
                    <option>Visible</option>
                    <option>Hidden</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Creator</label>
                  <div className="flex items-center gap-2 py-2 text-muted-foreground">
                    <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      KJ
                    </div>
                    <span>Kurt Jeske</span>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button className="px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer border-none bg-primary text-primary-foreground transition-all hover:bg-primary/90">
                    Update
                  </button>
                </div>
              </div>
            )}
            {activeTab === 'members' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2">
                    {['All', 'Owners', 'Admins', 'Members'].map((filter, i) => (
                      <button
                        key={filter}
                        className={cn(
                          'px-3 py-1.5 border border-border rounded-lg text-[13px] bg-card text-muted-foreground cursor-pointer transition-all',
                          'hover:border-muted-foreground',
                          i === 0 && 'bg-foreground text-background border-foreground'
                        )}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                  <button className="px-3 py-1.5 rounded-lg text-[13px] font-medium cursor-pointer border-none bg-primary text-primary-foreground transition-all hover:bg-primary/90">
                    + Add member
                  </button>
                </div>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search members..."
                    className="w-full pl-10 pr-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-muted-foreground"
                  />
                </div>
                <div className="border border-border rounded-xl overflow-hidden">
                  {members.map((member, i) => (
                    <div
                      key={i}
                      className={cn(
                        'flex items-center justify-between px-4 py-3',
                        i < members.length - 1 && 'border-b border-border'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-semibold flex-shrink-0"
                          style={{ background: member.color }}
                        >
                          {member.initials}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.email}</div>
                        </div>
                      </div>
                      <select
                        className="px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer"
                        defaultValue={member.role}
                      >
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
              <div className="text-muted-foreground text-center py-10">
                Settings for &ldquo;{tabs.find((t) => t.id === activeTab)?.label}&rdquo; coming soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
