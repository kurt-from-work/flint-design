'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import {
  IconBell,
  IconSettings,
  IconPlug,
  IconRefresh,
  IconCloud,
  IconUsers,
  IconSchool,
  IconMail,
} from '@tabler/icons-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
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

type IntegrationStatus = 'connected' | 'not_connected' | 'syncing'

interface Integration {
  name: string
  status: IntegrationStatus
  lastSync: string | null
  studentsImported: number
  classesImported: number
  icon: string
}

const integrations: Integration[] = [
  { name: 'Google Classroom', status: 'connected', lastSync: '2 hours ago', studentsImported: 342, classesImported: 13, icon: '🔗' },
  { name: 'Canvas LMS', status: 'not_connected', lastSync: null, studentsImported: 0, classesImported: 0, icon: '🎓' },
  { name: 'Clever', status: 'connected', lastSync: '1 day ago', studentsImported: 342, classesImported: 13, icon: '⚡' },
  { name: 'PowerSchool SIS', status: 'not_connected', lastSync: null, studentsImported: 0, classesImported: 0, icon: '📊' },
  { name: 'Edlink', status: 'syncing', lastSync: '5 min ago', studentsImported: 280, classesImported: 10, icon: '🔄' },
]

const dataImportSettings = [
  {
    label: 'Auto-sync roster changes',
    desc: 'Automatically update student rosters when changes are detected in your connected LMS or SIS.',
    defaultOn: true,
  },
  {
    label: 'Import grade data from LMS',
    desc: 'Pull existing grades from your LMS into Flint so students see a unified gradebook.',
    defaultOn: false,
  },
  {
    label: 'Push Flint grades to LMS',
    desc: 'Sync grades and scores from Flint back to your LMS gradebook automatically.',
    defaultOn: false,
  },
]

function StatusIndicator({ status }: { status: IntegrationStatus }) {
  if (status === 'syncing') {
    return (
      <span className="relative flex size-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-yellow opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-status-yellow" />
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex size-2.5 rounded-full',
        status === 'connected' ? 'bg-status-green' : 'bg-muted-foreground/40'
      )}
    />
  )
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const { status, name, icon, lastSync, studentsImported, classesImported } = integration

  return (
    <Card>
      <CardContent>
        <div className="flex items-start justify-between">
          {/* Left: icon, name, status */}
          <div className="flex items-start gap-3">
            <span className="text-xl mt-0.5" role="img" aria-label={name}>
              {icon}
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-foreground">{name}</p>
                <StatusIndicator status={status} />
                {status === 'connected' && <Badge variant="success">Connected</Badge>}
                {status === 'syncing' && <Badge variant="warning">Syncing...</Badge>}
              </div>

              {status === 'connected' && (
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <IconCloud className="size-3" stroke={1.75} />
                    Last sync: {lastSync}
                  </span>
                  <span className="flex items-center gap-1">
                    <IconUsers className="size-3" stroke={1.75} />
                    {studentsImported} students
                  </span>
                  <span className="flex items-center gap-1">
                    <IconSchool className="size-3" stroke={1.75} />
                    {classesImported} classes
                  </span>
                </div>
              )}

              {status === 'syncing' && (
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <IconCloud className="size-3" stroke={1.75} />
                    Last sync: {lastSync}
                  </span>
                  <span className="flex items-center gap-1">
                    <IconUsers className="size-3" stroke={1.75} />
                    {studentsImported} students
                  </span>
                  <span className="flex items-center gap-1">
                    <IconSchool className="size-3" stroke={1.75} />
                    {classesImported} classes
                  </span>
                </div>
              )}

              {status === 'not_connected' && (
                <p className="text-xs text-muted-foreground">Not connected</p>
              )}
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            {status === 'connected' && (
              <>
                <Button variant="ghost" size="sm">
                  <IconRefresh className="size-3.5" stroke={1.75} />
                  Sync Now
                </Button>
                <Button variant="secondary" size="sm">
                  Manage
                </Button>
              </>
            )}
            {status === 'syncing' && (
              <Button variant="ghost" size="sm" disabled>
                <IconRefresh className="size-3.5 animate-spin" stroke={1.75} />
                Syncing...
              </Button>
            )}
            {status === 'not_connected' && (
              <Button size="sm">
                Connect
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AdminIntegrationsTab() {
  return (
    <div className="space-y-8">
      {/* LMS & SIS Connections */}
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">LMS &amp; SIS Connections</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Connect your school&apos;s learning management and student information systems to sync rosters, grades, and assignments.
          </p>
        </div>
        <div className="space-y-3">
          {integrations.map((integration) => (
            <IntegrationCard key={integration.name} integration={integration} />
          ))}
        </div>
      </section>

      {/* Data Import Settings */}
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Data Import Settings</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Control how data flows between Flint and your connected systems.
          </p>
        </div>
        <div className="space-y-3">
          {dataImportSettings.map((item) => (
            <div key={item.label} className="flex items-center justify-between py-3 px-4 rounded-xl border border-border">
              <div className="pr-4">
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
              <Switch defaultChecked={item.defaultOn} />
            </div>
          ))}
        </div>
      </section>

      {/* Google Drive Integration */}
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Google Drive Integration</h3>
        </div>
        <Card>
          <CardContent>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <IconMail className="size-5 text-muted-foreground mt-0.5" stroke={1.75} />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">Google Drive</p>
                    <Badge variant="success">Connected</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Connected to max.medina@chiltonprep.edu
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Used for curriculum document uploads and shared resources.
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                Change Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function TeacherIntegrationsTab() {
  return (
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
  )
}

export default function SettingsPage() {
  const { isStudent, isParent, isAdmin } = useRole()
  if (isStudent || isParent) return <StudentBlockedPage />

  const [tab, setTab] = useState<Tab>('general')
  const { theme, setTheme } = useTheme()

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

        <div className={cn(tab === 'integrations' && isAdmin ? 'max-w-2xl' : 'max-w-xl')}>
          {tab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">School Name</label>
                <input
                  type="text"
                  defaultValue="Chilton Preparatory"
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
                  defaultValue="max.medina@chiltonprep.edu"
                  className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-muted-foreground bg-secondary/50 outline-none"
                  disabled
                />
                <p className="text-xs text-muted-foreground mt-1">Contact your admin to change your email.</p>
              </div>
              <div className="flex items-center justify-between py-3 px-4 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">Dark mode</p>
                  <p className="text-xs text-muted-foreground">Switch between light and dark appearance</p>
                </div>
                <Switch
                  checked={theme === 'dark'}
                  onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                />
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
            isAdmin ? <AdminIntegrationsTab /> : <TeacherIntegrationsTab />
          )}
        </div>
      </ContentArea>
    </>
  )
}
