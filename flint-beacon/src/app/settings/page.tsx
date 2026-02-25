'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { Sun, Users, Bot, ShieldCheck, Link2, Calendar } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { RoleGate } from '@/client/components/role-gate'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-redirect'
import { cn } from '@/lib/utils'
import { workspace } from '@/common/constants'
import { ChiltonCrest } from '@/client/components/chilton-crest'

export default function SettingsPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your school preferences." />
      <ContentArea>
        <Tabs defaultValue="general">
          <TabsList variant="line">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="members">
              <Users className="size-3.5 mr-1.5" /> Members
            </TabsTrigger>
            <TabsTrigger value="sparky">
              <Bot className="size-3.5 mr-1.5" /> Sparky
            </TabsTrigger>
            <TabsTrigger value="moderation">
              <ShieldCheck className="size-3.5 mr-1.5" /> Moderation
            </TabsTrigger>
            <TabsTrigger value="integrations">
              <Link2 className="size-3.5 mr-1.5" /> SIS / LMS
            </TabsTrigger>
            <TabsTrigger value="terms">
              <Calendar className="size-3.5 mr-1.5" /> Terms
            </TabsTrigger>
          </TabsList>

          {/* General */}
          <TabsContent value="general" className="mt-6">
            <div className="max-w-lg space-y-6">
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">School</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">School Name</label>
                    <input
                      type="text"
                      defaultValue={workspace.name}
                      className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Logo</label>
                    <div className="flex items-center gap-3">
                      <ChiltonCrest size="md" />
                      <button onClick={() => toast.info('File picker would open here')} className="px-3 py-2 rounded-lg text-xs font-medium bg-secondary text-foreground border-none cursor-pointer transition-colors hover:bg-secondary/80">
                        Change logo
                      </button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Appearance</h3>
                <ThemeSelector />
              </Card>

              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
                <div className="space-y-3">
                  <ToggleSetting label="Email notifications" description="Receive email updates about student activity" defaultOn />
                  <ToggleSetting label="Push notifications" description="Browser push notifications for new submissions" defaultOn />
                  <ToggleSetting label="Weekly digest" description="Receive a weekly summary email" defaultOn={false} />
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Members */}
          <TabsContent value="members" className="mt-6">
            <Card className="p-5 gap-4 max-w-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">Team Members</h3>
                <button onClick={() => toast.success('Invitation sent', { description: 'The team member will receive an email invitation.' })} className="px-3 py-2 rounded-lg text-xs font-medium bg-card text-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                  Invite member
                </button>
              </div>
              <div className="divide-y divide-border">
                {[
                  { name: 'Hanlin Charleston', email: 'hanlin.charleston@chiltonprep.edu', role: 'Admin' },
                  { name: 'Max Medina', email: 'max.medina@chiltonprep.edu', role: 'Teacher' },
                  { name: 'Dr. Louise Grant', email: 'louise.grant@chiltonprep.edu', role: 'Teacher' },
                  { name: 'Mr. James Sawyer', email: 'james.sawyer@chiltonprep.edu', role: 'Teacher' },
                  { name: 'Ms. Rachel Kim', email: 'rachel.kim@chiltonprep.edu', role: 'Teacher' },
                  { name: 'Ms. Patricia Yang', email: 'patricia.yang@chiltonprep.edu', role: 'Teacher' },
                ].map((member) => (
                  <div key={member.email} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-[11px] font-semibold">
                        {member.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                    <span className={cn(
                      'text-[11px] font-semibold px-2 py-0.5 rounded-full',
                      member.role === 'Admin' ? 'bg-ui-blue/10 text-ui-blue' : 'bg-secondary text-muted-foreground'
                    )}>
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Sparky */}
          <TabsContent value="sparky" className="mt-6">
            <div className="max-w-lg space-y-6">
              <Card className="p-5 gap-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/sparky.png" alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Sparky AI Settings</h3>
                    <p className="text-xs text-muted-foreground">Configure how Sparky assists your school.</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <ToggleSetting label="Sparky suggestions" description="Show AI-generated suggestions on activity pages" defaultOn />
                  <ToggleSetting label="Auto-grading" description="Allow Sparky to provide automated grade suggestions" defaultOn />
                  <ToggleSetting label="Student interactions" description="Allow students to chat with Sparky during activities" defaultOn />
                </div>
              </Card>

              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Response Style</h3>
                <div className="space-y-2">
                  {['Encouraging', 'Socratic', 'Direct', 'Detailed'].map((style) => (
                    <label key={style} className="flex items-center gap-2.5 cursor-pointer">
                      <input type="radio" name="sparky-style" defaultChecked={style === 'Encouraging'} className="accent-primary" />
                      <span className="text-sm text-foreground">{style}</span>
                    </label>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Moderation */}
          <TabsContent value="moderation" className="mt-6">
            <div className="max-w-lg">
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Content Moderation</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Configure content moderation settings to maintain a safe learning environment.
                </p>
                <div className="space-y-3">
                  <ToggleSetting label="Auto-moderate student content" description="Automatically flag inappropriate content" defaultOn />
                  <ToggleSetting label="Profanity filter" description="Block profanity in student submissions" defaultOn />
                  <ToggleSetting label="Image moderation" description="Scan uploaded images for inappropriate content" defaultOn />
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations" className="mt-6">
            <div className="max-w-lg space-y-4">
              {[
                { name: 'Google Classroom', connected: true, desc: 'Sync classes and assignments' },
                { name: 'Canvas LMS', connected: false, desc: 'Import courses and grades' },
                { name: 'Clever SSO', connected: true, desc: 'Single sign-on for students' },
                { name: 'PowerSchool SIS', connected: false, desc: 'Student information system sync' },
              ].map((integration) => (
                <Card key={integration.name} className="p-4 gap-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-foreground">{integration.name}</div>
                      <div className="text-xs text-muted-foreground">{integration.desc}</div>
                    </div>
                    <button onClick={() => integration.connected ? toast.info('Already connected') : toast.success('Connected successfully')} className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors',
                      integration.connected
                        ? 'bg-ui-green/10 text-ui-green hover:bg-ui-green/20'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    )}>
                      {integration.connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Terms */}
          <TabsContent value="terms" className="mt-6">
            <div className="max-w-lg">
              <Card className="p-5 gap-4">
                <h3 className="text-sm font-semibold text-foreground">Academic Terms</h3>
                <div className="space-y-2">
                  {[
                    { label: '2025-26 School Year', dates: 'Aug 2025 – Jun 2026', active: true },
                    { label: '2024-25 School Year', dates: 'Aug 2024 – Jun 2025', active: false },
                  ].map((term) => (
                    <div key={term.label} className={cn(
                      'flex items-center justify-between p-3 rounded-lg border',
                      term.active ? 'border-primary/40 bg-primary/5' : 'border-border'
                    )}>
                      <div>
                        <div className="text-sm font-medium text-foreground">{term.label}</div>
                        <div className="text-xs text-muted-foreground">{term.dates}</div>
                      </div>
                      {term.active && (
                        <span className="text-[11px] font-semibold uppercase text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <button onClick={() => toast.info('New term setup coming soon')} className="w-full py-2.5 rounded-lg text-sm font-medium text-muted-foreground border border-dashed border-border bg-transparent cursor-pointer transition-colors hover:border-muted-foreground hover:text-foreground">
                  + Add new term
                </button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </ContentArea>
    </>
  )
}

/* ── Sub-components ── */

function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Sun className="size-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Dark mode</span>
      </div>
      <Switch
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
      />
    </div>
  )
}

function ToggleSetting({ label, description, defaultOn = true }: { label: string; description: string; defaultOn?: boolean }) {
  const [enabled, setEnabled] = useState(defaultOn)

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <div className="text-sm font-medium text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={(checked) => {
          setEnabled(checked)
          toast.success(`${label} ${checked ? 'enabled' : 'disabled'}`)
        }}
      />
    </div>
  )
}
