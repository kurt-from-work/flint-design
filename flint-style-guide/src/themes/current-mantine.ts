import { createTheme, MantineColorsTuple } from '@mantine/core'

// Custom "Brand Orange" palette registered in production (used sparingly, e.g. mic icon)
const brandOrange: MantineColorsTuple = [
  '#f7efeb',  // 0
  '#ffdccd',  // 1
  '#ffb89b',  // 2
  '#fe9166',  // 3
  '#fc7138',  // 4
  '#fc5c1b',  // 5
  '#fd500b',  // 6
  '#e24100',  // 7
  '#ca3700',  // 8
  '#b02c00',  // 9
]

// Custom "Flint" neutral gray palette registered in production
const flintGray: MantineColorsTuple = [
  '#f5f5f5',  // 0
  '#e8e8e8',  // 1
  '#cecece',  // 2
  '#b3b3b3',  // 3
  '#9b9b9b',  // 4
  '#8d8d8d',  // 5
  '#858585',  // 6
  '#737373',  // 7
  '#666666',  // 8
  '#595855',  // 9
]

/**
 * Current Production Theme
 * Matches the ACTUAL production app at app.flintk12.com exactly.
 *
 * KEY FINDINGS from inspecting production CSS variables:
 * - primaryColor: 'blue' (#228be6) — Mantine's DEFAULT blue palette
 * - brandOrange and flint palettes are registered as custom colors
 *   but NOT used as the primary — brandOrange is used sparingly (mic icon, etc.)
 * - Text color: #000 (black)
 * - Border color: #ced4da (Mantine gray.4)
 * - Body: #fff (white)
 * - Buttons: mostly variant="subtle" with gray text — NOT primary-colored
 * - Input focus state: blue (#228be6) border
 * - Radius: Mantine defaults (sm = 4px)
 * - Spacing: Mantine defaults (xs = 10px, sm = 12px, etc.)
 * - Font: system font stack
 * - All standard Mantine gray/blue/green/red palettes unchanged
 */
export const currentMantineTheme = createTheme({
  // Production uses Mantine's default blue as primary!
  // brandOrange is a SECONDARY/accent color, not the primary.
  primaryColor: 'blue',

  colors: {
    brandOrange,
    flint: flintGray,
  },

  // System font stack — production does NOT use custom fonts
  fontFamily:
    '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji',
  fontFamilyMonospace:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace',
  headings: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji',
  },

  // Production uses standard Mantine defaults for all of these
  // (not overriding, but documenting the actual computed values)

  other: {
    themeId: 'current-mantine' as const,

    // Semantic tokens mapped to ACTUAL production computed values
    // Surfaces
    desk: '#ffffff',          // --mantine-color-body: #fff
    lightDesk: '#f8f9fa',     // Mantine gray.0
    paper: '#ffffff',         // --mantine-color-white: #fff
    chalkboard: '#212529',    // Mantine dark.9

    // Text — production text is #000 (not #212529 like Mantine v6 default)
    textPrimary: '#000000',   // --mantine-color-text: #000
    textSecondary: '#868e96', // --mantine-color-dimmed: #868e96
    textMuted: '#adb5bd',     // --mantine-color-placeholder: #adb5bd

    // Primary — production primary is BLUE
    primary: '#228be6',       // --mantine-primary-color-filled: #228be6
    primaryHover: '#1c7ed6',  // --mantine-primary-color-filled-hover
    primaryLight: 'rgba(34, 139, 230, 0.1)', // --mantine-primary-color-light

    // Brand Orange — secondary accent, NOT primary
    brandOrangeFilled: '#fd500b',
    brandOrangeLight: 'rgba(253, 80, 11, 0.1)',

    // Accent (for color page compatibility — current theme doesn't have a separate accent)
    accent: '#228be6',
    accentHover: '#1c7ed6',
    accentLight: 'rgba(34, 139, 230, 0.1)',

    // Borders
    borderLight: '#dee2e6',   // Mantine gray.3
    borderMedium: '#ced4da',  // --mantine-color-default-border: #ced4da
    hoverBg: '#f8f9fa',       // --mantine-color-default-hover: #f8f9fa

    // Accents — standard Mantine palette colors
    pencil: '#fcc419',        // Mantine yellow.5
    soap: '#ff6b6b',          // Mantine red.5
    fruitsnack: '#f06595',    // Mantine pink.5

    // Pale tints — from standard Mantine color palettes
    paleYellow: '#fff9db',
    palePeach: '#fff4e6',
    paleBlue: '#d0ebff',
    paleGreen: '#d3f9d8',
    paleMauve: '#e5dbff',
    paleOrange: '#ffe8cc',

    // Activity cards
    activityBlue: '#d0ebff',
    activityBlueText: '#1971c2',
    activityGreen: '#d3f9d8',
    activityGreenText: '#2f9e44',
    activityPurple: '#e5dbff',
    activityPurpleText: '#7048e8',
    activityAmber: '#fff9db',
    activityAmberText: '#f08c00',
    activityPink: '#fff0f6',
    activityPinkText: '#c2255c',

    // Category colors
    catMath: '#7950f2',
    catEnglish: '#fa5252',
    catSocial: '#fd7e14',
    catScience: '#51cf66',
    catCompSci: '#339af0',
    catWorldLang: '#7048e8',
    catArts: '#f06595',
    catPhysEd: '#22b8cf',

    // Status
    statusSuccess: '#2f9e44',
    statusSuccessLight: 'rgba(47, 158, 68, 0.08)',
    statusLive: '#40c057',
    statusLiveBg: '#d3f9d8',

    // Sidebar — production uses white bg
    sidebarBg: '#ffffff',
    sidebarBorder: '#dee2e6',
  },
})
