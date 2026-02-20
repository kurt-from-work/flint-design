'use client'

import {
  Title, Text, Box, Stack, Card, Group, Divider,
  Anchor, Breadcrumbs, Burger, NavLink, Pagination,
  Stepper, Tabs, Badge, useMantineTheme,
} from '@mantine/core'
import { useState } from 'react'
import {
  IconHome, IconSettings, IconUser, IconPhoto, IconMessageCircle,
  IconBrain, IconBook, IconChartBar, IconFolder,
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

export default function NavigationPage() {
  const { themeLabel } = useStyleGuideTheme()
  const [burgerOpen, setBurgerOpen] = useState(false)
  const [activePage, setActivePage] = useState(1)
  const [activeStep, setActiveStep] = useState(1)

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Navigation</Title>
        <Text c="dimmed">Navigation components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Anchor" description="Styled link component">
        <Group gap="md">
          <Anchor href="#">Default link</Anchor>
          <Anchor href="#" c="dimmed">Dimmed link</Anchor>
          <Anchor href="#" underline="always">Always underline</Anchor>
          <Anchor href="#" underline="never">Never underline</Anchor>
          <Anchor href="#" size="sm">Small link</Anchor>
          <Anchor href="#" size="lg">Large link</Anchor>
        </Group>
      </Showcase>

      <Showcase title="Breadcrumbs">
        <Stack gap="md">
          <Breadcrumbs>
            <Anchor href="#">Home</Anchor>
            <Anchor href="#">Activities</Anchor>
            <Anchor href="#">Brainstorms</Anchor>
            <Text>Civil War Causes</Text>
          </Breadcrumbs>
          <Breadcrumbs separator="→">
            <Anchor href="#">Dashboard</Anchor>
            <Anchor href="#">Classes</Anchor>
            <Text>AP Chemistry</Text>
          </Breadcrumbs>
        </Stack>
      </Showcase>

      <Showcase title="Burger" description="Hamburger menu toggle">
        <Group gap="md">
          <Burger opened={burgerOpen} onClick={() => setBurgerOpen((o) => !o)} aria-label="Toggle navigation" />
          <Burger opened={!burgerOpen} onClick={() => setBurgerOpen((o) => !o)} size="sm" />
          <Burger opened={burgerOpen} onClick={() => setBurgerOpen((o) => !o)} size="lg" />
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="NavLink" description="Sidebar-style navigation links">
        <Box style={{ maxWidth: 280 }}>
          <NavLink label="Dashboard" leftSection={<IconHome size={16} />} active />
          <NavLink label="Activities" leftSection={<IconBook size={16} />} defaultOpened>
            <NavLink label="Brainstorms" />
            <NavLink label="Assessments" />
            <NavLink label="Discussions" />
          </NavLink>
          <NavLink label="Analytics" leftSection={<IconChartBar size={16} />} rightSection={<Badge size="xs" variant="light">New</Badge>} />
          <NavLink label="Library" leftSection={<IconFolder size={16} />} />
          <NavLink label="Settings" leftSection={<IconSettings size={16} />} disabled />
        </Box>
      </Showcase>

      <Divider />

      <Showcase title="Pagination">
        <Stack gap="md">
          <Pagination total={10} value={activePage} onChange={setActivePage} />
          <Pagination total={10} value={activePage} onChange={setActivePage} size="sm" />
          <Pagination total={10} value={activePage} onChange={setActivePage} withEdges />
        </Stack>
      </Showcase>

      <Showcase title="Stepper">
        <Stepper active={activeStep} onStepClick={setActiveStep}>
          <Stepper.Step label="Create" description="Set up activity">
            <Text size="sm" mt="md">Step 1: Configure your activity settings.</Text>
          </Stepper.Step>
          <Stepper.Step label="Content" description="Add questions">
            <Text size="sm" mt="md">Step 2: Add questions and content.</Text>
          </Stepper.Step>
          <Stepper.Step label="Review" description="Preview & publish">
            <Text size="sm" mt="md">Step 3: Review and publish to students.</Text>
          </Stepper.Step>
          <Stepper.Completed>
            <Text size="sm" mt="md">Activity published successfully!</Text>
          </Stepper.Completed>
        </Stepper>
      </Showcase>

      <Divider />

      <Showcase title="Tabs">
        <Stack gap="md">
          <Tabs defaultValue="brainstorms">
            <Tabs.List>
              <Tabs.Tab value="brainstorms" leftSection={<IconBrain size={14} />}>Brainstorms</Tabs.Tab>
              <Tabs.Tab value="gallery" leftSection={<IconPhoto size={14} />}>Gallery</Tabs.Tab>
              <Tabs.Tab value="messages" leftSection={<IconMessageCircle size={14} />}>Messages</Tabs.Tab>
              <Tabs.Tab value="settings" leftSection={<IconSettings size={14} />}>Settings</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="brainstorms" pt="xs">
              <Text size="sm" c="dimmed">Brainstorm sessions and activities</Text>
            </Tabs.Panel>
            <Tabs.Panel value="gallery" pt="xs">
              <Text size="sm" c="dimmed">Student work gallery</Text>
            </Tabs.Panel>
          </Tabs>

          <Text size="xs" fw={600} c="dimmed" tt="uppercase" mt="sm">Outline variant</Text>
          <Tabs defaultValue="first" variant="outline">
            <Tabs.List>
              <Tabs.Tab value="first">Overview</Tabs.Tab>
              <Tabs.Tab value="second">Responses</Tabs.Tab>
              <Tabs.Tab value="third">Analytics</Tabs.Tab>
            </Tabs.List>
          </Tabs>

          <Text size="xs" fw={600} c="dimmed" tt="uppercase" mt="sm">Pills variant</Text>
          <Tabs defaultValue="first" variant="pills">
            <Tabs.List>
              <Tabs.Tab value="first">All</Tabs.Tab>
              <Tabs.Tab value="second">Active</Tabs.Tab>
              <Tabs.Tab value="third">Archived</Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </Stack>
      </Showcase>
    </Stack>
  )
}
