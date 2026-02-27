import { mockActivities } from '@/common/mock-data'
import ActivityShareClient from './_client'

export function generateStaticParams() {
  return mockActivities.map((a) => ({ id: a.id }))
}

export default function ActivitySharePage({ params }: { params: { id: string } }) {
  return <ActivityShareClient activityId={params.id} />
}
