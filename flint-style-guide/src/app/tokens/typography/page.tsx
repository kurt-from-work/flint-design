'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Group,
  Badge,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function TypeSpecimen({
  label,
  size,
  weight,
  family,
  sampleText,
}: {
  label: string
  size: string
  weight: string | number
  family: string
  sampleText?: string
}) {
  return (
    <Card withBorder padding="md" radius="md">
      <Group justify="space-between" mb="xs">
        <Text size="xs" fw={600} c="dimmed" tt="uppercase">
          {label}
        </Text>
        <Group gap={4}>
          <Badge size="xs" variant="light" color="gray">
            {size}
          </Badge>
          <Badge size="xs" variant="light" color="gray">
            {weight}
          </Badge>
        </Group>
      </Group>
      <Text
        style={{
          fontSize: size,
          fontWeight: weight,
          fontFamily: family,
          lineHeight: 1.3,
        }}
      >
        {sampleText || 'The quick brown fox jumps over the lazy dog'}
      </Text>
      <Text size="xs" c="dimmed" mt="xs" ff="monospace">
        font-family: {family}
      </Text>
    </Card>
  )
}

export default function TypographyPage() {
  const theme = useMantineTheme()
  const { themeLabel } = useStyleGuideTheme()

  const bodyFont = theme.fontFamily || 'system-ui'
  const headingFont = theme.headings?.fontFamily || bodyFont

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Typography</Title>
        <Text c="dimmed">
          Font families and type scale for: {themeLabel}
        </Text>
      </Box>

      {/* Font families */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Font Families
        </Text>
        <SimpleGridTwo>
          <Card withBorder padding="lg">
            <Text size="xs" c="dimmed" fw={600} mb="xs">
              BODY
            </Text>
            <Text size="xl" fw={400} style={{ fontFamily: bodyFont }}>
              Aa Bb Cc Dd 0123
            </Text>
            <Text size="xs" c="dimmed" mt="xs" ff="monospace">
              {bodyFont.split(',')[0]}
            </Text>
          </Card>
          <Card withBorder padding="lg">
            <Text size="xs" c="dimmed" fw={600} mb="xs">
              HEADINGS
            </Text>
            <Text size="xl" fw={600} style={{ fontFamily: headingFont }}>
              Aa Bb Cc Dd 0123
            </Text>
            <Text size="xs" c="dimmed" mt="xs" ff="monospace">
              {headingFont.split(',')[0]}
            </Text>
          </Card>
        </SimpleGridTwo>
      </Box>

      <Divider />

      {/* Heading Scale */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Heading Scale
        </Text>
        <Stack gap="sm">
          <TypeSpecimen
            label="H1"
            size={theme.headings?.sizes?.h1?.fontSize || '34px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Good morning, Kurt"
          />
          <TypeSpecimen
            label="H2"
            size={theme.headings?.sizes?.h2?.fontSize || '26px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Brainstorm Activities"
          />
          <TypeSpecimen
            label="H3"
            size={theme.headings?.sizes?.h3?.fontSize || '22px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Recent Activity"
          />
          <TypeSpecimen
            label="H4"
            size={theme.headings?.sizes?.h4?.fontSize || '18px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Session Details"
          />
          <TypeSpecimen
            label="H5"
            size={theme.headings?.sizes?.h5?.fontSize || '16px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Student Responses"
          />
          <TypeSpecimen
            label="H6"
            size={theme.headings?.sizes?.h6?.fontSize || '14px'}
            weight={theme.headings?.fontWeight || 700}
            family={headingFont}
            sampleText="Metadata"
          />
        </Stack>
      </Box>

      <Divider />

      {/* Body Sizes */}
      <Box>
        <Text size="sm" fw={600} c="dimmed" tt="uppercase" mb="sm">
          Body Text
        </Text>
        <Stack gap="sm">
          <TypeSpecimen
            label="Large (lg)"
            size="18px"
            weight={400}
            family={bodyFont}
          />
          <TypeSpecimen
            label="Medium (md)"
            size="16px"
            weight={400}
            family={bodyFont}
          />
          <TypeSpecimen
            label="Small (sm)"
            size="14px"
            weight={400}
            family={bodyFont}
          />
          <TypeSpecimen
            label="Extra Small (xs)"
            size="12px"
            weight={400}
            family={bodyFont}
          />
        </Stack>
      </Box>
    </Stack>
  )
}

// Simple 2-col grid helper
function SimpleGridTwo({ children }: { children: React.ReactNode }) {
  return (
    <Box
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 12,
      }}
    >
      {children}
    </Box>
  )
}
