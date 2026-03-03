import { mockBrainstorms } from '@/common/mock-data'
import BrainstormDetailClient from './_client'

export function generateStaticParams() {
  return mockBrainstorms.map((b) => ({ id: b.id }))
}

export default async function BrainstormDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <BrainstormDetailClient brainstormId={id} />
}
