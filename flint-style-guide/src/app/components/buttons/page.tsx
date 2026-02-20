'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Group,
  Button,
  ActionIcon,
  Divider,
  Badge,
  useMantineTheme,
} from '@mantine/core'
import {
  IconPlus,
  IconTrash,
  IconEdit,
  IconDownload,
  IconShare,
  IconPlayerPlay,
  IconArrowRight,
  IconSparkles,
} from '@tabler/icons-react'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function ButtonShowcase({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Card withBorder padding="lg" radius="md">
      <Text size="sm" fw={600} mb={2}>
        {title}
      </Text>
      {description && (
        <Text size="xs" c="dimmed" mb="md">
          {description}
        </Text>
      )}
      <Group gap="sm" wrap="wrap">
        {children}
      </Group>
    </Card>
  )
}

export default function ButtonsPage() {
  const theme = useMantineTheme()
  const { themeLabel, activeTheme } = useStyleGuideTheme()
  const isFlint = activeTheme !== 'current-mantine'

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Buttons</Title>
        <Text c="dimmed">
          Button variants and states for: {themeLabel}
        </Text>
      </Box>

      {/* Primary Variants — uses dark neutral primary */}
      <ButtonShowcase
        title="Variants"
        description="All Mantine button variants with the active theme's primary color"
      >
        <Button variant="filled">Filled</Button>
        <Button variant="light">Light</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="subtle">Subtle</Button>
        <Button variant="default">Default</Button>
        <Button variant="transparent">Transparent</Button>
      </ButtonShowcase>

      {/* Sizes */}
      <ButtonShowcase title="Sizes">
        <Button size="xs">Extra Small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">Extra Large</Button>
      </ButtonShowcase>

      {/* With Icons — standard actions use primary (dark neutral) */}
      <ButtonShowcase
        title="Standard Actions"
        description="Everyday actions use the neutral primary — calm and professional"
      >
        <Button
          variant="default"
          leftSection={<IconDownload size={16} />}
        >
          Export
        </Button>
        <Button
          variant="default"
          leftSection={<IconShare size={16} />}
        >
          Share
        </Button>
        <Button
          variant="default"
          leftSection={<IconEdit size={16} />}
        >
          Edit
        </Button>
        <Button
          variant="subtle"
          rightSection={<IconArrowRight size={16} />}
        >
          View All
        </Button>
      </ButtonShowcase>

      <Divider />

      {/* Brand CTA — uses flintOrange accent */}
      <ButtonShowcase
        title={isFlint ? 'Brand CTAs (Accent Orange)' : 'Action Buttons (Contextual)'}
        description={
          isFlint
            ? 'High-impact actions use the brand orange — used sparingly for maximum impact'
            : 'Common action patterns in the Flint UI'
        }
      >
        <Button
          color={isFlint ? 'flintOrange' : 'green'}
          leftSection={<IconPlayerPlay size={16} />}
        >
          Start Session
        </Button>
        <Button
          color={isFlint ? 'flintOrange' : undefined}
          leftSection={<IconPlus size={16} />}
        >
          Create Activity
        </Button>
        <Button
          variant="light"
          color={isFlint ? 'flintOrange' : undefined}
          leftSection={<IconSparkles size={16} />}
        >
          Brainstorm
        </Button>
      </ButtonShowcase>

      {/* Destructive */}
      <ButtonShowcase
        title="Destructive"
        description="Danger actions use red regardless of theme"
      >
        <Button variant="subtle" color="red" leftSection={<IconTrash size={16} />}>
          Delete
        </Button>
        <Button variant="light" color="red" leftSection={<IconTrash size={16} />}>
          Remove
        </Button>
        <Button variant="filled" color="red" leftSection={<IconTrash size={16} />}>
          Delete Forever
        </Button>
      </ButtonShowcase>

      {/* Icon Buttons */}
      <ButtonShowcase title="Icon-Only (ActionIcon)">
        <ActionIcon variant="filled" size="lg">
          <IconPlus size={18} />
        </ActionIcon>
        <ActionIcon variant="light" size="lg">
          <IconEdit size={18} />
        </ActionIcon>
        <ActionIcon variant="outline" size="lg">
          <IconShare size={18} />
        </ActionIcon>
        <ActionIcon variant="subtle" size="lg">
          <IconTrash size={18} />
        </ActionIcon>
        <ActionIcon variant="default" size="lg">
          <IconDownload size={18} />
        </ActionIcon>
      </ButtonShowcase>

      {/* States */}
      <ButtonShowcase title="States">
        <Button>Default</Button>
        <Button data-disabled onClick={(e: React.MouseEvent) => e.preventDefault()}>
          Disabled
        </Button>
        <Button loading>Loading</Button>
      </ButtonShowcase>

      {/* Full Width — showing the CTA pattern */}
      <Card withBorder padding="lg" radius="md">
        <Text size="sm" fw={600} mb="md">
          Full Width — CTA Hierarchy
        </Text>
        <Text size="xs" c="dimmed" mb="md">
          {isFlint
            ? 'Primary CTA uses accent orange. Secondary actions use neutral. Cancel uses default.'
            : 'Button hierarchy using the active theme.'}
        </Text>
        <Stack gap="xs">
          <Button
            fullWidth
            color={isFlint ? 'flintOrange' : undefined}
          >
            Create New Activity
          </Button>
          <Button fullWidth variant="light">
            Continue Brainstorm
          </Button>
          <Button fullWidth variant="default">
            Cancel
          </Button>
        </Stack>
      </Card>
    </Stack>
  )
}
