import { mockClasses } from '@/common/constants'
import ClassDetailClient from './_client'

export function generateStaticParams() {
  return mockClasses.map((c) => ({ id: c.id }))
}

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ClassDetailClient classId={id} />
}
