'use client'

import { Box, Group, Text, Anchor } from '@mantine/core'
import { IconHome } from '@tabler/icons-react'
import Link from 'next/link'

interface Breadcrumb {
  label: string
  href?: string
}

interface PrototypeHeaderProps {
  breadcrumbs?: Breadcrumb[]
  actions?: React.ReactNode
}

export function PrototypeHeader({ breadcrumbs, actions }: PrototypeHeaderProps) {
  return (
    <Box
      style={{
        padding: '10px 20px',
        borderBottom: '1px solid var(--mantine-color-default-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 44,
        flexShrink: 0,
      }}
    >
      <Group gap={6}>
        <IconHome size={14} color="var(--mantine-color-dimmed)" />
        {breadcrumbs?.map((crumb, i) => (
          <Group key={i} gap={6}>
            {i > 0 && (
              <Text size="xs" c="dimmed">
                {'>'}
              </Text>
            )}
            {crumb.href ? (
              <Anchor component={Link} href={crumb.href} size="sm" c="dimmed">
                {crumb.label}
              </Anchor>
            ) : (
              <Text size="sm">{crumb.label}</Text>
            )}
          </Group>
        ))}
      </Group>
      {actions && <Group gap="xs">{actions}</Group>}
    </Box>
  )
}
