'use client'

import {
  Title, Text, Box, Stack, Card, Group, Divider, SimpleGrid,
  Center, Container, Flex, Grid, Space, AspectRatio,
  Paper, ScrollArea, useMantineTheme,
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

function DemoBox({ children, h, w, bg }: { children?: React.ReactNode; h?: number | string; w?: number | string; bg?: string }) {
  return (
    <Box style={{
      background: bg || 'var(--mantine-primary-color-light)',
      border: '1px solid var(--mantine-primary-color-filled)',
      borderRadius: 'var(--mantine-radius-sm)',
      padding: '8px 12px',
      height: h,
      width: w,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text size="xs" fw={500}>{children}</Text>
    </Box>
  )
}

export default function LayoutPage() {
  const { themeLabel } = useStyleGuideTheme()

  return (
    <Stack gap="xl">
      <Box>
        <Title order={2}>Layout</Title>
        <Text c="dimmed">Layout and positioning components for: {themeLabel}</Text>
      </Box>

      <Showcase title="Stack" description="Vertical flex layout with consistent gap">
        <Stack gap="sm">
          <DemoBox>Item 1</DemoBox>
          <DemoBox>Item 2</DemoBox>
          <DemoBox>Item 3</DemoBox>
        </Stack>
      </Showcase>

      <Showcase title="Group" description="Horizontal flex layout">
        <Stack gap="md">
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Default (left)</Text>
          <Group>
            <DemoBox>A</DemoBox>
            <DemoBox>B</DemoBox>
            <DemoBox>C</DemoBox>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Space between</Text>
          <Group justify="space-between">
            <DemoBox>Left</DemoBox>
            <DemoBox>Right</DemoBox>
          </Group>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase">Center</Text>
          <Group justify="center">
            <DemoBox>Centered A</DemoBox>
            <DemoBox>Centered B</DemoBox>
          </Group>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="SimpleGrid" description="Responsive equal-width columns">
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="sm">
          <DemoBox>1</DemoBox>
          <DemoBox>2</DemoBox>
          <DemoBox>3</DemoBox>
          <DemoBox>4</DemoBox>
          <DemoBox>5</DemoBox>
          <DemoBox>6</DemoBox>
          <DemoBox>7</DemoBox>
          <DemoBox>8</DemoBox>
        </SimpleGrid>
      </Showcase>

      <Showcase title="Grid" description="12-column responsive grid">
        <Grid>
          <Grid.Col span={12}><DemoBox>span=12</DemoBox></Grid.Col>
          <Grid.Col span={6}><DemoBox>span=6</DemoBox></Grid.Col>
          <Grid.Col span={6}><DemoBox>span=6</DemoBox></Grid.Col>
          <Grid.Col span={4}><DemoBox>span=4</DemoBox></Grid.Col>
          <Grid.Col span={4}><DemoBox>span=4</DemoBox></Grid.Col>
          <Grid.Col span={4}><DemoBox>span=4</DemoBox></Grid.Col>
          <Grid.Col span={3}><DemoBox>3</DemoBox></Grid.Col>
          <Grid.Col span={3}><DemoBox>3</DemoBox></Grid.Col>
          <Grid.Col span={3}><DemoBox>3</DemoBox></Grid.Col>
          <Grid.Col span={3}><DemoBox>3</DemoBox></Grid.Col>
        </Grid>
      </Showcase>

      <Divider />

      <Showcase title="Flex" description="Flexbox layout with responsive props">
        <Flex gap="sm" wrap="wrap" justify="center" align="center">
          <DemoBox h={60}>Flex 1</DemoBox>
          <DemoBox h={80}>Flex 2</DemoBox>
          <DemoBox h={40}>Flex 3</DemoBox>
          <DemoBox h={70}>Flex 4</DemoBox>
        </Flex>
      </Showcase>

      <Showcase title="Center" description="Center content horizontally and vertically">
        <Center style={{ height: 100, border: '1px dashed var(--mantine-color-default-border)', borderRadius: 'var(--mantine-radius-md)' }}>
          <Text size="sm" c="dimmed">Centered content</Text>
        </Center>
      </Showcase>

      <Showcase title="Container" description="Max-width content wrapper">
        <Stack gap="xs">
          <Container size="xs" style={{ border: '1px dashed var(--mantine-color-default-border)', borderRadius: 'var(--mantine-radius-sm)' }} p="xs">
            <Text size="xs" c="dimmed" ta="center">Container xs (36em)</Text>
          </Container>
          <Container size="sm" style={{ border: '1px dashed var(--mantine-color-default-border)', borderRadius: 'var(--mantine-radius-sm)' }} p="xs">
            <Text size="xs" c="dimmed" ta="center">Container sm (48em)</Text>
          </Container>
          <Container size="md" style={{ border: '1px dashed var(--mantine-color-default-border)', borderRadius: 'var(--mantine-radius-sm)' }} p="xs">
            <Text size="xs" c="dimmed" ta="center">Container md (62em)</Text>
          </Container>
        </Stack>
      </Showcase>

      <Divider />

      <Showcase title="Space" description="Vertical and horizontal spacing">
        <Box style={{ border: '1px dashed var(--mantine-color-default-border)', borderRadius: 'var(--mantine-radius-md)', padding: 12 }}>
          <DemoBox>Before space</DemoBox>
          <Space h="xl" />
          <DemoBox>After xl space (32px)</DemoBox>
          <Space h="md" />
          <DemoBox>After md space (16px)</DemoBox>
          <Space h="xs" />
          <DemoBox>After xs space</DemoBox>
        </Box>
      </Showcase>

      <Showcase title="Paper" description="Card-like surface container">
        <Stack gap="sm">
          <Paper shadow="xs" p="md" withBorder><Text size="sm">Paper with border + xs shadow</Text></Paper>
          <Paper shadow="sm" p="md"><Text size="sm">Paper with sm shadow</Text></Paper>
          <Paper shadow="md" p="md"><Text size="sm">Paper with md shadow</Text></Paper>
          <Paper shadow="lg" p="md"><Text size="sm">Paper with lg shadow</Text></Paper>
        </Stack>
      </Showcase>

      <Showcase title="ScrollArea" description="Custom scrollbar wrapper">
        <ScrollArea h={150}>
          <Stack gap="xs">
            {Array.from({ length: 20 }, (_, i) => (
              <Text size="sm" key={i}>Scrollable item {i + 1} — Student response content</Text>
            ))}
          </Stack>
        </ScrollArea>
      </Showcase>

      <Showcase title="AspectRatio" description="Maintain consistent proportions">
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
          <AspectRatio ratio={16 / 9}>
            <Box style={{ background: 'var(--mantine-primary-color-light)', borderRadius: 'var(--mantine-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Text size="xs" c="dimmed">16:9</Text>
            </Box>
          </AspectRatio>
          <AspectRatio ratio={4 / 3}>
            <Box style={{ background: 'var(--mantine-primary-color-light)', borderRadius: 'var(--mantine-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Text size="xs" c="dimmed">4:3</Text>
            </Box>
          </AspectRatio>
          <AspectRatio ratio={1}>
            <Box style={{ background: 'var(--mantine-primary-color-light)', borderRadius: 'var(--mantine-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Text size="xs" c="dimmed">1:1</Text>
            </Box>
          </AspectRatio>
        </SimpleGrid>
      </Showcase>
    </Stack>
  )
}
