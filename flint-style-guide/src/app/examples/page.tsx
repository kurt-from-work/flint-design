'use client'

import { useState } from 'react'
import {
  Title,
  Text,
  Box,
  Stack,
  Card,
  SegmentedControl,
  Group,
  SimpleGrid,
  Badge,
  Modal,
  CloseButton,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconPhoto, IconSun, IconMoon, IconPalette, IconX } from '@tabler/icons-react'

type ThemeTab = 'current' | 'flint-light' | 'flint-dark'

interface ScreenshotEntry {
  label: string
  src: string | null
  description: string
}

const screenshots: Record<ThemeTab, ScreenshotEntry[]> = {
  current: [
    {
      label: 'Home',
      src: '/examples/current-home.jpg',
      description: 'The current Mantine-based home page with Sparky chat interface',
    },
    {
      label: 'My Activities',
      src: '/examples/current-activities.jpg',
      description: 'Activity cards showing teacher-created activities',
    },
    {
      label: 'Settings & Members',
      src: '/examples/current-settings.jpg',
      description: 'Workspace settings with general configuration options',
    },
  ],
  'flint-light': [
    {
      label: 'Home',
      src: '/examples/flint-light-home.jpg',
      description:
        'Warm parchment desk, serif headings, redesigned chat + calendar layout',
    },
    {
      label: 'My Activities',
      src: '/examples/flint-light-activities.jpg',
      description:
        'Activity cards with warm surfaces, refined sidebar, and accessible borders',
    },
  ],
  'flint-dark': [
    {
      label: 'Home',
      src: '/examples/flint-dark-home.jpg',
      description:
        'Dark warm-brown desk with cream text, orange accent CTA, and subtle surfaces',
    },
    {
      label: 'My Activities',
      src: '/examples/flint-dark-activities.jpg',
      description:
        'Dark mode activity cards with clear separation and readable text',
    },
  ],
}

const themeLabels: Record<ThemeTab, { label: string; icon: React.ReactNode; color: string }> = {
  current: {
    label: 'Current',
    icon: <IconPalette size={14} />,
    color: '#868e96',
  },
  'flint-light': {
    label: 'Flint Light',
    icon: <IconSun size={14} />,
    color: '#8C2F09',
  },
  'flint-dark': {
    label: 'Flint Dark',
    icon: <IconMoon size={14} />,
    color: '#FF8040',
  },
}

function ScreenshotCard({ entry, onClickImage }: { entry: ScreenshotEntry; onClickImage: (entry: ScreenshotEntry) => void }) {
  const [error, setError] = useState(false)
  const hasImage = entry.src && !error

  return (
    <Card withBorder padding={0} radius="md" style={{ overflow: 'hidden' }}>
      <Box
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 10',
          background: 'var(--sg-desk)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          cursor: hasImage ? 'pointer' : 'default',
        }}
        onClick={() => hasImage && onClickImage(entry)}
        role={hasImage ? 'button' : undefined}
        tabIndex={hasImage ? 0 : undefined}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (hasImage && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            onClickImage(entry)
          }
        }}
      >
        {hasImage ? (
          <img
            src={entry.src!}
            alt={entry.label}
            onError={() => setError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top left',
            }}
          />
        ) : (
          <Stack align="center" gap={4} style={{ opacity: 0.4 }}>
            <IconPhoto size={32} />
            <Text size="xs">Screenshot pending</Text>
          </Stack>
        )}
      </Box>
      <Box p="sm">
        <Text size="sm" fw={600}>
          {entry.label}
        </Text>
        <Text size="xs" c="dimmed" mt={2}>
          {entry.description}
        </Text>
      </Box>
    </Card>
  )
}

export default function ExamplesPage() {
  const [activeTab, setActiveTab] = useState<ThemeTab>('flint-light')
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false)
  const [modalEntry, setModalEntry] = useState<ScreenshotEntry | null>(null)

  const currentScreenshots = screenshots[activeTab]

  const handleClickImage = (entry: ScreenshotEntry) => {
    setModalEntry(entry)
    openModal()
  }

  return (
    <Stack gap="lg">
      {/* Screenshot modal */}
      <Modal
        opened={modalOpened}
        onClose={closeModal}
        size="90vw"
        centered
        withCloseButton={false}
        padding={0}
        radius="md"
        styles={{
          content: {
            overflow: 'hidden',
            maxHeight: '90vh',
          },
          body: {
            padding: 0,
          },
        }}
      >
        {modalEntry && (
          <Box pos="relative">
            <CloseButton
              onClick={closeModal}
              pos="absolute"
              top={12}
              right={12}
              size="lg"
              variant="filled"
              style={{
                zIndex: 10,
                background: 'rgba(0,0,0,0.6)',
                color: '#fff',
                borderRadius: '50%',
              }}
              aria-label="Close"
            />
            <img
              src={modalEntry.src!}
              alt={modalEntry.label}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '80vh',
                objectFit: 'contain',
                display: 'block',
                background: 'var(--sg-desk)',
              }}
            />
            <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-default-border)' }}>
              <Text size="sm" fw={600}>{modalEntry.label}</Text>
              <Text size="xs" c="dimmed" mt={2}>{modalEntry.description}</Text>
            </Box>
          </Box>
        )}
      </Modal>
      <Box>
        <Title order={2}>Examples</Title>
        <Text c="dimmed" mt={4}>
          Side-by-side comparison of the app across all three theme variants.
          These screenshots show real pages from the Flint K12 app with each
          theme applied.
        </Text>
      </Box>

      {/* Theme switcher */}
      <Card withBorder padding="md" radius="md">
        <Group justify="space-between" align="center">
          <Group gap="xs">
            <Text size="sm" fw={600}>
              Viewing:
            </Text>
            <Badge
              variant="light"
              color={
                activeTab === 'current'
                  ? 'gray'
                  : activeTab === 'flint-light'
                    ? 'orange'
                    : 'violet'
              }
              leftSection={themeLabels[activeTab].icon}
            >
              {themeLabels[activeTab].label}
            </Badge>
          </Group>
          <SegmentedControl
            size="xs"
            value={activeTab}
            onChange={(val) => setActiveTab(val as ThemeTab)}
            data={[
              {
                value: 'current',
                label: (
                  <Group gap={6} wrap="nowrap">
                    <IconPalette size={14} />
                    <Text size="xs" fw={500}>
                      Current
                    </Text>
                  </Group>
                ),
              },
              {
                value: 'flint-light',
                label: (
                  <Group gap={6} wrap="nowrap">
                    <IconSun size={14} />
                    <Text size="xs" fw={500}>
                      Flint Light
                    </Text>
                  </Group>
                ),
              },
              {
                value: 'flint-dark',
                label: (
                  <Group gap={6} wrap="nowrap">
                    <IconMoon size={14} />
                    <Text size="xs" fw={500}>
                      Flint Dark
                    </Text>
                  </Group>
                ),
              },
            ]}
          />
        </Group>
      </Card>

      {/* Description per theme */}
      <Card
        withBorder
        padding="md"
        radius="md"
        style={{
          borderLeft: `3px solid ${themeLabels[activeTab].color}`,
        }}
      >
        {activeTab === 'current' && (
          <Text size="sm">
            The <strong>current production</strong> design uses Mantine&apos;s
            default theme with minimal customization. Standard gray palette,
            Segoe UI / system fonts, and default component styling.
          </Text>
        )}
        {activeTab === 'flint-light' && (
          <Text size="sm">
            <strong>Flint Light</strong> introduces a warm parchment desk
            (#FAF5F0), GT Super Display for headings, and an Airbnb-inspired
            color strategy — dark neutral (#201515) for standard interactions,
            with brand orange (#8C2F09) reserved for high-impact CTAs. All
            colors are WCAG AAA compliant.
          </Text>
        )}
        {activeTab === 'flint-dark' && (
          <Text size="sm">
            <strong>Flint Dark</strong> uses warm brown surfaces (#1D1B1B desk,
            #1D1B1B paper) instead of cold grays. Cream (#F0EBE6) serves as
            the primary interaction color, with bright orange (#FF8040) for
            accent CTAs. A custom variantColorResolver ensures dark text on
            light buttons for proper contrast.
          </Text>
        )}
      </Card>

      {/* Screenshots grid */}
      <SimpleGrid cols={{ base: 1, md: activeTab === 'current' ? 2 : 2 }} spacing="lg">
        {currentScreenshots.map((entry) => (
          <ScreenshotCard key={entry.label} entry={entry} onClickImage={handleClickImage} />
        ))}
      </SimpleGrid>

      {/* Legend */}
      <Card withBorder padding="sm" radius="md" style={{ opacity: 0.7 }}>
        <Text size="xs" c="dimmed">
          Screenshots captured from the Flint K12 prototype at 1440×900.
          &quot;Current&quot; screenshots show the live production app at
          app.flintk12.com. Flint Light and Dark show the redesigned prototype
          with the new token system applied.
        </Text>
      </Card>
    </Stack>
  )
}
