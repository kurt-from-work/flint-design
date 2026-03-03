import { mockStudents } from '@/common/mock-data'
import StudentAnalyticsClient from './_client'

export function generateStaticParams() {
  return mockStudents.map((s) => ({ id: s.id }))
}

export default async function StudentAnalyticsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <StudentAnalyticsClient studentId={id} />
}
