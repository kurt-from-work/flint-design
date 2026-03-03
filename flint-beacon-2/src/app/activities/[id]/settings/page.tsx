import ActivityBuilderPage from './_client'

export function generateStaticParams() {
  return [
    { id: 'act-1' }, { id: 'act-2' }, { id: 'act-3' }, { id: 'act-4' }, { id: 'act-5' },
    { id: 'bact-1' }, { id: 'bact-2' }, { id: 'bact-3' }, { id: 'bact-4' }, { id: 'bact-5' },
    { id: 'bact-6' }, { id: 'bact-7' }, { id: 'bact-8' }, { id: 'bact-9' }, { id: 'bact-10' },
  ]
}

export default function Page() {
  return <ActivityBuilderPage />
}
