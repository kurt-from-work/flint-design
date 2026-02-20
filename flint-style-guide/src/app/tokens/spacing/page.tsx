'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Group,
  Badge,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function SpacingBar({
  label,
  value,
  mantineKey,
}: {
  label: string
  value: string
  mantineKey: string
}) {
  const numericValue = parseInt(value)

  return (
    <Card withBorder padding="sm" radius="md">
      <Group justify="space-between" mb="xs">
        <Group gap="xs">
          <Text size="sm" fw={600}>
            {label}
          </Text>
          <Badge size="xs" variant="light" color="gray">
            {value}
          </Badge>
        </Group>
        <Text size="xs" c="dimmed" ff="monospace">
          --mantine-spacing-{mantineKey}
        </Text>
      </Group>
      <Box
        style={{
          height: 24,
          width: `${Math.max(numericValue * 3, 12)}px`,
          maxWidth: '100%',
          background: 'var(--mantine-primary-color-filled)',
          borderRadius: 4,
          opacity: 0.8,
        }}
      />
    </Card>
  )
}

export default function SpacingPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()

  const spacingEntries = [
    { label: 'XS', value: theme.spacing.xs, key: 'xs' },
    { label: 'SM', value: theme.spacing.sm, key: 'sm' },
    { label: 'MD', value: theme.spacing.md, key: 'md' },
    { label: 'LG', value: theme.spacing.lg, key: 'lg' },
    { label: 'XL', value: theme.spacing.xl, key: 'xl' },
  ]

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Spacing</Title>
        <Text c="dimmed">
          Spacing scale for: {themeLabel}
        </Text>
      </Box>

      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Scale
        </Text>
        <Stack gap="xs">
          {spacingEntries.map((entry) => (
            <SpacingBar
              key={entry.key}
              label={entry.label}
              value={entry.value}
              mantineKey={entry.key}
            />
          ))}
        </Stack>
      </Box>

      <Divider />

      {/* Visual comparison */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Visual Comparison
        </Text>
        <Card withBorder padding="lg" radius="md">
          <Group gap={0}>
            {spacingEntries.map((entry) => (
              <Box
                key={entry.key}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  marginRight: 16,
                }}
              >
                <Box
                  style={{
                    width: parseInt(entry.value),
                    height: parseInt(entry.value),
                    background: 'var(--mantine-primary-color-filled)',
                    borderRadius: 2,
                    minWidth: 4,
                    minHeight: 4,
                  }}
                />
                <Text size="xs" c="dimmed">
                  {entry.label}
                </Text>
                <Text size="xs" fw={500}>
                  {entry.value}
                </Text>
              </Box>
            ))}
          </Group>
        </Card>
      </Box>
    </Stack>
  )
}
