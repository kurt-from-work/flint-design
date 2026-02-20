'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Code,
  Divider,
  List,
  Anchor,
  Badge,
  Group,
} from '@mantine/core'

export default function MigrationPage() {
  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Migration Guide</Title>
        <Text c="dimmed">
          Step-by-step guide for engineering to update from current Mantine
          styles to the new Flint design system.
        </Text>
      </Box>

      {/* Step 1 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            1
          </Badge>
          <Title order={4}>Install Custom Fonts</Title>
        </Group>
        <Text size="sm" mb="sm">
          Add GT Super Display and Inter font files to your public directory.
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Copy <Code>fonts/GT Super/</Code> to{' '}
            <Code>public/fonts/GT Super/</Code>
          </List.Item>
          <List.Item>
            Add <Code>@font-face</Code> declarations to your global CSS (see{' '}
            <Code>globals.css</Code> in this project for the exact declarations)
          </List.Item>
          <List.Item>
            Inter is available via Google Fonts or can be self-hosted
          </List.Item>
        </List>
      </Card>

      {/* Step 2 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            2
          </Badge>
          <Title order={4}>Update Mantine Theme Object</Title>
        </Group>
        <Text size="sm" mb="sm">
          Replace your <Code>createTheme()</Code> call with the Flint theme
          configuration. Key changes:
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            <Code>primaryColor</Code>: Change from{' '}
            <Code>&apos;blue&apos;</Code> (Mantine default) to{' '}
            <Code>&apos;flintNeutral&apos;</Code> (dark warm neutral).
            Register <Code>&apos;flintOrange&apos;</Code> as accent for CTAs.
          </List.Item>
          <List.Item>
            <Code>fontFamily</Code>: Set to{' '}
            <Code>&apos;Inter&apos;, system-ui, sans-serif</Code>
          </List.Item>
          <List.Item>
            <Code>headings.fontFamily</Code>: Set to{' '}
            <Code>&apos;GT Super Display&apos;, Georgia, serif</Code>
          </List.Item>
          <List.Item>
            <Code>defaultRadius</Code>: Change from{' '}
            <Code>&apos;sm&apos;</Code> to <Code>&apos;md&apos;</Code>
          </List.Item>
          <List.Item>
            <Code>spacing</Code>: Update to 4px-based scale (xs=4, sm=8,
            md=16, lg=24, xl=32)
          </List.Item>
          <List.Item>
            <Code>theme.other</Code>: Add all Flint semantic tokens (desk,
            paper, chalkboard, etc.)
          </List.Item>
        </List>
      </Card>

      {/* Step 3 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            3
          </Badge>
          <Title order={4}>Update CSS Variables</Title>
        </Group>
        <Text size="sm" mb="sm">
          Any hardcoded Mantine CSS variables need to be updated:
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            <Code>--mantine-color-body</Code>: #ffffff → #FAF5F0
          </List.Item>
          <List.Item>
            <Code>--mantine-color-text</Code>: #000000 → #201515
          </List.Item>
          <List.Item>
            <Code>--mantine-color-dimmed</Code>: #868e96 → #5A4E4E
          </List.Item>
          <List.Item>
            <Code>--mantine-color-default-border</Code>: #ced4da → #F0EBE4
          </List.Item>
        </List>
        <Text size="sm" mt="sm" c="dimmed">
          Prefer using <Code>theme.other.*</Code> tokens instead of
          hardcoded hex values for maintainability.
        </Text>
      </Card>

      {/* Step 4 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            4
          </Badge>
          <Title order={4}>Add Dark Mode Support</Title>
        </Group>
        <Text size="sm" mb="sm">
          Create a separate dark theme object and add a color scheme toggle:
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Create <Code>flint-dark.ts</Code> with dark mode token values
          </List.Item>
          <List.Item>
            Use <Code>MantineProvider</Code>&apos;s{' '}
            <Code>forceColorScheme</Code> to switch themes
          </List.Item>
          <List.Item>
            All <Code>theme.other</Code> tokens have dark counterparts — no
            need for <Code>@media (prefers-color-scheme)</Code> fallbacks
          </List.Item>
          <List.Item>
            Set <Code>data-theme</Code> attribute on{' '}
            <Code>&lt;html&gt;</Code> for any CSS variable overrides
          </List.Item>
        </List>
      </Card>

      {/* Step 5 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            5
          </Badge>
          <Title order={4}>Component-Level Updates</Title>
        </Group>
        <Text size="sm" mb="sm">
          Review components for theme-specific overrides:
        </Text>
        <List size="sm" spacing="xs">
          <List.Item>
            Buttons: Default radius → <Code>md</Code> (8px), font-weight →
            500
          </List.Item>
          <List.Item>
            Cards: Default radius → <Code>lg</Code> (12px), shadow →{' '}
            <Code>sm</Code>
          </List.Item>
          <List.Item>
            Inputs: Default radius → <Code>md</Code> (8px)
          </List.Item>
          <List.Item>
            Badges: Default radius → <Code>sm</Code> (4px)
          </List.Item>
          <List.Item>
            Modals: Default radius → <Code>lg</Code> (12px)
          </List.Item>
        </List>
      </Card>

      {/* Step 6 */}
      <Card withBorder padding="lg" radius="md">
        <Group gap="xs" mb="sm">
          <Badge circle size="lg">
            6
          </Badge>
          <Title order={4}>QA Checklist</Title>
        </Group>
        <List size="sm" spacing="xs">
          <List.Item>
            Verify GT Super Display renders for all headings
          </List.Item>
          <List.Item>
            Check warm parchment desk background (#FAF5F0) across all pages
          </List.Item>
          <List.Item>
            Test dark mode toggle — every surface should change
          </List.Item>
          <List.Item>
            Verify dark neutral primary (#201515) replaces Mantine blue for buttons/links
          </List.Item>
          <List.Item>
            Check sidebar background matches #FFF6EC (light) / #1A1614 (dark)
          </List.Item>
          <List.Item>
            Verify text contrast ratios meet WCAG AAA in both modes
          </List.Item>
          <List.Item>
            Test responsive behavior at mobile breakpoints
          </List.Item>
        </List>
      </Card>
    </Stack>
  )
}
