import { mockActivities } from '@/common/mock-data'
import ActivityShareClient from './_client'

export function generateStaticParams() {
  return mockActivities.map((a) => ({ id: a.id }))
}

export default async function ActivitySharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ActivityShareClient activityId={id} />
}
