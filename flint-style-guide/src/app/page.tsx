'use client'

import {
  Title,
  Text,
  Card,
  SimpleGrid,
  Group,
  Badge,
  Box,
  Stack,
  ThemeIcon,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import {
  IconPalette,
  IconTypography,
  IconBoxPadding,
  IconClick,
  IconArrowRight,
  IconSun,
  IconMoon,
} from '@tabler/icons-react'
import Link from 'next/link'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function StatCard({
  label,
  value,
  icon,
  color,
  href,
}: {
  label: string
  value: string
  icon: React.ReactNode
  color: string
  href: string
}) {
  return (
    <Card
      component={Link}
      href={href}
      padding="lg"
      withBorder
      style={{
        cursor: 'pointer',
        textDecoration: 'none',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <Group justify="space-between" mb="xs">
        <ThemeIcon variant="light" color={color} size="lg" radius="md">
          {icon}
        </ThemeIcon>
        <IconArrowRight size={16} color="var(--mantine-color-dimmed)" />
      </Group>
      <Text size="xl" fw={700} mt="sm">
        {value}
      </Text>
      <Text size="sm" c="dimmed">
        {label}
      </Text>
    </Card>
  )
}

export default function OverviewPage() {
  const theme = useMantineTheme()
  const { activeTheme, themeLabel } = useStyleGuideTheme()

  return (
    <Stack gap="xl">
      {/* Hero */}
      <Box>
        <Title order={1} mb="xs">
          Flint Design System
        </Title>
        <Text size="lg" c="dimmed" maw={640}>
          A living style guide mapping the current Mantine production styles
          to the new Flint design. Toggle between themes to compare tokens,
          components, and full page layouts.
        </Text>
        <Group gap="xs" mt="md">
          <Badge
            variant={activeTheme === 'current-mantine' ? 'filled' : 'light'}
            color="blue"
            leftSection={<IconPalette size={12} />}
          >
            Current Mantine
          </Badge>
          <Badge
            variant={activeTheme === 'flint-light' ? 'filled' : 'light'}
            color="orange"
            leftSection={<IconSun size={12} />}
          >
            Flint Light
          </Badge>
          <Badge
            variant={activeTheme === 'flint-dark' ? 'filled' : 'light'}
            color="orange"
            leftSection={<IconMoon size={12} />}
          >
            Flint Dark
          </Badge>
        </Group>
      </Box>

      <Divider />

      {/* Active Theme Card */}
      <Card withBorder padding="lg" radius="lg">
        <Group justify="space-between">
          <Box>
            <Text size="xs" c="dimmed" tt="uppercase" fw={600} mb={4}>
              Active Theme
            </Text>
            <Text size="lg" fw={700}>
              {themeLabel}
            </Text>
          </Box>
          <Box
            style={{
              display: 'flex',
              gap: 6,
            }}
          >
            {[
              theme.other.primary || '#228be6',
              theme.other.desk || '#f8f9fa',
              theme.other.paper || '#ffffff',
              theme.other.textPrimary || '#212529',
              theme.other.borderLight || '#dee2e6',
            ].map((color: string, i: number) => (
              <Box
                key={i}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  background: color,
                  border: '1px solid var(--mantine-color-default-border)',
                }}
              />
            ))}
          </Box>
        </Group>
      </Card>

      {/* Quick Access Grid */}
      <Box>
        <Title order={3} mb="md">
          Explore
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
          <StatCard
            label="Design Tokens"
            value="40+"
            icon={<IconPalette size={18} />}
            color="violet"
            href="/tokens/colors"
          />
          <StatCard
            label="Type Scales"
            value="6 sizes"
            icon={<IconTypography size={18} />}
            color="blue"
            href="/tokens/typography"
          />
          <StatCard
            label="Spacing Scale"
            value="5 steps"
            icon={<IconBoxPadding size={18} />}
            color="teal"
            href="/tokens/spacing"
          />
          <StatCard
            label="Components"
            value="90+"
            icon={<IconClick size={18} />}
            color="orange"
            href="/components/buttons"
          />
        </SimpleGrid>
      </Box>

      <Divider />

      {/* Key Changes Summary */}
      <Box>
        <Title order={3} mb="md">
          Key Design Changes
        </Title>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          <Card withBorder padding="md">
            <Text fw={600} mb="xs">
              🎨 Restrained Color System
            </Text>
            <Text size="sm" c="dimmed">
              Warm parchment surfaces (#FAF5F0) with a dark neutral primary for
              everyday interactions. Brand orange reserved for high-impact CTAs
              only — inspired by Airbnb&apos;s color discipline.
            </Text>
          </Card>
          <Card withBorder padding="md">
            <Text fw={600} mb="xs">
              ✏️ Custom Typography
            </Text>
            <Text size="sm" c="dimmed">
              Inter for body copy replaces the system font stack. GT Super
              Display (serif) adds warmth and personality to headings.
            </Text>
          </Card>
          <Card withBorder padding="md">
            <Text fw={600} mb="xs">
              📐 Tighter Spacing
            </Text>
            <Text size="sm" c="dimmed">
              4px base spacing replaces Mantine&apos;s 10px xs. Smaller
              increments for denser, more intentional layouts.
            </Text>
          </Card>
          <Card withBorder padding="md">
            <Text fw={600} mb="xs">
              🌙 Native Dark Mode
            </Text>
            <Text size="sm" c="dimmed">
              Purpose-built dark palette with warm browns (#382B2D) instead of
              standard dark grays. Every token has a considered dark counterpart.
            </Text>
          </Card>
        </SimpleGrid>
      </Box>
    </Stack>
  )
}
