import { libraryIds } from '@/common/static-params'
import LibraryDetailPage from './client-page'

export function generateStaticParams() {
  return libraryIds.map((id) => ({ id }))
}

export default function Page() {
  return <LibraryDetailPage />
}
