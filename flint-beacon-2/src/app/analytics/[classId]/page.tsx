import { mockClasses } from '@/common/constants'
import ClassAnalyticsClient from './_client'

export function generateStaticParams() {
  return mockClasses.map((c) => ({ classId: c.id }))
}

export default function ClassAnalyticsPage({ params }: { params: { classId: string } }) {
  return <ClassAnalyticsClient classId={params.classId} />
}
