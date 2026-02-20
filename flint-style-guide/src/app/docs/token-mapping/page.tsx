'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Table,
  Badge,
  Group,
  CopyButton,
  ActionIcon,
  Tooltip,
  Tabs,
} from '@mantine/core'
import { IconCopy, IconCheck } from '@tabler/icons-react'
import {
  tokenMappings,
  TokenCategory,
  TokenMapping,
} from '@/themes/token-mapping'

function ColorDot({ color }: { color: string }) {
  if (!color || color.includes('…') || color.includes(',')) return null
  return (
    <Box
      component="span"
      style={{
        display: 'inline-block',
        width: 12,
        height: 12,
        borderRadius: 2,
        background: color,
        border: '1px solid var(--mantine-color-default-border)',
        verticalAlign: 'middle',
        marginRight: 4,
      }}
    />
  )
}

function CopyCell({ value }: { value: string }) {
  return (
    <Group gap={4} wrap="nowrap">
      <ColorDot color={value} />
      <Text size="xs" ff="monospace" style={{ flex: 1, wordBreak: 'break-all' }}>
        {value}
      </Text>
      <CopyButton value={value}>
        {({ copied, copy }) => (
          <Tooltip label={copied ? 'Copied' : 'Copy'} withArrow>
            <ActionIcon
              variant="subtle"
              color={copied ? 'teal' : 'gray'}
              size="xs"
              onClick={copy}
            >
              {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
            </ActionIcon>
          </Tooltip>
        )}
      </CopyButton>
    </Group>
  )
}

function MappingTable({ category }: { category: TokenCategory }) {
  const items = tokenMappings.filter((t) => t.category === category)

  return (
    <Table.ScrollContainer minWidth={700}>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Token</Table.Th>
            <Table.Th>Mantine Variable</Table.Th>
            <Table.Th>Current</Table.Th>
            <Table.Th>Flint Light</Table.Th>
            <Table.Th>Flint Dark</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {items.map((t) => (
            <Table.Tr key={t.mantineVar + t.label}>
              <Table.Td>
                <Text size="sm" fw={500}>
                  {t.label}
                </Text>
                {t.notes && (
                  <Text size="xs" c="dimmed">
                    {t.notes}
                  </Text>
                )}
              </Table.Td>
              <Table.Td>
                <Text size="xs" ff="monospace" c="dimmed">
                  {t.mantineVar}
                </Text>
              </Table.Td>
              <Table.Td>
                <CopyCell value={t.currentValue} />
              </Table.Td>
              <Table.Td>
                <CopyCell value={t.flintLightValue} />
              </Table.Td>
              <Table.Td>
                <CopyCell value={t.flintDarkValue} />
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  )
}

const categories: { key: TokenCategory; label: string }[] = [
  { key: 'color', label: 'Colors' },
  { key: 'typography', label: 'Typography' },
  { key: 'spacing', label: 'Spacing' },
  { key: 'radius', label: 'Radius' },
  { key: 'shadow', label: 'Shadows' },
  { key: 'layout', label: 'Layout' },
]

export default function TokenMappingPage() {
  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Token Mapping</Title>
        <Text c="dimmed">
          Complete mapping of Mantine CSS variables to Flint design tokens.
          Click any value to copy it.
        </Text>
      </Box>

      <Tabs defaultValue="color">
        <Tabs.List mb="lg">
          {categories.map((cat) => (
            <Tabs.Tab key={cat.key} value={cat.key}>
              {cat.label}
              <Badge size="xs" variant="light" color="gray" ml={6}>
                {tokenMappings.filter((t) => t.category === cat.key).length}
              </Badge>
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {categories.map((cat) => (
          <Tabs.Panel key={cat.key} value={cat.key}>
            <Card withBorder padding={0} radius="md">
              <MappingTable category={cat.key} />
            </Card>
          </Tabs.Panel>
        ))}
      </Tabs>
    </Stack>
  )
}
