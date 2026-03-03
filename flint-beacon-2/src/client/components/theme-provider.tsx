/**
 * @migration ThemeProvider
 * @replaces Mantine ColorSchemeProvider + MantineProvider colorScheme
 * @changes
 *   - Mantine ColorSchemeProvider → next-themes ThemeProvider
 *   - Mantine useColorScheme() → useTheme() from next-themes
 *   - Mantine colorScheme prop → attribute="class" (adds .dark class to <html>)
 *   - Mantine toggleColorScheme() → setTheme('dark'|'light') from useTheme()
 * @tokens
 *   - Dark mode is triggered by .dark class on <html> element
 *   - All CSS custom properties have .dark overrides in globals.css
 */

'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
