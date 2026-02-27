import { mockBrainstorms } from '@/common/mock-data'
import BrainstormDetailClient from './_client'

export function generateStaticParams() {
  return mockBrainstorms.map((b) => ({ id: b.id }))
}

export default function BrainstormDetailPage({ params }: { params: { id: string } }) {
  return <BrainstormDetailClient brainstormId={params.id} />
}
