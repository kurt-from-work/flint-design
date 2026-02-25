import { classIds } from '@/common/static-params'
import ClassGradebookPage from './client-page'

export function generateStaticParams() {
  return classIds.map((classId) => ({ classId }))
}

export default function Page() {
  return <ClassGradebookPage />
}
