'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  SimpleGrid,
  Card,
  Badge,
  Group,
  useMantineTheme,
} from '@mantine/core'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function ShadowCard({
  label,
  value,
  mantineKey,
}: {
  label: string
  value: string
  mantineKey: string
}) {
  return (
    <Card withBorder padding="md" radius="md">
      <Group justify="space-between" mb="md">
        <Text size="sm" fw={600}>
          {label}
        </Text>
        <Badge size="xs" variant="light" color="gray">
          {mantineKey}
        </Badge>
      </Group>
      <Box
        style={{
          height: 80,
          background: 'var(--mantine-color-body)',
          borderRadius: 'var(--mantine-radius-md)',
          boxShadow: value,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text size="xs" c="dimmed">
          shadow-{mantineKey}
        </Text>
      </Box>
      <Text
        size="xs"
        c="dimmed"
        mt="sm"
        ff="monospace"
        style={{ wordBreak: 'break-all' }}
      >
        {value}
      </Text>
    </Card>
  )
}

export default function ShadowsPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()

  const shadows = [
    { label: 'Extra Small', key: 'xs', value: theme.shadows.xs },
    { label: 'Small', key: 'sm', value: theme.shadows.sm },
    { label: 'Medium', key: 'md', value: theme.shadows.md },
    { label: 'Large', key: 'lg', value: theme.shadows.lg },
    { label: 'Extra Large', key: 'xl', value: theme.shadows.xl },
  ]

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Shadows</Title>
        <Text c="dimmed">
          Box shadow tokens for: {themeLabel}
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
        {shadows.map((s) => (
          <ShadowCard
            key={s.key}
            label={s.label}
            value={s.value}
            mantineKey={s.key}
          />
        ))}
      </SimpleGrid>
    </Stack>
  )
}
