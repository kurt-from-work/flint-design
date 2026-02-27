import { mockClasses } from '@/common/constants'
import GradebookClassClient from './_client'

export function generateStaticParams() {
  return mockClasses.map((c) => ({ classId: c.id }))
}

export default function GradebookClassPage({ params }: { params: { classId: string } }) {
  return <GradebookClassClient classId={params.classId} />
}
