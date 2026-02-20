'use client'

import { Box, ScrollArea } from '@mantine/core'
import { PrototypeSidebar } from './PrototypeSidebar'
import { PrototypeHeader } from './PrototypeHeader'

interface PrototypeShellProps {
  children: React.ReactNode
  breadcrumbs?: { label: string; href?: string }[]
  headerActions?: React.ReactNode
}

export function PrototypeShell({
  children,
  breadcrumbs,
  headerActions,
}: PrototypeShellProps) {
  return (
    <Box
      style={{
        display: 'flex',
        height: 'calc(100vh - 48px)',
        overflow: 'hidden',
        borderRadius: 'var(--mantine-radius-md)',
        border: '1px solid var(--mantine-color-default-border)',
        background: 'var(--sg-paper, var(--mantine-color-body))',
      }}
    >
      <PrototypeSidebar />
      <Box
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <PrototypeHeader breadcrumbs={breadcrumbs} actions={headerActions} />
        <ScrollArea style={{ flex: 1 }}>
          <Box p="xl">{children}</Box>
        </ScrollArea>
      </Box>
    </Box>
  )
}
