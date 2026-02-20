'use client'

import { useState } from 'react'
import {
  Title, Text, Box, Stack, Card, Group, Divider, SimpleGrid,
  Accordion, Avatar, Badge, ColorSwatch as MantineColorSwatch,
  Image, Indicator, Kbd, Spoiler, ThemeIcon, Timeline,
  useMantineTheme,
} from '@mantine/core'
import {
  IconStar, IconHeart, IconFlame, IconBrain, IconBook,
  IconGitBranch, IconGitCommit, IconGitPullRequest, IconMessageDots,
  IconUsers, IconClock, IconCheck,
} from '@tabler/icons-react'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function Showcase({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card withBorder padding="lg" radius="md">
      <Text size="sm" fw={600} mb={2}>{title}</Text>
      {description && <Text size="xs" c="dimmed" mb="md">{description}</Text>}
      {children}
    </Card>
  )
}

export default function DataDisplayPage() {
  const { themeLabel } = useStyleGuideTheme()
  const theme = useMantineTheme()

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Data Display</Title>
        <Text c="dimmed">Data visualization and display components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Accordion">
        <Accordion defaultValue="item-1">
          <Accordion.Item value="item-1">
            <Accordion.Control icon={<IconBook size={16} />}>Getting Started with Brainstorms</Accordion.Control>
            <Accordion.Panel>
              <Text size="sm" c="dimmed">Brainstorms are collaborative activities where students share ideas in real-time. Create a prompt and let students respond.</Text>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="item-2">
            <Accordion.Control icon={<IconBrain size={16} />}>Using AI Assistance</Accordion.Control>
            <Accordion.Panel>
              <Text size="sm" c="dimmed">Sparky can help generate discussion prompts, rubrics, and activity templates based on your curriculum objectives.</Text>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="item-3">
            <Accordion.Control icon={<IconUsers size={16} />}>Managing Student Responses</Accordion.Control>
            <Accordion.Panel>
              <Text size="sm" c="dimmed">View, sort, and grade student responses in real-time. Export results as CSV for your gradebook.</Text>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Showcase>

      <Divider />

      <Showcase title="Avatar" description="User and entity avatars">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Sizes</Text>
          <Group>
            <Avatar size="xs" color="blue" radius="xl">KJ</Avatar>
            <Avatar size="sm" color="blue" radius="xl">KJ</Avatar>
            <Avatar size="md" color="blue" radius="xl">KJ</Avatar>
            <Avatar size="lg" color="blue" radius="xl">KJ</Avatar>
            <Avatar size="xl" color="blue" radius="xl">KJ</Avatar>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Colors</Text>
          <Group>
            <Avatar color="blue" radius="xl">AB</Avatar>
            <Avatar color="green" radius="xl">CD</Avatar>
            <Avatar color="red" radius="xl">EF</Avatar>
            <Avatar color="violet" radius="xl">GH</Avatar>
            <Avatar color="orange" radius="xl">IJ</Avatar>
            <Avatar color="cyan" radius="xl">KL</Avatar>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Avatar Group</Text>
          <Avatar.Group>
            <Avatar color="blue" radius="xl">A</Avatar>
            <Avatar color="green" radius="xl">B</Avatar>
            <Avatar color="red" radius="xl">C</Avatar>
            <Avatar color="violet" radius="xl">D</Avatar>
            <Avatar radius="xl">+12</Avatar>
          </Avatar.Group>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Badge" description="Labels and status indicators">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Variants</Text>
          <Group>
            <Badge variant="filled">Filled</Badge>
            <Badge variant="light">Light</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="dot">Dot</Badge>
            <Badge variant="default">Default</Badge>
            <Badge variant="transparent">Transparent</Badge>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Colors</Text>
          <Group>
            <Badge color="blue">Blue</Badge>
            <Badge color="green">Green</Badge>
            <Badge color="red">Red</Badge>
            <Badge color="violet">Violet</Badge>
            <Badge color="orange">Orange</Badge>
            <Badge color="cyan">Cyan</Badge>
            <Badge color="pink">Pink</Badge>
            <Badge color="gray">Gray</Badge>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Sizes</Text>
          <Group>
            <Badge size="xs">Extra Small</Badge>
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
            <Badge size="xl">Extra Large</Badge>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Contextual</Text>
          <Group>
            <Badge color="green" variant="light" leftSection={<Box component="span" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}>Live</Badge>
            <Badge color="blue" variant="light">Draft</Badge>
            <Badge color="gray" variant="light">Archived</Badge>
            <Badge color="red" variant="light">Overdue</Badge>
          </Group>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="ColorSwatch" description="Color sample indicators">
        <Group>
          <MantineColorSwatch color="var(--mantine-primary-color-filled)" size={32} />
          <MantineColorSwatch color="var(--mantine-color-body)" size={32} />
          <MantineColorSwatch color="var(--mantine-color-white)" size={32} />
          <MantineColorSwatch color="var(--mantine-color-dark-9)" size={32} />
          <MantineColorSwatch color="var(--mantine-color-text)" size={32} />
          <MantineColorSwatch color="var(--mantine-color-default-border)" size={32} />
        </Group>
      </Showcase>

      <Showcase title="Indicator" description="Status dots on elements">
        <Group gap="xl">
          <Indicator>
            <Avatar size="lg" radius="xl" color="blue">KJ</Avatar>
          </Indicator>
          <Indicator color="red" processing>
            <Avatar size="lg" radius="xl" color="green">AB</Avatar>
          </Indicator>
          <Indicator inline label="3" size={16}>
            <Avatar size="lg" radius="xl" color="violet">CD</Avatar>
          </Indicator>
          <Indicator color="green" offset={4}>
            <Avatar size="lg" radius="xl" color="cyan">EF</Avatar>
          </Indicator>
          <Indicator disabled>
            <Avatar size="lg" radius="xl" color="gray">GH</Avatar>
          </Indicator>
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="Kbd" description="Keyboard key indicators">
        <Group gap="md">
          <Kbd>⌘</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>Alt</Kbd>
          <Group gap={4}>
            <Kbd>⌘</Kbd> + <Kbd>K</Kbd>
          </Group>
          <Group gap={4}>
            <Kbd>⌘</Kbd> + <Kbd>Shift</Kbd> + <Kbd>P</Kbd>
          </Group>
          <Group gap={4}>
            <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd>
          </Group>
        </Group>
      </Showcase>

      <Showcase title="Spoiler" description="Show/hide long content">
        <Spoiler maxHeight={60} showLabel="Show more" hideLabel="Hide">
          <Text size="sm">
            This brainstorm activity focuses on analyzing the causes and effects of the Civil War.
            Students will examine primary sources including letters, newspaper articles, and political
            cartoons from the period. The activity is designed to promote critical thinking and
            collaborative discussion among students. Each student will contribute at least three
            unique observations and respond to two of their peers. The teacher can monitor responses
            in real-time and highlight exemplary contributions for class discussion.
          </Text>
        </Spoiler>
      </Showcase>

      <Divider />

      <Showcase title="ThemeIcon" description="Themed icon containers">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Variants</Text>
          <Group>
            <ThemeIcon variant="filled"><IconFlame size={18} /></ThemeIcon>
            <ThemeIcon variant="light"><IconFlame size={18} /></ThemeIcon>
            <ThemeIcon variant="outline"><IconFlame size={18} /></ThemeIcon>
            <ThemeIcon variant="default"><IconFlame size={18} /></ThemeIcon>
            <ThemeIcon variant="transparent"><IconFlame size={18} /></ThemeIcon>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Colors & Sizes</Text>
          <Group>
            <ThemeIcon color="blue" size="lg" radius="xl"><IconBrain size={20} /></ThemeIcon>
            <ThemeIcon color="green" size="lg" radius="xl"><IconCheck size={20} /></ThemeIcon>
            <ThemeIcon color="red" size="lg" radius="xl"><IconHeart size={20} /></ThemeIcon>
            <ThemeIcon color="violet" size="lg" radius="xl"><IconStar size={20} /></ThemeIcon>
            <ThemeIcon color="orange" size="xl" radius="xl"><IconFlame size={24} /></ThemeIcon>
          </Group>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Timeline" description="Chronological event display">
        <Timeline active={2} bulletSize={24} lineWidth={2}>
          <Timeline.Item bullet={<IconGitBranch size={12} />} title="Activity created">
            <Text c="dimmed" size="sm">Kurt created &quot;Civil War Causes & Effects&quot;</Text>
            <Text size="xs" mt={4} c="dimmed">2 hours ago</Text>
          </Timeline.Item>
          <Timeline.Item bullet={<IconGitCommit size={12} />} title="Content added">
            <Text c="dimmed" size="sm">Added 5 discussion prompts and a rubric</Text>
            <Text size="xs" mt={4} c="dimmed">1 hour ago</Text>
          </Timeline.Item>
          <Timeline.Item bullet={<IconGitPullRequest size={12} />} title="Session started" lineVariant="dashed">
            <Text c="dimmed" size="sm">Live session with 24 students connected</Text>
            <Text size="xs" mt={4} c="dimmed">30 minutes ago</Text>
          </Timeline.Item>
          <Timeline.Item bullet={<IconMessageDots size={12} />} title="Responses incoming">
            <Text c="dimmed" size="sm">18 students have submitted responses so far</Text>
            <Text size="xs" mt={4} c="dimmed">Just now</Text>
          </Timeline.Item>
        </Timeline>
      </Showcase>
    </Stack>
  )
}
