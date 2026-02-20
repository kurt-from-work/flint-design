'use client'

import {
  Title, Text, Box, Stack, Card, Group, Divider,
  Alert, Loader, Notification, Progress, RingProgress,
  Skeleton, Badge, useMantineTheme,
} from '@mantine/core'
import {
  IconInfoCircle, IconAlertTriangle, IconCircleCheck,
  IconX, IconFlame, IconBrain,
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

export default function FeedbackPage() {
  const { themeLabel } = useStyleGuideTheme()

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Feedback</Title>
        <Text c="dimmed">Feedback & status components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Alert" description="Contextual feedback messages">
        <Stack gap="sm">
          <Alert variant="light" color="blue" title="Information" icon={<IconInfoCircle />}>
            Your activity has been saved as a draft. Students cannot see it yet.
          </Alert>
          <Alert variant="light" color="green" title="Success" icon={<IconCircleCheck />}>
            Session started! 24 students are now connected.
          </Alert>
          <Alert variant="light" color="yellow" title="Warning" icon={<IconAlertTriangle />}>
            This activity will expire in 2 days. Consider publishing or archiving.
          </Alert>
          <Alert variant="light" color="red" title="Error" icon={<IconX />}>
            Failed to save changes. Please check your connection and try again.
          </Alert>
          <Alert variant="filled" color="blue" title="Filled variant" icon={<IconInfoCircle />}>
            Filled alert style for high-priority messages.
          </Alert>
          <Alert variant="outline" color="orange" title="Outline variant" icon={<IconFlame />}>
            Outline alert for contextual notices.
          </Alert>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Loader" description="Loading indicators">
        <Group gap="xl">
          <Stack align="center" gap="xs">
            <Loader size="xs" />
            <Text size="xs" c="dimmed">XS</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader size="sm" />
            <Text size="xs" c="dimmed">SM</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader size="md" />
            <Text size="xs" c="dimmed">MD</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader size="lg" />
            <Text size="xs" c="dimmed">LG</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader size="xl" />
            <Text size="xs" c="dimmed">XL</Text>
          </Stack>
        </Group>
        <Group gap="xl" mt="md">
          <Stack align="center" gap="xs">
            <Loader type="oval" />
            <Text size="xs" c="dimmed">Oval</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader type="bars" />
            <Text size="xs" c="dimmed">Bars</Text>
          </Stack>
          <Stack align="center" gap="xs">
            <Loader type="dots" />
            <Text size="xs" c="dimmed">Dots</Text>
          </Stack>
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="Notification" description="Toast-style notifications">
        <Stack gap="sm">
          <Notification title="Activity Published" withCloseButton={false}>
            Your brainstorm is now live for students.
          </Notification>
          <Notification title="Session Ended" color="blue" withCloseButton={false} icon={<IconInfoCircle size={18} />}>
            The session has ended. 18 of 24 students participated.
          </Notification>
          <Notification title="Error" color="red" withCloseButton={false} icon={<IconX size={18} />}>
            Could not connect to the server. Retrying...
          </Notification>
          <Notification title="AI Generation Complete" color="violet" withCloseButton={false} icon={<IconBrain size={18} />}>
            Sparky has generated 5 discussion prompts for your activity.
          </Notification>
          <Notification loading title="Saving changes" withCloseButton={false}>
            Please wait while your activity is being saved...
          </Notification>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Progress" description="Linear progress bars">
        <Stack gap="md">
          <Box>
            <Text size="xs" c="dimmed" mb={4}>Student completion (75%)</Text>
            <Progress value={75} size="md" />
          </Box>
          <Box>
            <Text size="xs" c="dimmed" mb={4}>Grading progress (40%)</Text>
            <Progress value={40} color="green" size="md" />
          </Box>
          <Box>
            <Text size="xs" c="dimmed" mb={4}>Sizes</Text>
            <Stack gap="xs">
              <Progress value={60} size="xs" />
              <Progress value={60} size="sm" />
              <Progress value={60} size="md" />
              <Progress value={60} size="lg" />
              <Progress value={60} size="xl" />
            </Stack>
          </Box>
          <Box>
            <Text size="xs" c="dimmed" mb={4}>Striped & animated</Text>
            <Progress value={65} striped animated size="lg" />
          </Box>
          <Box>
            <Text size="xs" c="dimmed" mb={4}>Multi-section</Text>
            <Progress.Root size="xl">
              <Progress.Section value={35} color="green"><Progress.Label>Completed</Progress.Label></Progress.Section>
              <Progress.Section value={25} color="yellow"><Progress.Label>In Progress</Progress.Label></Progress.Section>
              <Progress.Section value={15} color="red"><Progress.Label>Not Started</Progress.Label></Progress.Section>
            </Progress.Root>
          </Box>
        </Stack>
      </Showcase>

      <Showcase title="RingProgress" description="Circular progress indicators">
        <Group gap="xl">
          <RingProgress
            sections={[{ value: 75, color: 'blue' }]}
            label={<Text ta="center" size="xs" fw={700}>75%</Text>}
          />
          <RingProgress
            sections={[
              { value: 40, color: 'green' },
              { value: 25, color: 'yellow' },
              { value: 15, color: 'red' },
            ]}
            label={<Text ta="center" size="xs" fw={700}>80%</Text>}
          />
          <RingProgress
            size={80}
            thickness={6}
            sections={[{ value: 100, color: 'green' }]}
            label={<IconCircleCheck size={22} style={{ margin: 'auto', display: 'block' }} />}
          />
        </Group>
      </Showcase>

      <Divider />

      <Showcase title="Skeleton" description="Loading placeholder shapes">
        <Stack gap="sm">
          <Skeleton height={8} radius="xl" />
          <Skeleton height={8} radius="xl" width="70%" />
          <Skeleton height={8} radius="xl" width="40%" />
          <Group gap="sm" mt="md">
            <Skeleton height={40} circle />
            <Box style={{ flex: 1 }}>
              <Skeleton height={8} radius="xl" mb={6} />
              <Skeleton height={8} radius="xl" width="60%" />
            </Box>
          </Group>
          <Skeleton height={120} radius="md" mt="sm" />
        </Stack>
      </Showcase>
    </Stack>
  )
}
