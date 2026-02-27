import { mockActivities } from '@/common/mock-data'
import ActivityEditClient from './_client'

export function generateStaticParams() {
  return mockActivities.map((a) => ({ id: a.id }))
}

export default function ActivityEditPage({ params }: { params: { id: string } }) {
  return <ActivityEditClient activityId={params.id} />
}
