import GroupDetailPage from './_client'

export function generateStaticParams() {
  return [{ id: 'group-1' }]
}

export default function Page() {
  return <GroupDetailPage />
}
