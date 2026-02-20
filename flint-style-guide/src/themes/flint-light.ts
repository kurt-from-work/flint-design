import { createTheme, MantineColorsTuple } from '@mantine/core'
import { flintTokens } from './tokens'

// Flint Dark Neutral palette — warm charcoal for primary interactions
// This is the PRIMARY color: buttons, links, input focus, active states
const flintNeutral: MantineColorsTuple = [
  '#F5F0EB',  // 0 — lightest
  '#E6DED6',  // 1
  '#C9BFB4',  // 2
  '#A89A8D',  // 3
  '#877568',  // 4
  '#5A4E4E',  // 5 — textSecondary (WCAG AAA: 7.97:1 on white)
  '#4A3C3C',  // 6
  '#3A2A2A',  // 7 — hover
  '#201515',  // 8 — primary filled
  '#17090E',  // 9 — darkest
]

// Flint Orange palette — reserved for HIGH-IMPACT accent only
// CTAs like "Start Session", "Create Activity", brand moments
// Shades 5–9 darkened for WCAG AAA (white text on filled = 7:1+)
const flintOrange: MantineColorsTuple = [
  '#FFF4EE',  // 0 — lightest
  '#FDDCCC',  // 1
  '#FDB99A',  // 2
  '#FD9567',  // 3
  '#FD7235',  // 4
  '#8C2F09',  // 5 — accent CTA (WCAG AAA: 8.31:1 w/ white text)
  '#7C2908',  // 6 — accent hover (WCAG AAA: 9.64:1 w/ white text)
  '#6A2207',  // 7
  '#581B06',  // 8
  '#461504',  // 9 — darkest
]

const t = flintTokens.light

/**
 * Flint Light Theme
 *
 * COLOR PHILOSOPHY (Airbnb-inspired restraint):
 * - Primary (flintNeutral): warm dark charcoal for all standard interactions
 *   → filled buttons, outline buttons, links, input focus, active nav states
 * - Accent (flintOrange): brand orange, used ONLY for high-impact CTAs
 *   → "Start Session", "Create Activity", onboarding actions, brand mark
 * - Most of the UI is black/dark text on warm white/parchment surfaces
 * - Color is intentional and rare — it draws attention when it appears
 */
export const flintLightTheme = createTheme({
  primaryColor: 'flintNeutral',
  primaryShade: 8,
  autoContrast: true,
  luminanceThreshold: 0.3,
  colors: {
    flintNeutral,
    flintOrange,
  },

  // Typography
  fontFamily: flintTokens.fonts.body,
  fontFamilyMonospace:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  headings: {
    fontFamily: flintTokens.fonts.display,
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '32px', lineHeight: '1.2' },
      h2: { fontSize: '26px', lineHeight: '1.25' },
      h3: { fontSize: '22px', lineHeight: '1.3' },
      h4: { fontSize: '18px', lineHeight: '1.35' },
      h5: { fontSize: '16px', lineHeight: '1.4' },
      h6: { fontSize: '14px', lineHeight: '1.45' },
    },
  },

  // Spacing (4px base)
  spacing: {
    xs: flintTokens.spacing.xs,
    sm: flintTokens.spacing.sm,
    md: flintTokens.spacing.md,
    lg: flintTokens.spacing.lg,
    xl: flintTokens.spacing.xl,
  },

  // Radius
  radius: {
    xs: flintTokens.radius.xs,
    sm: flintTokens.radius.sm,
    md: flintTokens.radius.md,
    lg: flintTokens.radius.lg,
    xl: flintTokens.radius.xl,
  },
  defaultRadius: 'md',

  // Shadows — lighter than Mantine defaults
  shadows: {
    xs: '0 1px 2px rgba(0, 0, 0, 0.03)',
    sm: t.shadowSm,
    md: t.shadowMd,
    lg: t.shadowLg,
    xl: '0 20px 25px rgba(0, 0, 0, 0.12)',
  },

  // Colors
  white: t.paper,
  black: t.chalkboard,

  other: {
    themeId: 'flint-light' as const,

    // Core surfaces
    desk: t.desk,
    lightDesk: t.lightDesk,
    paper: t.paper,
    chalkboard: t.chalkboard,

    // Text
    textPrimary: t.textPrimary,
    textSecondary: t.textSecondary,
    textMuted: t.textMuted,

    // Primary (dark neutral — standard interactions)
    primary: t.primary,
    primaryHover: t.primaryHover,
    primaryLight: t.primaryLight,

    // Brand accent (orange — high-impact CTAs only)
    accent: t.accent,
    accentHover: t.accentHover,
    accentLight: t.accentLight,

    // Borders
    borderLight: t.borderLight,
    borderMedium: t.borderMedium,
    hoverBg: t.hoverBg,

    // Accents
    pencil: t.pencil,
    soap: t.soap,
    fruitsnack: t.fruitsnack,

    // Pale tints
    paleYellow: t.paleYellow,
    palePeach: t.palePeach,
    paleBlue: t.paleBlue,
    paleGreen: t.paleGreen,
    paleMauve: t.paleMauve,
    paleOrange: t.paleOrange,

    // Activity cards
    activityBlue: t.activityBlue,
    activityBlueText: t.activityBlueText,
    activityGreen: t.activityGreen,
    activityGreenText: t.activityGreenText,
    activityPurple: t.activityPurple,
    activityPurpleText: t.activityPurpleText,
    activityAmber: t.activityAmber,
    activityAmberText: t.activityAmberText,
    activityPink: t.activityPink,
    activityPinkText: t.activityPinkText,

    // Category colors
    catMath: t.catMath,
    catEnglish: t.catEnglish,
    catSocial: t.catSocial,
    catScience: t.catScience,
    catCompSci: t.catCompSci,
    catWorldLang: t.catWorldLang,
    catArts: t.catArts,
    catPhysEd: t.catPhysEd,

    // Status
    statusSuccess: t.statusSuccess,
    statusSuccessLight: t.statusSuccessLight,
    statusLive: t.statusLive,
    statusLiveBg: t.statusLiveBg,

    // Sidebar
    sidebarBg: t.sidebarBg,
    sidebarBorder: t.sidebarBorder,
  },

  // Component-level overrides
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
      styles: {
        root: {
          fontWeight: 500,
        },
      },
    },
    TextInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    Textarea: {
      defaultProps: {
        radius: 'md',
      },
    },
    Select: {
      defaultProps: {
        radius: 'md',
      },
    },
    Card: {
      defaultProps: {
        radius: 'lg',
        shadow: 'sm',
      },
    },
    Paper: {
      defaultProps: {
        radius: 'md',
      },
    },
    Badge: {
      defaultProps: {
        radius: 'sm',
      },
    },
    Modal: {
      defaultProps: {
        radius: 'lg',
      },
    },
    Tooltip: {
      defaultProps: {
        radius: 'sm',
      },
    },
  },
})
