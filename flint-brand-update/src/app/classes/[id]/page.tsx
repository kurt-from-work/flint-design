import { mockClasses } from '@/common/constants'
import ClassDetailClient from './_client'

export function generateStaticParams() {
  return mockClasses.map((c) => ({ id: c.id }))
}

export default function ClassDetailPage({ params }: { params: { id: string } }) {
  return <ClassDetailClient classId={params.id} />
}
