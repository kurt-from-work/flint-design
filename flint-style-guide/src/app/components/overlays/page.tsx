'use client'

import { useState } from 'react'
import {
  Title, Text, Box, Stack, Card, Group, Divider, Button,
  Modal, Drawer, Tooltip, Popover, HoverCard, Menu,
  LoadingOverlay, Overlay, ActionIcon, TextInput, Badge,
  useMantineTheme,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import {
  IconDots, IconEdit, IconTrash, IconShare, IconCopy,
  IconDownload, IconPlayerPlay, IconSettings, IconPlus,
  IconSearch,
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

export default function OverlaysPage() {
  const { themeLabel } = useStyleGuideTheme()
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false)
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure(false)
  const [loadingVisible, setLoadingVisible] = useState(false)

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Overlays</Title>
        <Text c="dimmed">Modal, drawer, tooltip, and overlay components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Modal">
        <Button onClick={openModal}>Open Modal</Button>
        <Modal opened={modalOpened} onClose={closeModal} title="Create New Activity" centered>
          <Stack gap="sm">
            <TextInput label="Activity Name" placeholder="Enter a name..." />
            <TextInput label="Subject" placeholder="e.g., Mathematics" />
            <Group justify="flex-end" mt="md">
              <Button variant="default" onClick={closeModal}>Cancel</Button>
              <Button onClick={closeModal}>Create</Button>
            </Group>
          </Stack>
        </Modal>
      </Showcase>

      <Showcase title="Drawer">
        <Button variant="light" onClick={openDrawer}>Open Drawer</Button>
        <Drawer opened={drawerOpened} onClose={closeDrawer} title="Activity Settings" position="right" size="md">
          <Stack gap="sm">
            <TextInput label="Activity Name" placeholder="Edit name..." />
            <TextInput label="Time Limit" placeholder="Minutes..." />
            <Text size="sm" c="dimmed">Configure settings for this activity.</Text>
          </Stack>
        </Drawer>
      </Showcase>

      <Divider />

      <Showcase title="Tooltip" description="Hover info overlays">
        <Group gap="md">
          <Tooltip label="Default tooltip">
            <Button variant="default">Hover me</Button>
          </Tooltip>
          <Tooltip label="With arrow" withArrow>
            <Button variant="default">With arrow</Button>
          </Tooltip>
          <Tooltip label="Opens on click" events={{ hover: false, focus: false, touch: true }}>
            <Button variant="default">Click tooltip</Button>
          </Tooltip>
          <Tooltip label="Multiline tooltip that wraps to show more information about this element" multiline w={200}>
            <Button variant="default">Multiline</Button>
          </Tooltip>
          <Tooltip.Floating label="I follow the cursor">
            <Button variant="default">Floating</Button>
          </Tooltip.Floating>
        </Group>
      </Showcase>

      <Showcase title="Popover" description="Rich content overlays">
        <Group gap="md">
          <Popover width={260} position="bottom" withArrow shadow="md">
            <Popover.Target>
              <Button variant="light">Click for popover</Button>
            </Popover.Target>
            <Popover.Dropdown>
              <Text size="sm" fw={500} mb="xs">Activity Details</Text>
              <Text size="xs" c="dimmed">This brainstorm was created on Jan 15, 2025 and has been run 3 times with 72 total student responses.</Text>
            </Popover.Dropdown>
          </Popover>
        </Group>
      </Showcase>

      <Showcase title="HoverCard" description="Content revealed on hover">
        <Group gap="md">
          <HoverCard width={280} shadow="md">
            <HoverCard.Target>
              <Button variant="subtle">Hover for details</Button>
            </HoverCard.Target>
            <HoverCard.Dropdown>
              <Group gap="sm" mb="xs">
                <Badge color="blue" variant="light">Brainstorm</Badge>
                <Badge color="green" variant="light" size="xs">Active</Badge>
              </Group>
              <Text size="sm" fw={500}>Civil War Causes & Effects</Text>
              <Text size="xs" c="dimmed" mt={4}>24 students · 3 sessions · Last run 2 hours ago</Text>
            </HoverCard.Dropdown>
          </HoverCard>
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="Menu" description="Dropdown action menus">
        <Group gap="md">
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <Button variant="default" rightSection={<IconDots size={14} />}>Actions</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Label>Activity</Menu.Label>
              <Menu.Item leftSection={<IconPlayerPlay size={14} />}>Start session</Menu.Item>
              <Menu.Item leftSection={<IconEdit size={14} />}>Edit</Menu.Item>
              <Menu.Item leftSection={<IconCopy size={14} />}>Duplicate</Menu.Item>
              <Menu.Item leftSection={<IconShare size={14} />}>Share</Menu.Item>
              <Menu.Item leftSection={<IconDownload size={14} />}>Export</Menu.Item>
              <Menu.Divider />
              <Menu.Label>Danger zone</Menu.Label>
              <Menu.Item color="red" leftSection={<IconTrash size={14} />}>Delete</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Menu shadow="md">
            <Menu.Target>
              <ActionIcon variant="subtle"><IconDots size={16} /></ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconEdit size={14} />}>Edit</Menu.Item>
              <Menu.Item leftSection={<IconTrash size={14} />} color="red">Delete</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="LoadingOverlay" description="Overlay with loading indicator">
        <Box pos="relative" style={{ minHeight: 120 }}>
          <LoadingOverlay visible={loadingVisible} zIndex={1000} overlayProps={{ radius: 'sm', blur: 2 }} />
          <Text size="sm" mb="md">Content underneath the overlay.</Text>
          <Button onClick={() => { setLoadingVisible(true); setTimeout(() => setLoadingVisible(false), 2000) }}>
            Show overlay (2s)
          </Button>
        </Box>
      </Showcase>

      <Showcase title="Overlay" description="Semi-transparent overlay">
        <Box pos="relative" style={{ height: 100, borderRadius: 'var(--mantine-radius-md)', overflow: 'hidden' }}>
          <Text size="sm" p="md">This content is covered by an overlay.</Text>
          <Overlay color="#000" backgroundOpacity={0.35} blur={2} />
        </Box>
      </Showcase>
    </Stack>
  )
}
