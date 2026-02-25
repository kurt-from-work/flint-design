'use client'

import { useParams } from 'next/navigation'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { ChatBox } from '@/client/components/chat/chat-box'

export default function BrainstormDetailPage() {

  const params = useParams()

  return (
    <>
      <PageHeader
        title="Brainstorm"
        breadcrumbs={[
          { label: 'Brainstorms', href: '/brainstorms' },
          { label: `Brainstorm ${params.id}` },
        ]}
      />
      <ContentArea>
        <div className="max-w-[760px] mx-auto">
          {/* Mock conversation */}
          <div className="space-y-4 mb-6">
            <div className="flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0 mr-2 mt-1" />
              <div className="bg-secondary text-foreground px-4 py-3 rounded-2xl rounded-tl-sm text-sm leading-relaxed max-w-[80%]">
                Welcome back! Let&apos;s continue where we left off. What would you like to explore?
              </div>
            </div>
          </div>

          <ChatBox
            placeholder="Continue brainstorming..."
            showCamera={false}
          />
        </div>
      </ContentArea>
    </>
  )
}
