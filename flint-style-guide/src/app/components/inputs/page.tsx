'use client'

import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  Group,
  TextInput,
  Textarea,
  PasswordInput,
  Select,
  MultiSelect,
  NumberInput,
  Switch,
  Checkbox,
  Radio,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import { IconSearch, IconMail, IconLock } from '@tabler/icons-react'
import { useStyleGuideTheme } from '@/themes/ThemeProvider'

function InputShowcase({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card withBorder padding="lg" radius="md">
      <Text size="sm" fw={600} mb="md">
        {title}
      </Text>
      <Stack gap="sm">{children}</Stack>
    </Card>
  )
}

export default function InputsPage() {
  const { themeLabel } = useStyleGuideTheme()

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Inputs</Title>
        <Text c="dimmed">
          Form input components for: {themeLabel}
        </Text>
      </Box>

      {/* Text Inputs */}
      <InputShowcase title="Text Inputs">
        <TextInput label="Activity Name" placeholder="Enter activity name..." />
        <TextInput
          label="Search"
          placeholder="Search activities..."
          leftSection={<IconSearch size={16} />}
        />
        <TextInput
          label="Email"
          placeholder="teacher@school.edu"
          leftSection={<IconMail size={16} />}
        />
        <TextInput
          label="With description"
          description="This field has a description"
          placeholder="Enter value..."
        />
        <TextInput
          label="With error"
          error="This field is required"
          placeholder="Enter value..."
        />
        <TextInput
          label="Disabled"
          disabled
          placeholder="Cannot edit"
          value="Disabled value"
        />
      </InputShowcase>

      {/* Textarea */}
      <InputShowcase title="Textarea">
        <Textarea
          label="Instructions"
          placeholder="Describe the activity instructions for students..."
          minRows={3}
        />
        <Textarea
          label="With auto-resize"
          placeholder="This textarea grows as you type..."
          autosize
          minRows={2}
          maxRows={6}
        />
      </InputShowcase>

      <Divider />

      {/* Selects */}
      <InputShowcase title="Selects">
        <Select
          label="Subject"
          placeholder="Choose a subject"
          data={[
            'Mathematics',
            'English Language Arts',
            'Social Studies',
            'Science',
            'Computer Science',
            'World Languages',
            'Arts',
            'Physical Education',
          ]}
        />
        <MultiSelect
          label="Tags"
          placeholder="Select tags"
          data={[
            'Homework',
            'Classwork',
            'Quiz',
            'Project',
            'Discussion',
            'Lab',
          ]}
        />
        <Select
          label="Grade Level"
          placeholder="Select grade"
          data={['9th Grade', '10th Grade', '11th Grade', '12th Grade']}
          searchable
        />
      </InputShowcase>

      <Divider />

      {/* Number Input */}
      <InputShowcase title="Number Input">
        <NumberInput
          label="Time Limit (minutes)"
          placeholder="Enter minutes"
          min={1}
          max={120}
        />
        <NumberInput
          label="Points"
          placeholder="Max points"
          min={0}
          step={5}
        />
      </InputShowcase>

      <Divider />

      {/* Toggle / Checkbox / Radio */}
      <InputShowcase title="Toggles & Checks">
        <Switch label="Allow late submissions" />
        <Switch label="Enable AI assistance" defaultChecked />
        <Switch label="Disabled" disabled />
      </InputShowcase>

      <InputShowcase title="Checkboxes">
        <Checkbox label="Require student name" defaultChecked />
        <Checkbox label="Allow collaboration" />
        <Checkbox label="Show timer" />
        <Checkbox label="Disabled option" disabled />
      </InputShowcase>

      <InputShowcase title="Radio Group">
        <Radio.Group
          name="visibility"
          label="Activity Visibility"
          defaultValue="draft"
        >
          <Stack gap="xs" mt="xs">
            <Radio value="draft" label="Draft — only you can see" />
            <Radio value="published" label="Published — students can access" />
            <Radio value="archived" label="Archived — hidden from students" />
          </Stack>
        </Radio.Group>
      </InputShowcase>

      {/* Password */}
      <InputShowcase title="Password">
        <PasswordInput
          label="Session Code"
          placeholder="Enter session code"
          leftSection={<IconLock size={16} />}
        />
      </InputShowcase>
    </Stack>
  )
}
