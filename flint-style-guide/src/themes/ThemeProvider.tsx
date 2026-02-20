'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react'
import { MantineProvider, ColorSchemeScript } from '@mantine/core'
import { currentMantineTheme } from './current-mantine'
import { flintLightTheme } from './flint-light'
import { flintDarkTheme } from './flint-dark'

export type StyleGuideTheme = 'current-mantine' | 'flint-light' | 'flint-dark'

interface ThemeContextValue {
  activeTheme: StyleGuideTheme
  setActiveTheme: (theme: StyleGuideTheme) => void
  themeLabel: string
}

const ThemeContext = createContext<ThemeContextValue>({
  activeTheme: 'flint-light',
  setActiveTheme: () => {},
  themeLabel: 'Flint Light',
})

export function useStyleGuideTheme() {
  return useContext(ThemeContext)
}

const themeMap = {
  'current-mantine': currentMantineTheme,
  'flint-light': flintLightTheme,
  'flint-dark': flintDarkTheme,
}

const themeLabels: Record<StyleGuideTheme, string> = {
  'current-mantine': 'Current Mantine',
  'flint-light': 'Flint Light',
  'flint-dark': 'Flint Dark',
}

const STORAGE_KEY = 'flint-style-guide-theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeTheme, setActiveThemeState] =
    useState<StyleGuideTheme>('flint-light')
  const [mounted, setMounted] = useState(false)

  // Hydrate from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as StyleGuideTheme | null
    if (stored && themeMap[stored]) {
      setActiveThemeState(stored)
    }
    setMounted(true)
  }, [])

  const setActiveTheme = useCallback((theme: StyleGuideTheme) => {
    setActiveThemeState(theme)
    localStorage.setItem(STORAGE_KEY, theme)
    // Set data attribute for CSS variable layers
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  // Keep data attribute in sync
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme)
  }, [activeTheme])

  const colorScheme = activeTheme === 'flint-dark' ? 'dark' : 'light'
  const mantineTheme = themeMap[activeTheme]

  return (
    <ThemeContext.Provider
      value={{
        activeTheme,
        setActiveTheme,
        themeLabel: themeLabels[activeTheme],
      }}
    >
      <MantineProvider
        theme={mantineTheme}
        defaultColorScheme={colorScheme}
        forceColorScheme={colorScheme}
      >
        {mounted ? children : null}
      </MantineProvider>
    </ThemeContext.Provider>
  )
}

export { ColorSchemeScript }
