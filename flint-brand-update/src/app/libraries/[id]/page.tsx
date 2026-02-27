import { mockLibraries } from '@/common/mock-data'
import LibraryDetailClient from './_client'

export function generateStaticParams() {
  return mockLibraries.map((l) => ({ id: l.id }))
}

export default function LibraryDetailPage({ params }: { params: { id: string } }) {
  return <LibraryDetailClient libraryId={params.id} />
}
