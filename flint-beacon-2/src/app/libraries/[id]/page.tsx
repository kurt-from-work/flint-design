import { mockLibraries } from '@/common/mock-data'
import LibraryDetailClient from './_client'

export function generateStaticParams() {
  return mockLibraries.map((l) => ({ id: l.id }))
}

export default async function LibraryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <LibraryDetailClient libraryId={id} />
}
