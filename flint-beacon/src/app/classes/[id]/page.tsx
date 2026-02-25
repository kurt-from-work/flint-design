import { classIds } from '@/common/static-params'
import ClassDetailPage from './client-page'

export function generateStaticParams() {
  return classIds.map((id) => ({ id }))
}

export default function Page() {
  return <ClassDetailPage />
}
