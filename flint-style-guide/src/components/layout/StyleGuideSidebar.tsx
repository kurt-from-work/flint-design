'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Box,
  Text,
  UnstyledButton,
  Group,
  Collapse,
  ScrollArea,
} from '@mantine/core'
import {
  IconHome,
  IconPalette,
  IconClick,
  IconNavigation,
  IconBell,
  IconStack2,
  IconTable,
  IconLetterA,
  IconLayout,
  IconPuzzle,
  IconFileDescription,
  IconPhoto,
  IconChevronRight,
  IconChevronDown,
  IconDeviceDesktop,
  IconExternalLink,
} from '@tabler/icons-react'

interface NavItem {
  label: string
  href?: string
  icon: React.ReactNode
  children?: { label: string; href: string }[]
  external?: boolean
}

const navItems: NavItem[] = [
  {
    label: 'Overview',
    href: '/',
    icon: <IconHome size={18} />,
  },
  {
    label: 'Tokens',
    icon: <IconPalette size={18} />,
    children: [
      { label: 'Colors', href: '/tokens/colors' },
      { label: 'Typography', href: '/tokens/typography' },
      { label: 'Spacing', href: '/tokens/spacing' },
      { label: 'Shadows', href: '/tokens/shadows' },
      { label: 'Radii', href: '/tokens/radii' },
    ],
  },
  {
    label: 'Buttons',
    icon: <IconClick size={18} />,
    href: '/components/buttons',
  },
  {
    label: 'Inputs',
    icon: <IconPuzzle size={18} />,
    href: '/components/inputs',
  },
  {
    label: 'Navigation',
    icon: <IconNavigation size={18} />,
    href: '/components/navigation',
  },
  {
    label: 'Feedback',
    icon: <IconBell size={18} />,
    href: '/components/feedback',
  },
  {
    label: 'Overlays',
    icon: <IconStack2 size={18} />,
    href: '/components/overlays',
  },
  {
    label: 'Data Display',
    icon: <IconTable size={18} />,
    href: '/components/data-display',
  },
  {
    label: 'Typography',
    icon: <IconLetterA size={18} />,
    href: '/components/typography',
  },
  {
    label: 'Layout',
    icon: <IconLayout size={18} />,
    href: '/components/layout',
  },
  {
    label: 'Cards',
    icon: <IconPuzzle size={18} />,
    href: '/components/cards',
  },
  {
    label: 'Misc',
    icon: <IconPuzzle size={18} />,
    href: '/components/misc',
  },
  {
    label: 'Prototype',
    icon: <IconDeviceDesktop size={18} />,
    href: '/prototype/home',
    external: true,
  },
  {
    label: 'Examples',
    icon: <IconPhoto size={18} />,
    href: '/examples',
  },
  {
    label: 'Documentation',
    icon: <IconFileDescription size={18} />,
    children: [
      { label: 'Migration Guide', href: '/docs/migration' },
      { label: 'Token Mapping', href: '/docs/token-mapping' },
    ],
  },
]

function NavLink({
  item,
  active,
}: {
  item: { label: string; href: string }
  active: boolean
}) {
  return (
    <UnstyledButton
      component={Link}
      href={item.href}
      style={{
        display: 'block',
        width: '100%',
        padding: '6px 12px 6px 44px',
        borderRadius: 'var(--mantine-radius-sm)',
        fontSize: '13px',
        fontWeight: active ? 600 : 400,
        color: active
          ? 'var(--sg-nav-active-text)'
          : 'var(--sg-text-dimmed)',
        background: active ? 'var(--sg-nav-active-bg)' : 'transparent',
      }}
    >
      {item.label}
    </UnstyledButton>
  )
}

function NavSection({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const isChildActive = item.children?.some((c) => pathname === c.href) ?? false
  const [open, setOpen] = useState(isChildActive)

  if (item.href) {
    const active = item.href.startsWith('/prototype')
      ? pathname.startsWith('/prototype')
      : pathname === item.href
    const navStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      padding: '8px 12px',
      borderRadius: 'var(--mantine-radius-sm)',
      fontSize: '14px',
      fontWeight: active ? 600 : 500,
      color: active
        ? 'var(--sg-nav-active-text)'
        : 'var(--sg-text-dimmed)',
      background: active
        ? 'var(--sg-nav-active-bg)'
        : 'transparent',
      textDecoration: 'none',
    } as const
    if (item.external) {
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
      return (
        <UnstyledButton
          component="a"
          href={`${basePath}${item.href}`}
          target="_blank"
          rel="noopener noreferrer"
          style={navStyle}
        >
          {item.icon}
          <span style={{ flex: 1 }}>{item.label}</span>
          <IconExternalLink size={14} style={{ opacity: 0.5 }} />
        </UnstyledButton>
      )
    }
    return (
      <UnstyledButton
        component={Link}
        href={item.href}
        style={navStyle}
      >
        {item.icon}
        {item.label}
      </UnstyledButton>
    )
  }

  return (
    <Box>
      <UnstyledButton
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
          padding: '8px 12px',
          borderRadius: 'var(--mantine-radius-sm)',
          fontSize: '14px',
          fontWeight: 500,
          color: isChildActive
            ? 'var(--sg-nav-active-text)'
            : 'var(--sg-text-dimmed)',
        }}
      >
        {item.icon}
        <span style={{ flex: 1 }}>{item.label}</span>
        {open ? (
          <IconChevronDown size={14} />
        ) : (
          <IconChevronRight size={14} />
        )}
      </UnstyledButton>
      <Collapse in={open}>
        <Box ml={0} mt={2} mb={4}>
          {item.children?.map((child) => (
            <NavLink
              key={child.href}
              item={child}
              active={pathname === child.href}
            />
          ))}
        </Box>
      </Collapse>
    </Box>
  )
}

export function StyleGuideSidebar() {
  return (
    <Box
      component="nav"
      style={{
        width: 240,
        minWidth: 240,
        height: '100vh',
        position: 'sticky',
        top: 0,
        borderRight: '1px solid var(--mantine-color-default-border)',
        background: 'var(--sg-sidebar)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Logo */}
      <Group gap={8} p="md" pb="sm">
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/flint-logo.png`}
          alt="Flint"
          width={28}
          height={28}
          style={{ borderRadius: 6 }}
        />
        <Box>
          <Text size="sm" fw={700} lh={1.2}>
            Flint
          </Text>
          <Text size="10px" c="dimmed" lh={1.2}>
            Style Guide
          </Text>
        </Box>
      </Group>

      {/* Navigation */}
      <ScrollArea flex={1} px="xs" pb="md">
        {navItems.map((item) => (
          <NavSection key={item.label} item={item} />
        ))}
      </ScrollArea>
    </Box>
  )
}
