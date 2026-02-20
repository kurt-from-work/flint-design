'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Box,
  Text,
  UnstyledButton,
  Group,
  Stack,
  Avatar,
  Badge,
  ScrollArea,
  Divider,
  ActionIcon,
  useMantineTheme,
} from '@mantine/core'
import {
  IconBell,
  IconSearch,
  IconHome,
  IconMessageCircle,
  IconLayoutGrid,
  IconChartBar,
  IconAdjustments,
  IconPlus,
  IconLibrary,
  IconWorld,
  IconSparkles,
} from '@tabler/icons-react'

interface NavItemDef {
  icon: React.ElementType
  label: string
  href: string
  badge?: string
}

const mainNavItems: NavItemDef[] = [
  { icon: IconBell, label: 'Notifications', href: '/prototype/home', badge: '6' },
  { icon: IconSearch, label: 'Search', href: '/prototype/home' },
  { icon: IconHome, label: 'Home', href: '/prototype/home' },
  { icon: IconMessageCircle, label: 'My chats', href: '/prototype/home' },
  { icon: IconLayoutGrid, label: 'My activities', href: '/prototype/activities' },
  { icon: IconChartBar, label: 'Analytics', href: '/prototype/home' },
  { icon: IconAdjustments, label: 'Settings & members', href: '/prototype/settings' },
]

function getActiveKey(pathname: string): string {
  if (pathname.includes('/prototype/settings')) return 'Settings & members'
  if (pathname.includes('/prototype/activities')) return 'My activities'
  if (pathname.includes('/prototype/library')) return 'Public library'
  return 'Home'
}

export function PrototypeSidebar() {
  const pathname = usePathname()
  const theme = useMantineTheme()
  const activeKey = getActiveKey(pathname)

  return (
    <Box
      style={{
        width: 220,
        minWidth: 220,
        height: '100%',
        borderRight: `1px solid ${theme.other.sidebarBorder || 'var(--mantine-color-default-border)'}`,
        background: theme.other.sidebarBg || 'var(--sg-sidebar)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Org header */}
      <Group gap={8} p="sm" pb="xs" wrap="nowrap">
        <Avatar size={28} radius="md" color="red" variant="filled">
          O
        </Avatar>
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" fw={700} lineClamp={1}>
            Orchard Academy
          </Text>
        </Box>
      </Group>

      {/* Main nav */}
      <ScrollArea flex={1} px={8} pb="sm">
        <Stack gap={2}>
          {mainNavItems.map((item) => {
            const active = activeKey === item.label
            return (
              <UnstyledButton
                key={item.label}
                component={Link}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  width: '100%',
                  padding: '7px 10px',
                  borderRadius: 'var(--mantine-radius-sm)',
                  fontSize: '14px',
                  fontWeight: active ? 600 : 400,
                  color: active
                    ? 'var(--mantine-color-text)'
                    : 'var(--mantine-color-dimmed)',
                  background: active
                    ? theme.other.hoverBg || 'var(--mantine-color-gray-light)'
                    : 'transparent',
                }}
              >
                <item.icon size={18} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <Badge size="xs" variant="filled" color="red" radius="xl">
                    {item.badge}
                  </Badge>
                )}
              </UnstyledButton>
            )
          })}
        </Stack>

        {/* Groups section */}
        <Box mt="md">
          <Group justify="space-between" px={10} mb={4}>
            <Text size="xs" fw={600} c="dimmed">
              Groups
            </Text>
            <UnstyledButton style={{ fontSize: 12, color: 'var(--mantine-color-dimmed)' }}>
              + Add
            </UnstyledButton>
          </Group>
          <UnstyledButton
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '6px 10px',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: '13px',
              color: 'var(--mantine-color-dimmed)',
            }}
          >
            <Box
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                background: theme.other.catScience || '#22c55e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              1
            </Box>
            <Text size="xs" lineClamp={1}>
              11th grade Physics
            </Text>
          </UnstyledButton>
        </Box>
      </ScrollArea>

      {/* Bottom links */}
      <Box px={8} pb="xs">
        <Divider mb="xs" />
        <Stack gap={2}>
          <UnstyledButton
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: '13px',
              color: 'var(--mantine-color-dimmed)',
            }}
          >
            <IconLibrary size={16} />
            Shared libraries
          </UnstyledButton>
          <UnstyledButton
            component={Link}
            href="/prototype/library"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: '13px',
              fontWeight: activeKey === 'Public library' ? 600 : 400,
              color: activeKey === 'Public library'
                ? 'var(--mantine-color-text)'
                : 'var(--mantine-color-dimmed)',
              background: activeKey === 'Public library'
                ? theme.other.hoverBg || 'var(--mantine-color-gray-light)'
                : 'transparent',
            }}
          >
            <IconWorld size={16} />
            Public library
          </UnstyledButton>
          <UnstyledButton
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 'var(--mantine-radius-sm)',
              fontSize: '13px',
              color: theme.other.accent || 'var(--mantine-color-dimmed)',
            }}
          >
            <IconSparkles size={16} />
            Learn more about Flint
          </UnstyledButton>
        </Stack>
      </Box>

      {/* User avatar */}
      <Box px={8} pb="sm" pt={4}>
        <Divider mb="xs" />
        <Group gap={8} px={4}>
          <Avatar size={28} radius="xl" color="blue" variant="light">
            KJ
          </Avatar>
          <Text size="xs" fw={500}>
            Kurt Jeske
          </Text>
        </Group>
      </Box>
    </Box>
  )
}
