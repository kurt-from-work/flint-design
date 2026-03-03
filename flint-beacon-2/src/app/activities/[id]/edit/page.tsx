import { mockActivities } from '@/common/mock-data'
import ActivityEditClient from './_client'

export function generateStaticParams() {
  return mockActivities.map((a) => ({ id: a.id }))
}

export default async function ActivityEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ActivityEditClient activityId={id} />
}
