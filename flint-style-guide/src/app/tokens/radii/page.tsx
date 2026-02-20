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

function RadiusCard({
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
          {value}
        </Badge>
      </Group>
      <Box
        style={{
          height: 80,
          width: '100%',
          background: 'var(--mantine-primary-color-light)',
          border: '2px solid var(--mantine-primary-color-filled)',
          borderRadius: value,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text size="xs" c="dimmed" ff="monospace">
          radius-{mantineKey}
        </Text>
      </Box>
      <Text size="xs" c="dimmed" mt="sm" ff="monospace">
        --mantine-radius-{mantineKey}: {value}
      </Text>
    </Card>
  )
}

export default function RadiiPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()

  const radii = [
    { label: 'Extra Small', key: 'xs', value: theme.radius.xs },
    { label: 'Small', key: 'sm', value: theme.radius.sm },
    { label: 'Medium', key: 'md', value: theme.radius.md },
    { label: 'Large', key: 'lg', value: theme.radius.lg },
    { label: 'Extra Large', key: 'xl', value: theme.radius.xl },
  ]

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Border Radii</Title>
        <Text c="dimmed">
          Border radius tokens for: {themeLabel}
        </Text>
      </Box>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
        {radii.map((r) => (
          <RadiusCard
            key={r.key}
            label={r.label}
            value={r.value}
            mantineKey={r.key}
          />
        ))}
      </SimpleGrid>
    </Stack>
  )
}
