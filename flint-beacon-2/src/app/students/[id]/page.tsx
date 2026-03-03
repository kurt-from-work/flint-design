import StudentProfileClient from './_client'

export function generateStaticParams() {
  return [{ id: 'stu-1' }, { id: 'eli-1' }]
}

export default async function StudentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <StudentProfileClient id={id} />
}
