'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Settings,
  Users,
  Sparkles,
  ShieldCheck,
  Plug,
  Calendar,
  Copy,
  Search,
  ArrowLeft,
  Eye,
  RefreshCw,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'general', icon: Settings, label: 'General' },
  { id: 'members', icon: Users, label: 'Members' },
  { id: 'sparky', icon: Sparkles, label: 'Sparky customizations' },
  { id: 'moderation', icon: Eye, label: 'Moderation and access' },
  { id: 'sis', icon: Plug, label: 'SIS and LMS' },
  { id: 'terms', icon: Calendar, label: 'Terms' },
]

const members = [
  { name: 'Kurt Jeske', email: 'kurt@flintk12.com', initials: 'KJ', color: '#17090E', role: 'Owner' },
  { name: 'Lulu Gao', email: 'lulu@flintk12.com', initials: 'LG', color: '#10b981', role: 'Member' },
  { name: 'Sohan Choudhury', email: 'sohan@flintk12.com', initials: 'SC', color: '#f59e0b', role: 'Admin' },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div className="flex h-screen">
      {/* Settings Sidebar */}
      <aside className="w-[231px] flex-shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col max-md:w-[200px] max-sm:hidden">
        <div className="p-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground no-underline hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <nav className="flex-1 px-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={cn(
                'flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[13px] font-medium text-muted-foreground cursor-pointer transition-all mb-0.5 border-none bg-transparent text-left',
                'hover:bg-black/[0.06] hover:text-foreground',
                activeTab === tab.id && 'bg-sidebar-active text-sidebar-active-foreground'
              )}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon className="size-[18px]" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* User at bottom */}
        <div className="p-2 border-t border-sidebar-border">
          <div className="flex items-center gap-2.5 py-2 px-2.5 rounded-lg cursor-pointer transition-colors duration-50 w-full hover:bg-black/[0.06]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
              KJ
            </div>
            <span className="text-[13px] font-semibold text-foreground whitespace-nowrap overflow-hidden text-ellipsis">
              Kurt Jeske
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header / Breadcrumbs */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0 bg-background">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {/* Mobile back button */}
            <Link href="/" className="hidden max-sm:flex items-center gap-1 text-muted-foreground no-underline hover:text-foreground mr-2">
              <ArrowLeft className="size-4" />
            </Link>
            <Link href="/" className="flex items-center gap-1 text-muted-foreground no-underline hover:text-foreground">
              <span>🏠</span>
              <span>Home</span>
            </Link>
            <span className="text-muted-foreground/50">&gt;</span>
            <span className="text-muted-foreground">Settings & members</span>
            <span className="text-muted-foreground/50">&gt;</span>
            <span className="text-foreground font-medium capitalize">{tabs.find(t => t.id === activeTab)?.label}</span>
          </div>
          {activeTab === 'general' && (
            <button className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer border-none bg-primary text-primary-foreground transition-all hover:bg-primary/90">
              Save
            </button>
          )}
        </header>

        {/* Mobile Tab Bar */}
        <div className="hidden max-sm:flex overflow-x-auto border-b border-border bg-background px-4 py-2 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border-none cursor-pointer transition-all',
                activeTab === tab.id
                  ? 'bg-foreground text-background'
                  : 'bg-accent text-muted-foreground hover:bg-accent/80'
              )}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon className="size-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 max-sm:p-4">
          <div className="max-w-2xl">
            {activeTab === 'general' && (
              <div className="space-y-5">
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
                <div className="flex gap-4 max-sm:flex-col">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1.5">Logo</label>
                    <div className="border border-border rounded-xl p-6 flex items-center justify-center bg-card/50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://fcsqbqyomghwjhlnmvgn.supabase.co/storage/v1/object/public/organization-logos/orchard.png"
                        alt="Orchard Academy"
                        className="w-16 h-16 rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Color
                      <button className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground transition-all cursor-pointer">
                        <RefreshCw className="size-3" />
                      </button>
                    </label>
                    <div
                      className="h-[100px] rounded-xl flex items-center justify-center text-white text-[13px] font-medium"
                      style={{ background: '#c80420' }}
                    >
                      #c80420
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Visibility <span className="text-primary">*</span>
                  </label>
                  <div className="flex items-center gap-2 px-3 py-2.5 border border-border rounded-lg bg-card">
                    <ShieldCheck className="size-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Private</div>
                      <div className="text-xs text-muted-foreground">Only members can access this workspace.</div>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Plan <span className="text-primary">*</span>
                  </label>
                  <div className="px-3 py-2.5 border border-border rounded-lg bg-card">
                    <div className="text-sm font-medium text-foreground">Paid</div>
                    <div className="text-xs text-muted-foreground">No trial banner shown.</div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Creator <span className="text-primary">*</span>
                  </label>
                  <div className="flex items-center gap-3 px-3 py-2.5 border border-border rounded-lg bg-card">
                    <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      SC
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Sohan Choudhury</div>
                      <div className="text-xs text-muted-foreground">sohan@flintk12.com</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'members' && (
              <div>
                <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
                  <div className="flex flex-wrap gap-2">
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
                        'flex items-center justify-between px-4 py-3 max-sm:flex-col max-sm:items-start max-sm:gap-2',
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
                        className="px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card cursor-pointer max-sm:ml-11"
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
    </div>
  )
}
