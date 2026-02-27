'use client'

import { useState } from 'react'
import { IconBell, IconSettings, IconPlug } from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useRole } from '@/client/components/role-context'
import { StudentBlockedPage } from '@/client/components/student-blocked-page'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'general', label: 'General', icon: IconSettings },
  { id: 'notifications', label: 'Notifications', icon: IconBell },
  { id: 'integrations', label: 'Integrations', icon: IconPlug },
] as const

type Tab = (typeof tabs)[number]['id']

export default function SettingsPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBlockedPage />

  const [tab, setTab] = useState<Tab>('general')

  return (
    <>
      <PageHeader title="Settings" description="Manage your account and preferences." />
      <ContentArea>
        {/* Tab bar */}
        <div className="flex gap-1 mb-8 border-b border-border pb-px">
          {tabs.map((t) => {
            const Icon = t.icon
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-none cursor-pointer transition-colors rounded-t-lg -mb-px',
                  tab === t.id
                    ? 'bg-card text-foreground border-b-2 border-foreground'
                    : 'bg-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="size-4" stroke={1.75} />
                {t.label}
              </button>
            )
          })}
        </div>

        <div className="max-w-xl">
          {tab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">School Name</label>
                <input
                  type="text"
                  defaultValue="Ocean School"
                  className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Display Name</label>
                <input
                  type="text"
                  defaultValue="Max Medina"
                  className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="max.medina@oceanschool.edu"
                  className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-muted-foreground bg-secondary/50 outline-none"
                  disabled
                />
                <p className="text-xs text-muted-foreground mt-1">Contact your admin to change your email.</p>
              </div>
              <Button>Save changes</Button>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              {[
                { label: 'Email notifications', desc: 'Receive email updates about student activity', defaultOn: true },
                { label: 'Push notifications', desc: 'Browser push notifications for urgent items', defaultOn: false },
                { label: 'Weekly digest', desc: 'Summary of class performance sent every Monday', defaultOn: true },
                { label: 'Assignment reminders', desc: 'Remind students of upcoming due dates', defaultOn: true },
                { label: 'Score change alerts', desc: 'Notify when grades are updated or disputed', defaultOn: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 px-4 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={item.defaultOn} />
                </div>
              ))}
            </div>
          )}

          {tab === 'integrations' && (
            <div className="space-y-4">
              {[
                { name: 'Google Classroom', status: 'Connected', connected: true },
                { name: 'Canvas LMS', status: 'Not connected', connected: false },
                { name: 'Clever', status: 'Connected', connected: true },
                { name: 'PowerSchool SIS', status: 'Not connected', connected: false },
              ].map((int) => (
                <div key={int.name} className="flex items-center justify-between py-3 px-4 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium text-foreground">{int.name}</p>
                    <p className={cn('text-xs', int.connected ? 'text-status-green' : 'text-muted-foreground')}>
                      {int.status}
                    </p>
                  </div>
                  <Button variant={int.connected ? 'ghost' : 'secondary'} size="sm">
                    {int.connected ? 'Manage' : 'Connect'}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </ContentArea>
    </>
  )
}
