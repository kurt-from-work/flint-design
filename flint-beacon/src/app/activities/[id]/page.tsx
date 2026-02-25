import { activityIds } from '@/common/static-params'
import ActivityDetailPage from './client-page'

export function generateStaticParams() {
  return activityIds.map((id) => ({ id }))
}

export default function Page() {
  return <ActivityDetailPage />
}
