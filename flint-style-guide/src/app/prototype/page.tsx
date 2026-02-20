'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function PrototypePage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/prototype/home')
  }, [router])

  return null
}
