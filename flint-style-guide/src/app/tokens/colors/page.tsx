'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  SimpleGrid,
  Group,
  Card,
  CopyButton,
  ActionIcon,
  Tooltip,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import { IconCopy, IconCheck } from '@tabler/icons-react'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function ColorSwatch({
  name,
  value,
  description,
}: {
  name: string
  value: string
  description?: string
}) {
  // Guard: skip rendering if value is falsy
  if (!value) return null

  const isHex = value.startsWith('#')
  const isDark =
    isHex && parseInt(value.replace('#', '').substring(0, 2), 16) < 128

  return (
    <Card withBorder padding={0} radius="md" style={{ overflow: 'hidden' }}>
      <Box
        style={{
          height: 72,
          background: value,
          display: 'flex',
          alignItems: 'flex-end',
          padding: '8px 10px',
        }}
      >
        <Text size="xs" fw={500} c={isDark ? '#fff' : '#000'} opacity={0.7}>
          {value}
        </Text>
      </Box>
      <Box p="xs">
        <Group justify="space-between" wrap="nowrap">
          <Box>
            <Text size="sm" fw={600} lineClamp={1}>
              {name}
            </Text>
            {description && (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {description}
              </Text>
            )}
          </Box>
          <CopyButton value={value}>
            {({ copied, copy }) => (
              <Tooltip label={copied ? 'Copied' : 'Copy hex'} withArrow>
                <ActionIcon
                  variant="subtle"
                  color={copied ? 'teal' : 'gray'}
                  onClick={copy}
                  size="sm"
                >
                  {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                </ActionIcon>
              </Tooltip>
            )}
          </CopyButton>
        </Group>
      </Box>
    </Card>
  )
}

function ColorSection({
  title,
  colors,
}: {
  title: string
  colors: { name: string; value: string; description?: string }[]
}) {
  // Filter out any entries with falsy values
  const validColors = colors.filter((c) => c.value)
  if (validColors.length === 0) return null

  return (
    <Box>
      <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
        {title}
      </Text>
      <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing="sm">
        {validColors.map((c) => (
          <ColorSwatch key={c.name} {...c} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default function ColorsPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()
  const o = theme.other || {}

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Colors</Title>
        <Text c="dimmed">
          All color tokens for the active theme: {themeLabel}
        </Text>
      </Box>

      <ColorSection
        title="Core Surfaces"
        colors={[
          { name: 'Desk', value: o.desk, description: 'Page background' },
          { name: 'Light Desk', value: o.lightDesk, description: 'Secondary background' },
          { name: 'Paper', value: o.paper, description: 'Card surfaces' },
          {
            name: 'Chalkboard',
            value: o.chalkboard,
            description: 'Darkest surface',
          },
          {
            name: 'Sidebar BG',
            value: o.sidebarBg,
            description: 'Nav panel',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Text"
        colors={[
          {
            name: 'Primary',
            value: o.textPrimary,
            description: 'Body text',
          },
          {
            name: 'Secondary',
            value: o.textSecondary,
            description: 'Supporting text',
          },
          {
            name: 'Muted',
            value: o.textMuted,
            description: 'Placeholder / muted',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Primary (Interaction)"
        colors={[
          {
            name: 'Primary',
            value: o.primary,
            description: 'Buttons, links, focus rings',
          },
          {
            name: 'Primary Hover',
            value: o.primaryHover,
            description: 'Hover state',
          },
          {
            name: 'Primary Light',
            value: o.primaryLight,
            description: 'Light tint for backgrounds',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Brand Accent (CTA)"
        colors={[
          {
            name: 'Accent',
            value: o.accent,
            description: 'High-impact CTAs only',
          },
          {
            name: 'Accent Hover',
            value: o.accentHover,
            description: 'CTA hover state',
          },
          {
            name: 'Accent Light',
            value: o.accentLight,
            description: 'CTA light background',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Borders"
        colors={[
          {
            name: 'Border Light',
            value: o.borderLight,
            description: 'Default border',
          },
          {
            name: 'Border Medium',
            value: o.borderMedium,
            description: 'Emphasis border',
          },
          {
            name: 'Sidebar Border',
            value: o.sidebarBorder,
            description: 'Nav divider',
          },
          {
            name: 'Hover BG',
            value: o.hoverBg,
            description: 'Hover state overlay',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Accent Colors"
        colors={[
          { name: 'Pencil', value: o.pencil, description: 'Yellow accent' },
          { name: 'Soap', value: o.soap, description: 'Red accent' },
          {
            name: 'Fruitsnack',
            value: o.fruitsnack,
            description: 'Pink accent',
          },
        ]}
      />

      <Divider />

      <ColorSection
        title="Pale Tints"
        colors={[
          { name: 'Pale Yellow', value: o.paleYellow },
          { name: 'Pale Peach', value: o.palePeach },
          { name: 'Pale Blue', value: o.paleBlue },
          { name: 'Pale Green', value: o.paleGreen },
          { name: 'Pale Mauve', value: o.paleMauve },
          { name: 'Pale Orange', value: o.paleOrange },
        ]}
      />

      <Divider />

      <ColorSection
        title="Activity Cards"
        colors={[
          {
            name: 'Blue BG',
            value: o.activityBlue,
            description: 'Activity card',
          },
          { name: 'Blue Text', value: o.activityBlueText },
          { name: 'Green BG', value: o.activityGreen },
          { name: 'Green Text', value: o.activityGreenText },
          { name: 'Purple BG', value: o.activityPurple },
          { name: 'Purple Text', value: o.activityPurpleText },
          { name: 'Amber BG', value: o.activityAmber },
          { name: 'Amber Text', value: o.activityAmberText },
          { name: 'Pink BG', value: o.activityPink },
          { name: 'Pink Text', value: o.activityPinkText },
        ]}
      />

      <Divider />

      <ColorSection
        title="Category Colors"
        colors={[
          { name: 'Math', value: o.catMath },
          { name: 'English', value: o.catEnglish },
          { name: 'Social Studies', value: o.catSocial },
          { name: 'Science', value: o.catScience },
          { name: 'Comp Sci', value: o.catCompSci },
          { name: 'World Lang', value: o.catWorldLang },
          { name: 'Arts', value: o.catArts },
          { name: 'Phys Ed', value: o.catPhysEd },
        ]}
      />

      <Divider />

      <ColorSection
        title="Status"
        colors={[
          {
            name: 'Success',
            value: o.statusSuccess,
            description: 'Success state',
          },
          {
            name: 'Success Light',
            value: o.statusSuccessLight,
            description: 'Success tint',
          },
          { name: 'Live', value: o.statusLive, description: 'Live indicator' },
          { name: 'Live BG', value: o.statusLiveBg },
        ]}
      />

    </Stack>
  )
}
