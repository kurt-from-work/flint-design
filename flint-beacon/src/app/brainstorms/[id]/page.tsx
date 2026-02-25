import { brainstormIds } from '@/common/static-params'
import BrainstormDetailPage from './client-page'

export function generateStaticParams() {
  return brainstormIds.map((id) => ({ id }))
}

export default function Page() {
  return <BrainstormDetailPage />
}
