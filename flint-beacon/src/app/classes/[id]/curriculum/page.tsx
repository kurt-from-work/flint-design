import { classIds } from '@/common/static-params'
import CurriculumPage from './client-page'

export function generateStaticParams() {
  return classIds.map((id) => ({ id }))
}

export default function Page() {
  return <CurriculumPage />
}
