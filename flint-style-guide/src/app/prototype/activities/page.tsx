'use client'

import {
  Box,
  Text,
  Title,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Avatar,
  Button,
  TextInput,
  Select,
  Anchor,
  useMantineTheme,
} from '@mantine/core'
import {
  IconSearch,
  IconPlus,
  IconWorld,
  IconMessageCircle,
  IconFileImport,
} from '@tabler/icons-react'
import { PrototypeShell } from '@/components/prototype/PrototypeShell'

const sampleActivities = [
  {
    emoji: '🎨',
    emojiColor: '#E8DEF8',
    title: 'Building an LMS Interface with Claude AI',
    preview:
      "Hey there! 👋 I'm excited to help you learn how to design and build a Learning Management System interface using Claude AI!",
    creator: 'Kurt Jeske',
    date: '1 week ago',
    badge: 'Unlisted',
    sessions: 0,
  },
  {
    emoji: '🏢',
    emojiColor: '#D3E4FD',
    title: 'Discovering São Paulo: Q&A for Young Explorers',
    preview:
      "Hello, young explorers! 👋 I'm Flint, and I'm here to help you learn about the amazing city of São Paulo in Brazil!",
    creator: 'Kurt Jeske',
    date: '2 months ago',
    badge: 'Unlisted',
    sessions: 1,
  },
  {
    emoji: '✏️',
    emojiColor: '#FCE4EC',
    title: 'AP English Language FRQ Practice & Grader',
    preview:
      "Welcome to the AP Lang Essay Writing Simulator! ✍️ First, let's decide which type of essay you'd like to practice today.",
    creator: 'Kurt Jeske',
    date: '2 months ago',
    badge: 'Unlisted',
    sessions: 0,
  },
  {
    emoji: '🍎',
    emojiColor: '#FFF3E0',
    title: 'French Food Vocabulary Flashcards',
    preview:
      "Bonjour! Ready to practice your French food vocabulary? I'll show you photos of different food items.",
    creator: 'Kurt Jeske',
    date: '2 months ago',
    badge: 'Unlisted',
    sessions: 0,
  },
  {
    emoji: '📝',
    emojiColor: '#E8F5E9',
    title: 'ACT English Practice',
    preview:
      "Welcome to Dynamic ACT English Practice! I'll generate unique passages with grammatical challenges for you to solve.",
    creator: 'Kurt Jeske',
    date: '4 months ago',
    badge: 'Unlisted',
    sessions: 0,
  },
]

export default function PrototypeActivitiesPage() {
  const theme = useMantineTheme()

  return (
    <PrototypeShell
      breadcrumbs={[
        { label: 'My activities' },
      ]}
      headerActions={
        <Group gap="xs">
          <Button variant="subtle" size="xs" leftSection={<IconFileImport size={14} />}>
            Import activities
          </Button>
          <Button variant="subtle" size="xs" leftSection={<span style={{ fontSize: 16 }}>🐕</span>}>
            &quot;Hey Sparky!&quot;
          </Button>
        </Group>
      }
    >
      {/* Hero */}
      <Box ta="center" mb="lg">
        <Title order={3} mb="xs">
          Personalize learning with{' '}
          <Text
            component="span"
            inherit
            style={{
              borderBottom: `2px dashed ${theme.other.accent || 'var(--mantine-color-orange-5)'}`,
              color: theme.other.accent || 'var(--mantine-color-orange-5)',
            }}
          >
            activities
          </Text>
        </Title>
      </Box>

      {/* Search + sort */}
      <Group mb="sm" justify="center">
        <TextInput
          placeholder="Search my activities"
          leftSection={<IconSearch size={16} />}
          style={{ width: 400 }}
          radius="md"
        />
        <Select
          data={['Most recent', 'Alphabetical', 'Most sessions']}
          defaultValue="Most recent"
          size="sm"
          w={160}
          radius="md"
        />
      </Group>

      {/* Explore link */}
      <Box ta="center" mb="xl">
        <Anchor size="sm" c={theme.other.accent || 'orange'}>
          <IconWorld size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Explore activities in the public library!
        </Anchor>
      </Box>

      {/* Activity cards grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
        {/* Create activity card */}
        <Card
          withBorder
          padding="xl"
          radius="lg"
          style={{
            borderStyle: 'dashed',
            textAlign: 'center',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 240,
          }}
        >
          <Box
            mb="sm"
            style={{
              width: 80,
              height: 80,
              borderRadius: 12,
              background: 'var(--mantine-color-gray-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconPlus size={32} color="var(--mantine-color-dimmed)" />
          </Box>
          <Text fw={600}>Create an activity</Text>
        </Card>

        {/* Activity cards */}
        {sampleActivities.map((activity) => (
          <Card
            key={activity.title}
            withBorder
            padding="md"
            radius="lg"
            style={{ cursor: 'pointer' }}
          >
            <Group gap="sm" mb="sm" wrap="nowrap">
              <Box
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: activity.emojiColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {activity.emoji}
              </Box>
              <Text size="sm" fw={600} lineClamp={2} style={{ flex: 1 }}>
                {activity.title}
              </Text>
            </Group>

            <Card
              padding="sm"
              radius="sm"
              mb="sm"
              style={{
                background:
                  theme.other.paleYellow ||
                  'var(--mantine-color-yellow-light)',
              }}
            >
              <Text size="xs" lineClamp={4}>
                {activity.preview}
              </Text>
            </Card>

            <Group gap="xs" wrap="nowrap">
              <Avatar size="xs" radius="xl" color="blue">
                {activity.creator
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </Avatar>
              <Text size="xs" c="dimmed">
                {activity.creator} created {activity.date}
              </Text>
            </Group>
            <Group gap="xs" mt={4}>
              <Text size="xs" c="dimmed">🔗 {activity.badge}</Text>
              <Text size="xs" c="dimmed">
                📋 {activity.sessions} sessions created
              </Text>
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </PrototypeShell>
  )
}
