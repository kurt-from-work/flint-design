'use client'

import {
  Box,
  Text,
  Title,
  Card,
  Group,
  Stack,
  Tabs,
  TextInput,
  Table,
  Badge,
  Avatar,
  Switch,
  Select,
  Divider,
  Button,
  useMantineTheme,
} from '@mantine/core'
import {
  IconSettings,
  IconUsers,
  IconPencil,
  IconEye,
  IconTransfer,
  IconCalendar,
  IconSearch,
  IconPlus,
  IconWorld,
} from '@tabler/icons-react'
import { PrototypeShell } from '@/components/prototype/PrototypeShell'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

const sampleMembers = [
  { name: 'Sohan Choudhury', email: 'sohan@flintk12.com', role: 'Admin' },
  { name: 'Nemanja Stojanovic', email: 'nemanja@flintk12.com', role: 'Admin' },
  { name: 'Jacob Edington', email: 'jacob@flintk12.com', role: 'Admin' },
  { name: 'Sun Paik', email: 'sun@flintk12.com', role: 'Admin' },
  { name: 'Kurt Jeske', email: 'kurt@flintk12.com', role: 'Admin' },
  { name: 'Sarah Chen', email: 'sarah@orchardacademy.edu', role: 'Teacher' },
  { name: 'Mike Johnson', email: 'mike@orchardacademy.edu', role: 'Teacher' },
  { name: 'Lisa Park', email: 'lisa@orchardacademy.edu', role: 'Teacher' },
  { name: 'James Wilson', email: 'james@orchardacademy.edu', role: 'Teacher' },
  { name: 'Emily Davis', email: 'emily@orchardacademy.edu', role: 'Student' },
]

export default function PrototypeSettingsPage() {
  const { activeTheme, setActiveTheme } = useStyleGuideTheme()
  const theme = useMantineTheme()
  const isDark = activeTheme === 'flint-dark'

  const admins = sampleMembers.filter((m) => m.role === 'Admin')
  const teachers = sampleMembers.filter((m) => m.role === 'Teacher')
  const students = sampleMembers.filter((m) => m.role === 'Student')

  return (
    <PrototypeShell
      breadcrumbs={[
        { label: 'Home', href: '/prototype/home' },
        { label: 'Settings & members' },
        { label: 'General' },
      ]}
      headerActions={
        <Button variant="subtle" size="xs" disabled>
          Save
        </Button>
      }
    >
      <Tabs defaultValue="general" variant="default">
        <Tabs.List mb="xl">
          <Tabs.Tab
            value="general"
            leftSection={<IconSettings size={14} />}
          >
            General
          </Tabs.Tab>
          <Tabs.Tab value="members" leftSection={<IconUsers size={14} />}>
            Members
          </Tabs.Tab>
          <Tabs.Tab value="sparky" leftSection={<IconPencil size={14} />}>
            Sparky customizations
          </Tabs.Tab>
          <Tabs.Tab
            value="moderation"
            leftSection={<IconEye size={14} />}
          >
            Moderation and access
          </Tabs.Tab>
          <Tabs.Tab value="sis" leftSection={<IconTransfer size={14} />}>
            SIS and LMS
          </Tabs.Tab>
          <Tabs.Tab value="terms" leftSection={<IconCalendar size={14} />}>
            Terms
          </Tabs.Tab>
        </Tabs.List>

        {/* General Tab */}
        <Tabs.Panel value="general">
          <Stack gap="lg" maw={600}>
            <Box>
              <Text size="sm" fw={600} mb="xs">
                Name *
              </Text>
              <TextInput defaultValue="Orchard Academy" radius="md" />
            </Box>

            <Box>
              <Text size="sm" fw={600} mb="xs">
                URL
              </Text>
              <TextInput
                defaultValue="https://app.flintk12.com/workspaces/orchard"
                radius="md"
                disabled
              />
            </Box>

            <Group grow>
              <Box>
                <Text size="sm" fw={600} mb="xs">
                  Logo
                </Text>
                <Card
                  withBorder
                  padding="lg"
                  radius="md"
                  style={{ textAlign: 'center' }}
                >
                  <Avatar
                    size={48}
                    radius="md"
                    color="red"
                    variant="filled"
                    mx="auto"
                  >
                    OA
                  </Avatar>
                </Card>
              </Box>
              <Box>
                <Text size="sm" fw={600} mb="xs">
                  Color
                </Text>
                <Card
                  withBorder
                  padding="lg"
                  radius="md"
                  style={{
                    textAlign: 'center',
                    background: '#c80420',
                  }}
                >
                  <Text size="sm" c="#fff" fw={500}>
                    #c80420
                  </Text>
                </Card>
              </Box>
            </Group>

            <Box>
              <Text size="sm" fw={600} mb="xs">
                Visibility *
              </Text>
              <Select
                data={['Private', 'Public']}
                defaultValue="Private"
                radius="md"
                description="Only members can access this workspace."
              />
            </Box>

            <Box>
              <Text size="sm" fw={600} mb="xs">
                Plan *
              </Text>
              <Select
                data={['Paid', 'Free', 'Trial']}
                defaultValue="Paid"
                radius="md"
                description="No trial banner shown."
              />
            </Box>

            <Divider my="sm" />

            {/* DARK MODE TOGGLE */}
            <Box>
              <Text size="sm" fw={600} mb="sm">
                Appearance
              </Text>
              <Card withBorder padding="md" radius="md">
                <Group justify="space-between">
                  <Box>
                    <Text size="sm" fw={500}>
                      Dark mode
                    </Text>
                    <Text size="xs" c="dimmed">
                      Use the dark Flint theme for this workspace
                    </Text>
                  </Box>
                  <Switch
                    checked={isDark}
                    onChange={(event) => {
                      setActiveTheme(
                        event.currentTarget.checked
                          ? 'flint-dark'
                          : 'flint-light'
                      )
                    }}
                    size="md"
                  />
                </Group>
              </Card>
            </Box>
          </Stack>
        </Tabs.Panel>

        {/* Members Tab */}
        <Tabs.Panel value="members">
          <Stack gap="md">
            <Box>
              <Title order={4} mb={4}>
                Members
              </Title>
              <Text size="sm" c="dimmed">
                Manage the {sampleMembers.length} members in this term.
              </Text>
            </Box>

            {/* Role filter tabs */}
            <Tabs defaultValue="all" variant="pills">
              <Tabs.List>
                <Tabs.Tab value="all">All ({sampleMembers.length})</Tabs.Tab>
                <Tabs.Tab value="admins">Admins ({admins.length})</Tabs.Tab>
                <Tabs.Tab value="teachers">
                  Teachers ({teachers.length})
                </Tabs.Tab>
                <Tabs.Tab value="students">
                  Students ({students.length})
                </Tabs.Tab>
                <Tabs.Tab value="unassigned">Unassigned (0)</Tabs.Tab>
              </Tabs.List>
            </Tabs>

            <Group justify="space-between">
              <TextInput
                placeholder="Search by name or email..."
                leftSection={<IconSearch size={16} />}
                radius="md"
                w={300}
              />
              <Group gap="xs">
                <Button
                  variant="outline"
                  size="sm"
                  leftSection={<IconPlus size={14} />}
                >
                  Add members
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  leftSection={<IconWorld size={14} />}
                >
                  Add domain
                </Button>
              </Group>
            </Group>

            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Role</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {sampleMembers.map((member) => (
                  <Table.Tr key={member.email}>
                    <Table.Td>
                      <Group gap="sm">
                        <Avatar size="sm" radius="xl" color="blue">
                          {member.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </Avatar>
                        <Text size="sm">{member.name}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {member.email}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Select
                        data={['Admin', 'Teacher', 'Student']}
                        defaultValue={member.role}
                        size="xs"
                        w={100}
                        variant="unstyled"
                      />
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Stack>
        </Tabs.Panel>

        {/* Placeholder panels */}
        <Tabs.Panel value="sparky">
          <Card withBorder padding="xl" radius="md">
            <Stack align="center" gap="sm">
              <IconPencil size={40} color="var(--mantine-color-dimmed)" />
              <Text fw={600}>Sparky Customizations</Text>
              <Text size="sm" c="dimmed" ta="center" maw={400}>
                Configure Sparky&apos;s behavior, personality, and AI settings
                for your workspace.
              </Text>
            </Stack>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="moderation">
          <Card withBorder padding="xl" radius="md">
            <Stack align="center" gap="sm">
              <IconEye size={40} color="var(--mantine-color-dimmed)" />
              <Text fw={600}>Moderation and Access</Text>
              <Text size="sm" c="dimmed" ta="center" maw={400}>
                Set content moderation rules and access controls for your
                workspace.
              </Text>
            </Stack>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="sis">
          <Card withBorder padding="xl" radius="md">
            <Stack align="center" gap="sm">
              <IconTransfer size={40} color="var(--mantine-color-dimmed)" />
              <Text fw={600}>SIS and LMS</Text>
              <Text size="sm" c="dimmed" ta="center" maw={400}>
                Connect your Student Information System and Learning Management
                System integrations.
              </Text>
            </Stack>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="terms">
          <Card withBorder padding="xl" radius="md">
            <Stack align="center" gap="sm">
              <IconCalendar size={40} color="var(--mantine-color-dimmed)" />
              <Text fw={600}>Terms</Text>
              <Text size="sm" c="dimmed" ta="center" maw={400}>
                Manage terms and academic periods for your workspace.
              </Text>
            </Stack>
          </Card>
        </Tabs.Panel>
      </Tabs>
    </PrototypeShell>
  )
}
