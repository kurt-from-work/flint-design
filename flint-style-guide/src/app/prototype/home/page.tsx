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
  Badge,
} from '@mantine/core'
import { IconSend } from '@tabler/icons-react'
import { PrototypeShell } from '@/components/prototype/PrototypeShell'

const quickActions = [
  { label: 'Lower reading level', emoji: '📄' },
  { label: 'Create a worksheet', emoji: '📋' },
  { label: 'Create a lesson plan', emoji: '📚' },
  { label: 'Create a grading rubric', emoji: '🎲' },
  { label: 'Grade papers/worksheets', emoji: '💯' },
  { label: 'Write report card comments', emoji: '📝' },
  { label: 'Write an email', emoji: '💌' },
  { label: 'Help me with something else', emoji: '🤔' },
]

const recentChats = [
  { title: 'Create Grading Rubric', time: '3 weeks ago' },
  { title: 'Create Grading Rubric', time: '3 weeks ago' },
  { title: 'Teaching French Independence Day', time: '3 weeks ago' },
  { title: 'French Language Learning Flashcards', time: '2 months ago' },
  { title: 'Cold War Activities for 8th Grade', time: '3 months ago' },
  { title: 'Oligarchy Government Discussion', time: '3 months ago' },
]

export default function PrototypeHomePage() {
  return (
    <PrototypeShell
      breadcrumbs={[
        { label: 'Home' },
      ]}
      headerActions={
        <Button variant="subtle" size="xs" leftSection={<span style={{ fontSize: 16 }}>🐕</span>}>
          &quot;Hey Sparky!&quot;
        </Button>
      }
    >
      {/* Sparky greeting */}
      <Group gap="md" mb="xl" align="flex-start">
        <Avatar size="lg" color="orange" radius="xl" variant="light">
          <span style={{ fontSize: 22 }}>🐕</span>
        </Avatar>
        <Card
          withBorder
          radius="lg"
          maw={500}
          padding="md"
          style={{ background: 'var(--mantine-color-gray-light)' }}
        >
          <Text size="sm" fw={500}>
            Hi! I&apos;m Sparky, your AI teaching assistant.
          </Text>
          <Text size="sm" mt={4}>
            What can I help you with today?
          </Text>
        </Card>
      </Group>

      {/* Start a chat */}
      <Box mb="xl">
        <Group justify="space-between" mb="sm">
          <Group gap="xs">
            <Text size="lg">💬</Text>
            <Title order={4}>Start a chat</Title>
          </Group>
          <Badge variant="light" size="sm">
            FOR TEACHERS
          </Badge>
        </Group>
        <Group gap="xs" wrap="wrap">
          {quickActions.map((action) => (
            <Button
              key={action.label}
              variant="default"
              size="sm"
              radius="xl"
              leftSection={<span style={{ fontSize: 14 }}>{action.emoji}</span>}
              style={{ fontWeight: 400 }}
            >
              {action.label}
            </Button>
          ))}
        </Group>
      </Box>

      {/* My recent chats */}
      <Box mb="xl">
        <Group justify="space-between" mb="sm">
          <Text size="sm" fw={600} c="dimmed">
            My recent chats
          </Text>
          <Button variant="subtle" size="xs" rightSection={<Text size="xs">&rarr;</Text>}>
            View all
          </Button>
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          {recentChats.map((chat, i) => (
            <Card
              key={i}
              withBorder
              padding="md"
              radius="md"
              style={{ cursor: 'pointer' }}
            >
              <Group gap="sm" wrap="nowrap">
                <Text size="sm" c="dimmed">💬</Text>
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Text size="sm" fw={500} lineClamp={1}>
                    {chat.title}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {chat.time}
                  </Text>
                </Box>
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </Box>

      {/* Create activity */}
      <Card withBorder padding="lg" radius="md">
        <Group justify="space-between" mb="sm">
          <Group gap="xs">
            <Text size="sm">✨</Text>
            <Text fw={600} size="sm">
              Create an activity
            </Text>
          </Group>
          <Group gap="xs">
            <Button variant="subtle" size="xs">
              What&apos;s an activity?
            </Button>
            <Button variant="subtle" size="xs">
              Explore public library
            </Button>
          </Group>
        </Group>
        <TextInput
          placeholder="Type a message here."
          radius="md"
          rightSection={<IconSend size={16} color="var(--mantine-color-dimmed)" />}
        />
      </Card>
    </PrototypeShell>
  )
}
