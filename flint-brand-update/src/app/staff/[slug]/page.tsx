import StaffProfilePage from './_client'

export function generateStaticParams() {
  return [
    { slug: 'max-medina' },
    { slug: 'dr-louise-grant' },
    { slug: 'ms-rachel-kim' },
    { slug: 'mr-james-sawyer' },
    { slug: 'ms-patricia-yang' },
  ]
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <StaffProfilePage slug={slug} />
}
