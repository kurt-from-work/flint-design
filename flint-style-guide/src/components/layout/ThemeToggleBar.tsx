'use client'

import { SegmentedControl, Group, Text, Box } from '@mantine/core'
import { IconSun, IconMoon, IconPalette } from '@tabler/icons-react'
import {
  useStyleGuideTheme,
  StyleGuideTheme,
} from '@/themes/ThemeProvider'

const themeOptions = [
  {
    value: 'current-mantine',
    label: (
      <Group gap={6} wrap="nowrap">
        <IconPalette size={14} />
        <Text size="xs" fw={500}>
          Current
        </Text>
      </Group>
    ),
  },
  {
    value: 'flint-light',
    label: (
      <Group gap={6} wrap="nowrap">
        <IconSun size={14} />
        <Text size="xs" fw={500}>
          Flint Light
        </Text>
      </Group>
    ),
  },
  {
    value: 'flint-dark',
    label: (
      <Group gap={6} wrap="nowrap">
        <IconMoon size={14} />
        <Text size="xs" fw={500}>
          Flint Dark
        </Text>
      </Group>
    ),
  },
]

export function ThemeToggleBar() {
  const { activeTheme, setActiveTheme } = useStyleGuideTheme()

  return (
    <Box
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--mantine-color-default-border)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--sg-desk)',
      }}
    >
      <Text size="sm" fw={600} c="dimmed">
        Theme
      </Text>
      <SegmentedControl
        size="xs"
        value={activeTheme}
        onChange={(val) => setActiveTheme(val as StyleGuideTheme)}
        data={themeOptions}
        transitionDuration={200}
      />
    </Box>
  )
}
