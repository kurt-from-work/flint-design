import { activityIds } from '@/common/static-params'
import ActivitySharePage from './client-page'

export function generateStaticParams() {
  return activityIds.map((id) => ({ id }))
}

export default function Page() {
  return <ActivitySharePage />
}
