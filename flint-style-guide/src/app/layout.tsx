import '@mantine/core/styles.css'
import '@mantine/code-highlight/styles.css'
import './globals.css'

import type { Metadata } from 'next'
import { ColorSchemeScript } from '@mantine/core'
import { ThemeProvider } from '@/themes/ThemeProvider'
import { StyleGuideShell } from '@/components/layout/StyleGuideShell'

export const metadata: Metadata = {
  title: 'Flint Style Guide',
  description:
    'Design system comparison: current Mantine styles vs Flint redesign',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="flint-light">
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <ThemeProvider>
          <StyleGuideShell>{children}</StyleGuideShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
