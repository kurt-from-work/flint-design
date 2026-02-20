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
  ThemeIcon,
  ScrollArea,
  useMantineTheme,
} from '@mantine/core'
import {
  IconSearch,
  IconMath,
  IconBook,
  IconGlobe,
  IconFlask,
  IconCode,
  IconLanguage,
  IconPalette,
  IconRun,
  IconPlus,
} from '@tabler/icons-react'
import { PrototypeShell } from '@/components/prototype/PrototypeShell'

interface CategoryDef {
  label: string
  icon: React.ElementType
  colorKey: string
}

const categories: CategoryDef[] = [
  { label: 'Math', icon: IconMath, colorKey: 'catMath' },
  { label: 'English', icon: IconBook, colorKey: 'catEnglish' },
  { label: 'Social Studies', icon: IconGlobe, colorKey: 'catSocial' },
  { label: 'Science', icon: IconFlask, colorKey: 'catScience' },
  { label: 'Comp Sci', icon: IconCode, colorKey: 'catCompSci' },
  { label: 'World Lang', icon: IconLanguage, colorKey: 'catWorldLang' },
  { label: 'Arts', icon: IconPalette, colorKey: 'catArts' },
  { label: 'Phys Ed', icon: IconRun, colorKey: 'catPhysEd' },
]

const libraryActivities = [
  {
    emoji: '✏️',
    emojiColor: '#FCE4EC',
    title: 'AP English Language FRQ Practice & Grader',
    preview:
      "Welcome to the AP Lang Essay Writing Simulator! ✍️ First, let's decide which type of essay you'd like to practice today.",
    creator: 'Ronin Patel',
    date: '2 years ago',
    sessions: '3.5K',
  },
  {
    emoji: '✏️',
    emojiColor: '#EDE7F6',
    title: 'AI Literacy for Students Unit 1: AI Terminology',
    preview:
      "Hello! I'm Sparky, your AI Literacy guide. Today, we'll be exploring basic AI terminology to build your understanding.",
    creator: 'Sun Paik',
    date: '9 months ago',
    sessions: '2.6K',
  },
  {
    emoji: '✏️',
    emojiColor: '#E3F2FD',
    title: 'AI Literacy for Students Unit 2: Is AI Good at This?',
    preview:
      "Hello! Today we're going to explore AI's strengths and weaknesses by analyzing different scenarios.",
    creator: 'Sun Paik',
    date: '9 months ago',
    sessions: '1.8K',
  },
  {
    emoji: '🍎',
    emojiColor: '#FFF3E0',
    title: 'Personal Study Companion',
    preview:
      "Hello! I'm here to help you review and study. You can share excerpts, or any other content you'd like to work with.",
    creator: 'Flint Team',
    date: '1 year ago',
    sessions: '2.1K',
  },
  {
    emoji: '✏️',
    emojiColor: '#FFF8E1',
    title: 'AI in Your Dream Career Journey',
    preview:
      "Hi! I'm excited to explore your dream career and how AI might fit into it. What's your dream job or career?",
    creator: 'Sun Paik',
    date: '8 months ago',
    sessions: '1.4K',
  },
]

export default function PrototypeLibraryPage() {
  const theme = useMantineTheme()

  return (
    <PrototypeShell
      breadcrumbs={[
        { label: 'Public library' },
      ]}
    >
      {/* Hero */}
      <Box ta="center" mb="lg">
        <Title order={3} mb="xs">
          Check out{' '}
          <Text
            component="span"
            inherit
            style={{
              borderBottom: `2px dashed ${theme.other.accent || 'var(--mantine-color-orange-5)'}`,
              color: theme.other.accent || 'var(--mantine-color-orange-5)',
            }}
          >
            activities
          </Text>{' '}
          from the public library
        </Title>
      </Box>

      {/* Search + sort */}
      <Group mb="lg" justify="center">
        <TextInput
          placeholder="Search all activities in the library"
          leftSection={<IconSearch size={16} />}
          style={{ width: 400 }}
          radius="md"
        />
        <Select
          data={['Most popular', 'Most recent', 'Alphabetical']}
          defaultValue="Most popular"
          size="sm"
          w={160}
          radius="md"
        />
      </Group>

      {/* Category pills */}
      <ScrollArea type="never" mb="xl">
        <Group gap="md" wrap="nowrap" justify="center">
          {categories.map((cat) => {
            const catColor =
              (theme.other as Record<string, string>)[cat.colorKey] ||
              'var(--mantine-color-dimmed)'
            return (
              <Button
                key={cat.label}
                variant="subtle"
                radius="xl"
                size="md"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  height: 'auto',
                  padding: '12px 16px',
                }}
              >
                <ThemeIcon
                  variant="light"
                  size={48}
                  radius="xl"
                  style={{
                    background: `${catColor}20`,
                    color: catColor,
                  }}
                >
                  <cat.icon size={24} />
                </ThemeIcon>
                <Text size="xs" fw={500} mt={4}>
                  {cat.label}
                </Text>
              </Button>
            )
          })}
        </Group>
      </ScrollArea>

      {/* Activity cards grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
        {/* Publish activity card */}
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
          <Text fw={600}>Publish an activity</Text>
        </Card>

        {libraryActivities.map((activity) => (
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
