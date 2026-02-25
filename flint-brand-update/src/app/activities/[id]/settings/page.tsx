import ActivityBuilderPage from './_client'

export function generateStaticParams() {
  return [{ id: 'bact-1' }]
}

export default function Page() {
  return <ActivityBuilderPage />
}
