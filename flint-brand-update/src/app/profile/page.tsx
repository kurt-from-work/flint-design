'use client'

import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRole } from '@/client/components/role-context'

export default function ProfilePage() {
  const { user, role } = useRole()

  return (
    <>
      <PageHeader title="Profile" description="Your account information." />
      <ContentArea>
        <div className="max-w-md">
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-8">
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-2xl font-semibold text-muted-foreground border border-black/[0.03] dark:border-white/[0.03]">
                {user.initials}
              </div>
            )}
            <div>
              <h2 className="text-lg font-bold text-foreground">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <Badge className="mt-1 text-xs capitalize">{role}</Badge>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Display Name</label>
              <input
                type="text"
                defaultValue={user.name}
                className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Bio</label>
              <textarea
                defaultValue="Science teacher passionate about making chemistry accessible and fun."
                rows={3}
                className="w-full py-2.5 px-3 border border-border rounded-lg text-sm text-foreground bg-card outline-none focus:border-border-hover resize-none"
              />
            </div>
            <Button>Save profile</Button>
          </div>
        </div>
      </ContentArea>
    </>
  )
}
