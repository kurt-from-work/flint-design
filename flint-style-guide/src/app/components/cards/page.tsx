'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  SimpleGrid,
  Card,
  Group,
  Badge,
  Avatar,
  Button,
  Divider,
  ThemeIcon,
  useMantineTheme,
} from '@mantine/core'
import {
  IconFlame,
  IconUsers,
  IconClock,
  IconPlayerPlay,
  IconSparkles,
  IconBook,
  IconBrain,
} from '@tabler/icons-react'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

export default function CardsPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()
  const _o = theme.other // available for Flint-specific token display

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Cards</Title>
        <Text c="dimmed">
          Card patterns for: {themeLabel}
        </Text>
      </Box>

      {/* Basic Cards */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Basic Cards
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          <Card withBorder padding="lg" radius="md">
            <Text fw={600} mb="xs">
              Default Card
            </Text>
            <Text size="sm" c="dimmed">
              A basic card with border and padding. Used throughout the
              application for content grouping.
            </Text>
          </Card>

          <Card shadow="sm" padding="lg" radius="md">
            <Text fw={600} mb="xs">
              Shadow Card
            </Text>
            <Text size="sm" c="dimmed">
              Card with shadow instead of border. Used for elevated content
              like modals or popovers.
            </Text>
          </Card>

          <Card
            padding="lg"
            radius="md"
            style={{ background: 'var(--mantine-primary-color-filled)', color: '#fff' }}
          >
            <Text fw={600} mb="xs" c="white">
              Primary Card
            </Text>
            <Text size="sm" c="white" opacity={0.85}>
              Filled primary card for call-to-action sections.
            </Text>
          </Card>
        </SimpleGrid>
      </Box>

      <Divider />

      {/* Activity Cards */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Activity Cards
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <Card withBorder padding="md" radius="lg">
            <Group justify="space-between" mb="sm">
              <Badge
                variant="light"
                color="blue"
                leftSection={<IconBrain size={12} />}
              >
                Brainstorm
              </Badge>
              <Text size="xs" c="dimmed">
                3 sessions
              </Text>
            </Group>
            <Text fw={600} mb="xs">
              Civil War Causes & Effects
            </Text>
            <Text size="sm" c="dimmed" mb="md">
              Students analyze primary sources to identify key causes of the
              Civil War and their lasting effects.
            </Text>
            <Group justify="space-between">
              <Group gap="xs">
                <Avatar size={24} color="blue" radius="xl">
                  KJ
                </Avatar>
                <Text size="xs" c="dimmed">
                  Kurt Jeske
                </Text>
              </Group>
              <Button
                size="xs"
                variant="light"
                leftSection={<IconPlayerPlay size={14} />}
              >
                Start
              </Button>
            </Group>
          </Card>

          <Card withBorder padding="md" radius="lg">
            <Group justify="space-between" mb="sm">
              <Badge
                variant="light"
                color="green"
                leftSection={<IconBook size={12} />}
              >
                Assessment
              </Badge>
              <Group gap={4}>
                <Box
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'var(--mantine-color-green-6)',
                  }}
                />
                <Text size="xs" color="green" fw={500}>
                  Live
                </Text>
              </Group>
            </Group>
            <Text fw={600} mb="xs">
              Quadratic Functions Quiz
            </Text>
            <Text size="sm" c="dimmed" mb="md">
              Quick check on graphing quadratic functions, finding vertex,
              axis of symmetry, and intercepts.
            </Text>
            <Group justify="space-between">
              <Group gap="xs">
                <IconUsers size={14} color="var(--mantine-color-dimmed)" />
                <Text size="xs" c="dimmed">
                  24 students
                </Text>
                <IconClock size={14} color="var(--mantine-color-dimmed)" />
                <Text size="xs" c="dimmed">
                  15 min
                </Text>
              </Group>
              <Button size="xs" variant="filled" color="green">
                View
              </Button>
            </Group>
          </Card>
        </SimpleGrid>
      </Box>

      <Divider />

      {/* PD / Create Cards */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Create & PD Cards
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          <Card
            withBorder
            padding="lg"
            radius="lg"
            style={{
              borderStyle: 'dashed',
              cursor: 'pointer',
              textAlign: 'center',
            }}
          >
            <ThemeIcon
              variant="light"
              size="xl"
              radius="xl"
              mx="auto"
              mb="sm"
            >
              <IconFlame size={24} />
            </ThemeIcon>
            <Text fw={600} mb={4}>
              Create Activity
            </Text>
            <Text size="sm" c="dimmed">
              Start from scratch or use a template
            </Text>
          </Card>

          <Card
            withBorder
            padding="lg"
            radius="lg"
            style={{
              borderStyle: 'dashed',
              cursor: 'pointer',
              textAlign: 'center',
            }}
          >
            <ThemeIcon
              variant="light"
              color="violet"
              size="xl"
              radius="xl"
              mx="auto"
              mb="sm"
            >
              <IconSparkles size={24} />
            </ThemeIcon>
            <Text fw={600} mb={4}>
              AI Brainstorm
            </Text>
            <Text size="sm" c="dimmed">
              Let Sparky help you create something new
            </Text>
          </Card>

          <Card withBorder padding="lg" radius="lg">
            <Badge size="xs" variant="light" color="grape" mb="sm">
              Professional Development
            </Badge>
            <Text fw={600} mb="xs">
              Effective AI Prompting
            </Text>
            <Text size="sm" c="dimmed" mb="md">
              Learn strategies for crafting prompts that get the best results
              from AI assistants.
            </Text>
            <Group gap="xs">
              <IconClock size={14} color="var(--mantine-color-dimmed)" />
              <Text size="xs" c="dimmed">
                12 min read
              </Text>
            </Group>
          </Card>
        </SimpleGrid>
      </Box>
    </Stack>
  )
}
