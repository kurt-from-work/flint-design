'use client'

import {
  Title, Text, Box, Stack, Card, Group, Divider, SimpleGrid,
  Blockquote, Code, Highlight, List, Mark, Table,
  useMantineTheme,
} from '@mantine/core'
import { IconQuote, IconInfoCircle } from '@tabler/icons-react'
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

export default function TypographyComponentsPage() {
  const { themeLabel } = useStyleGuideTheme()

  const tableData = [
    { student: 'Alice Johnson', score: 92, status: 'Submitted' },
    { student: 'Bob Smith', score: 85, status: 'Submitted' },
    { student: 'Carol Davis', score: 78, status: 'Late' },
    { student: 'David Wilson', score: 0, status: 'Missing' },
    { student: 'Eve Martinez', score: 95, status: 'Submitted' },
  ]

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Typography Components</Title>
        <Text c="dimmed">Text, code, tables, and rich text components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Title" description="Heading levels H1–H6">
        <Stack gap="xs">
          <Title order={1}>Heading 1 — Good morning, Kurt</Title>
          <Title order={2}>Heading 2 — Brainstorm Activities</Title>
          <Title order={3}>Heading 3 — Recent Activity</Title>
          <Title order={4}>Heading 4 — Session Details</Title>
          <Title order={5}>Heading 5 — Student Responses</Title>
          <Title order={6}>Heading 6 — Metadata</Title>
        </Stack>
      </Showcase>

      <Showcase title="Text" description="Body text variants">
        <Stack gap="xs">
          <Text size="xl">Extra Large text — 20px</Text>
          <Text size="lg">Large text — 18px</Text>
          <Text size="md">Medium text — 16px (default)</Text>
          <Text size="sm">Small text — 14px</Text>
          <Text size="xs">Extra Small text — 12px</Text>
          <Divider my="xs" />
          <Text fw={700}>Bold text</Text>
          <Text fs="italic">Italic text</Text>
          <Text td="underline">Underlined text</Text>
          <Text td="line-through">Strikethrough text</Text>
          <Text c="dimmed">Dimmed text</Text>
          <Text tt="uppercase" size="xs" fw={600}>Uppercase label</Text>
          <Text lineClamp={2}>This is a long paragraph that will be clamped to two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</Text>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Blockquote">
        <Stack gap="md">
          <Blockquote color="blue" cite="— Socrates" icon={<IconQuote size={20} />}>
            The only true wisdom is in knowing you know nothing.
          </Blockquote>
          <Blockquote color="orange" icon={<IconInfoCircle size={20} />}>
            Students should consider multiple perspectives when analyzing historical events.
          </Blockquote>
        </Stack>
      </Showcase>

      <Showcase title="Code" description="Inline and block code">
        <Stack gap="md">
          <Text size="sm">
            Use the <Code>createActivity()</Code> function to start a new session.
            Pass in the <Code>activityId</Code> and <Code>studentList</Code> parameters.
          </Text>
          <Code block>
{`// Example: Creating an activity via API
const activity = await flint.createActivity({
  name: 'Civil War Causes & Effects',
  type: 'brainstorm',
  subject: 'Social Studies',
  grade: 11,
  timeLimit: 30, // minutes
});

await activity.startSession({
  classId: 'period-3'
});`}
          </Code>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Highlight" description="Text highlighting">
        <Stack gap="sm">
          <Highlight highlight="brainstorm">
            Create a new brainstorm activity for your students.
          </Highlight>
          <Highlight highlight={['AI', 'Sparky']} highlightStyles={{ background: 'var(--mantine-primary-color-light)' }}>
            Use AI-powered Sparky to generate discussion prompts automatically.
          </Highlight>
          <Highlight highlight="Civil War" color="yellow">
            The Civil War Causes and Effects brainstorm received 24 responses.
          </Highlight>
        </Stack>
      </Showcase>

      <Showcase title="List" description="Ordered and unordered lists">
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <Box>
            <Text size="xs" fw={600} c="dimmed" tt="uppercase" mb="xs">Unordered</Text>
            <List spacing="xs" size="sm">
              <List.Item>Create brainstorm activity</List.Item>
              <List.Item>Add discussion prompts</List.Item>
              <List.Item>Set time limit and rubric</List.Item>
              <List.Item>Invite students to session</List.Item>
              <List.Item>Review and grade responses</List.Item>
            </List>
          </Box>
          <Box>
            <Text size="xs" fw={600} c="dimmed" tt="uppercase" mb="xs">Ordered</Text>
            <List type="ordered" spacing="xs" size="sm">
              <List.Item>Open the activity builder</List.Item>
              <List.Item>Choose activity type</List.Item>
              <List.Item>Configure settings</List.Item>
              <List.Item>Add content and questions</List.Item>
              <List.Item>Publish to students</List.Item>
            </List>
          </Box>
        </SimpleGrid>
      </Showcase>

      <Showcase title="Mark" description="Highlighted text spans">
        <Text size="sm">
          The student scored <Mark>92 out of 100</Mark> on the assessment.
          They showed <Mark color="green">excellent critical thinking</Mark> and
          <Mark color="yellow"> strong use of primary sources</Mark> in their analysis.
        </Text>
      </Showcase>

      <Divider />

      <Showcase title="Table" description="Data tables">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Default</Text>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Student</Table.Th>
                <Table.Th>Score</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {tableData.map((row) => (
                <Table.Tr key={row.student}>
                  <Table.Td>{row.student}</Table.Td>
                  <Table.Td>{row.score || '—'}</Table.Td>
                  <Table.Td>{row.status}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          <Text size="xs" fw={600} c="dimmed" tt="uppercase" mt="md">Striped & Highlighted</Text>
          <Table striped highlightOnHover withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Student</Table.Th>
                <Table.Th>Score</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {tableData.map((row) => (
                <Table.Tr key={row.student}>
                  <Table.Td>{row.student}</Table.Td>
                  <Table.Td>{row.score || '—'}</Table.Td>
                  <Table.Td>{row.status}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Stack>
      </Showcase>
    </Stack>
  )
}
