import { studentIds } from '@/common/static-params'
import StudentProfilePage from './client-page'

export function generateStaticParams() {
  return studentIds.map((id) => ({ id }))
}

export default function Page() {
  return <StudentProfilePage />
}
