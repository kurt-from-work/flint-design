'use client'

import { useState } from 'react'
import {
  Title, Text, Box, Stack, Card, Group, Divider,
  Collapse, Paper, Transition, Button, Switch, Chip,
  SegmentedControl, Rating, Fieldset, TextInput, Textarea,
  NumberInput, PinInput, useMantineTheme,
} from '@mantine/core'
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

export default function MiscPage() {
  const { themeLabel } = useStyleGuideTheme()
  const [collapseOpen, setCollapseOpen] = useState(false)
  const [transitionMounted, setTransitionMounted] = useState(false)
  const [segValue, setSegValue] = useState('all')
  const [ratingValue, setRatingValue] = useState(3)

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Miscellaneous</Title>
        <Text c="dimmed">Utility and specialized components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Chip" description="Toggleable tag-style selectors">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Single select</Text>
          <Chip.Group>
            <Group>
              <Chip value="brainstorm">Brainstorm</Chip>
              <Chip value="assessment">Assessment</Chip>
              <Chip value="discussion">Discussion</Chip>
              <Chip value="project">Project</Chip>
            </Group>
          </Chip.Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Multi select</Text>
          <Chip.Group multiple>
            <Group>
              <Chip value="math">Mathematics</Chip>
              <Chip value="science">Science</Chip>
              <Chip value="english">English</Chip>
              <Chip value="history">History</Chip>
            </Group>
          </Chip.Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Sizes</Text>
          <Group>
            <Chip size="xs" defaultChecked>XS</Chip>
            <Chip size="sm" defaultChecked>SM</Chip>
            <Chip size="md" defaultChecked>MD</Chip>
            <Chip size="lg" defaultChecked>LG</Chip>
            <Chip size="xl" defaultChecked>XL</Chip>
          </Group>
        </Stack>
      </Showcase>

      <Showcase title="SegmentedControl" description="Exclusive toggle group">
        <Stack gap="md">
          <SegmentedControl
            value={segValue}
            onChange={setSegValue}
            data={[
              { label: 'All', value: 'all' },
              { label: 'Active', value: 'active' },
              { label: 'Draft', value: 'draft' },
              { label: 'Archived', value: 'archived' },
            ]}
          />
          <SegmentedControl
            size="xs"
            data={['Day', 'Week', 'Month', 'Year']}
          />
          <SegmentedControl
            orientation="vertical"
            data={['Overview', 'Responses', 'Analytics']}
            style={{ maxWidth: 200 }}
          />
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Rating" description="Star rating input">
        <Stack gap="md">
          <Rating value={ratingValue} onChange={setRatingValue} />
          <Rating value={ratingValue} onChange={setRatingValue} size="lg" />
          <Rating value={ratingValue} onChange={setRatingValue} count={10} size="sm" />
          <Rating value={4} readOnly />
          <Text size="xs" c="dimmed">Read-only: 4/5 stars</Text>
        </Stack>
      </Showcase>

      <Showcase title="PinInput" description="Code/PIN entry">
        <Stack gap="md">
          <PinInput length={4} />
          <PinInput length={6} size="lg" />
          <PinInput length={4} mask />
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Fieldset" description="Group related form fields">
        <Fieldset legend="Activity Settings">
          <Stack gap="sm">
            <TextInput label="Activity Name" placeholder="Enter name" />
            <Textarea label="Description" placeholder="Describe the activity" />
            <NumberInput label="Time Limit (minutes)" placeholder="30" min={1} max={120} />
          </Stack>
        </Fieldset>
      </Showcase>

      <Divider />

      <Showcase title="Collapse" description="Animated show/hide">
        <Stack gap="sm">
          <Button variant="default" onClick={() => setCollapseOpen((o) => !o)}>
            {collapseOpen ? 'Hide' : 'Show'} advanced settings
          </Button>
          <Collapse in={collapseOpen}>
            <Paper withBorder p="md" radius="md">
              <Text size="sm" c="dimmed">
                Advanced settings content — randomize order, allow retakes, enable AI assistance, set grading rubric.
              </Text>
            </Paper>
          </Collapse>
        </Stack>
      </Showcase>

      <Showcase title="Transition" description="Animated mount/unmount">
        <Stack gap="sm">
          <Button variant="default" onClick={() => setTransitionMounted((m) => !m)}>
            Toggle transition
          </Button>
          <Transition mounted={transitionMounted} transition="slide-up" duration={200} timingFunction="ease">
            {(styles) => (
              <Paper style={styles} withBorder p="md" radius="md">
                <Text size="sm" c="dimmed">This content slides up on mount.</Text>
              </Paper>
            )}
          </Transition>
        </Stack>
      </Showcase>

      <Showcase title="Divider" description="Section separators">
        <Stack gap="md">
          <Divider />
          <Divider label="Or" labelPosition="center" />
          <Divider label="Section" labelPosition="left" />
          <Divider variant="dashed" />
          <Divider variant="dotted" />
          <Group>
            <Text size="sm">Left</Text>
            <Divider orientation="vertical" />
            <Text size="sm">Middle</Text>
            <Divider orientation="vertical" />
            <Text size="sm">Right</Text>
          </Group>
        </Stack>
      </Showcase>
    </Stack>
  )
}
