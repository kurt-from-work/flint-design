import { mockStudents } from '@/common/mock-data'
import StudentAnalyticsClient from './_client'

export function generateStaticParams() {
  return mockStudents.map((s) => ({ id: s.id }))
}

export default function StudentAnalyticsPage({ params }: { params: { id: string } }) {
  return <StudentAnalyticsClient studentId={params.id} />
}
