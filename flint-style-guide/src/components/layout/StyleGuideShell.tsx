'use client'

import { usePathname } from 'next/navigation'
import { Box, ScrollArea } from '@mantine/core'
import { StyleGuideSidebar } from './StyleGuideSidebar'
import { ThemeToggleBar } from './ThemeToggleBar'

export function StyleGuideShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isPrototype = pathname.startsWith('/prototype')

  return (
    <Box
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'var(--sg-desk)',
      }}
    >
      <StyleGuideSidebar />
      <Box
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <ThemeToggleBar />
        <Box
          component="main"
          style={{
            flex: 1,
            padding: isPrototype ? '8px' : '24px 32px',
            maxWidth: isPrototype ? '100%' : 1200,
            width: '100%',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  )
}
