/**
 * @migration RootLayout
 * @replaces Mantine MantineProvider + ColorSchemeProvider
 * @changes
 *   - MantineProvider → ThemeProvider from next-themes (class-based dark mode)
 *   - Mantine theme object → CSS custom properties in globals.css
 *   - Mantine fonts config → next/font/google + local @font-face in globals.css
 *   - Mantine Notifications → Sonner Toaster
 * @tokens
 *   - ThemeProvider attribute="class" enables .dark class toggling
 *   - All Mantine theme.colors.* replaced by CSS vars (--ui-orange, --ui-blue, etc.)
 */

import type { Metadata } from 'next'
import { Inter, Libre_Baskerville, Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/client/components/theme-provider'
import { RoleProvider } from '@/client/components/role-context'
import { GradebookProvider } from '@/client/components/gradebook-context'
import { AppShell } from '@/client/components/layout/app-shell'
import './globals.css'

/* ── Fonts ── */

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const libreBaskerville = Libre_Baskerville({
  variable: '--font-libre-baskerville',
  weight: ['400', '700'],
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const gtSuperDisplay = localFont({
  variable: '--font-gt-super-display',
  src: [
    { path: '../../public/fonts/GT Super/GT-Super-Display-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/GT Super/GT-Super-Display-Regular-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/GT Super/GT-Super-Display-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/GT Super/GT-Super-Display-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/GT Super/GT-Super-Display-Bold-Italic.woff2', weight: '700', style: 'italic' },
  ],
})

export const metadata: Metadata = {
  title: 'Flint — Beacon',
  description: 'Flint Beacon prototype — brand update + Sparky AI panel',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${libreBaskerville.variable} ${geistMono.variable} ${gtSuperDisplay.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <RoleProvider>
            <GradebookProvider>
              <AppShell>{children}</AppShell>
            </GradebookProvider>
          </RoleProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
