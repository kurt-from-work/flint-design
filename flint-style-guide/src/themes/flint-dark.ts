import {
  createTheme,
  MantineColorsTuple,
  defaultVariantColorsResolver,
  type VariantColorsResolverInput,
} from '@mantine/core'
import { flintTokens } from './tokens'

// Flint Light Neutral palette — warm cream/white for primary interactions on dark bg
// This is the PRIMARY color: buttons, links, input focus, active states
const flintNeutralDark: MantineColorsTuple = [
  '#17090E',  // 0 — darkest (inverted from light)
  '#201515',  // 1
  '#3A2A2A',  // 2
  '#5A4A4A',  // 3
  '#7A6A6A',  // 4
  '#B8B0B0',  // 5 — textSecondary (WCAG AAA: 7.50:1 on paper, 7.05:1 on desk)
  '#C8BFB8',  // 6
  '#D6CFC8',  // 7 — hover
  '#F0EBE6',  // 8 — primary filled
  '#FAF5F0',  // 9 — lightest
]

// Flint Orange palette (dark mode) — brighter for dark backgrounds
// Reserved for HIGH-IMPACT accent only
// Shades 5–6 adjusted for WCAG AAA (dark text on filled = 7:1+)
const flintOrangeDark: MantineColorsTuple = [
  '#FFF8F4',  // 0
  '#FFE8D6',  // 1
  '#FFD0AA',  // 2
  '#FFB87E',  // 3
  '#FFA058',  // 4
  '#FF8040',  // 5 — accent CTA (WCAG AAA: 7.13:1 w/ dark text)
  '#FF9058',  // 6 — accent hover (WCAG AAA: 7.95:1 w/ dark text)
  '#E87030',  // 7
  '#C86028',  // 8
  '#A85020',  // 9
]

const t = flintTokens.dark

/**
 * Custom variant color resolver for WCAG AAA compliance in dark mode.
 *
 * Problem: Mantine renders white (#fff) text on filled buttons. In dark mode,
 * flintNeutral shade 8 is cream (#F0EBE6), so white-on-cream = 1.18:1 (invisible).
 * The theme's black/white swap makes autoContrast ineffective.
 *
 * Fixes:
 * - flintNeutral filled: dark text (#201515) on cream (#F0EBE6) = 15.03:1 ✓
 * - flintOrange filled: dark text (#201515) on orange (#FF8040) = 7.13:1 ✓ AAA
 *   (overrides bg to shade 5 because primaryShade:8 would pick a dark shade
 *    that fails contrast with dark text)
 */
const flintDarkVariantColorResolver = (input: VariantColorsResolverInput) => {
  const resolved = defaultVariantColorsResolver(input)

  if (input.variant === 'filled') {
    const colorName = input.color || input.theme.primaryColor
    if (colorName === 'flintNeutral') {
      return { ...resolved, color: '#201515' }
    }
    if (colorName === 'flintOrange') {
      // Use vibrant shade 5 (#FF8040) instead of dark shade 8
      // so dark text achieves 7.13:1 contrast (WCAG AAA)
      return {
        ...resolved,
        background: 'var(--mantine-color-flintOrange-5)',
        hover: 'var(--mantine-color-flintOrange-6)',
        color: '#201515',
      }
    }
  }

  return resolved
}

/**
 * Flint Dark Theme
 *
 * COLOR PHILOSOPHY (matching light theme strategy):
 * - Primary (flintNeutralDark): warm cream/white for standard interactions
 *   → Filled buttons appear as light on dark — elegant, high-contrast
 *   → Input focus, active nav, links all use this warm light tone
 * - Accent (flintOrange): brand orange, brighter for dark backgrounds
 *   → Same restraint as light mode — only for high-impact CTAs
 * - Dark surfaces use warm browns (#382B2D) instead of cold grays
 */
export const flintDarkTheme = createTheme({
  primaryColor: 'flintNeutral',
  primaryShade: 8,
  variantColorResolver: flintDarkVariantColorResolver,
  colors: {
    flintNeutral: flintNeutralDark,
    flintOrange: flintOrangeDark,
  },

  // Typography — same families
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

  // Spacing — same as light
  spacing: {
    xs: flintTokens.spacing.xs,
    sm: flintTokens.spacing.sm,
    md: flintTokens.spacing.md,
    lg: flintTokens.spacing.lg,
    xl: flintTokens.spacing.xl,
  },

  // Radius — same as light
  radius: {
    xs: flintTokens.radius.xs,
    sm: flintTokens.radius.sm,
    md: flintTokens.radius.md,
    lg: flintTokens.radius.lg,
    xl: flintTokens.radius.xl,
  },
  defaultRadius: 'md',

  // Shadows — more pronounced for dark
  shadows: {
    xs: '0 1px 2px rgba(0, 0, 0, 0.15)',
    sm: t.shadowSm,
    md: t.shadowMd,
    lg: t.shadowLg,
    xl: '0 20px 25px rgba(0, 0, 0, 0.35)',
  },

  white: t.paper,
  black: t.chalkboard,

  other: {
    themeId: 'flint-dark' as const,

    // Core surfaces
    desk: t.desk,
    lightDesk: t.lightDesk,
    paper: t.paper,
    chalkboard: t.chalkboard,

    // Text
    textPrimary: t.textPrimary,
    textSecondary: t.textSecondary,
    textMuted: t.textMuted,

    // Primary (light neutral — standard interactions)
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

    // Accents (dark mode versions)
    pencil: '#E5B83A',
    soap: '#FF6B6B',
    fruitsnack: '#E091B5',

    // Pale tints (muted dark versions)
    paleYellow: '#3D3520',
    palePeach: '#3D2E1E',
    paleBlue: '#1E2E3D',
    paleGreen: '#1E3E28',
    paleMauve: '#2E1F3D',
    paleOrange: '#3D2E1E',

    // Activity cards
    activityBlue: t.activityBlue,
    activityBlueText: t.activityBlueText,
    activityGreen: t.activityGreen,
    activityGreenText: t.activityGreenText,
    activityPurple: t.activityPurple,
    activityPurpleText: t.activityPurpleText, // #D8A0E8 — WCAG AAA: 7.33:1 on #2E1F3D
    activityAmber: t.activityAmber,
    activityAmberText: t.activityAmberText,
    activityPink: t.activityPink,
    activityPinkText: t.activityPinkText,

    // Category colors (dark mode — WCAG AAA on desk #1D1B1B, 7:1+)
    catMath: '#BEA4FF', // 7.10:1 on desk ✓ (was #9E7CFF)
    catEnglish: '#FF9494', // 7.08:1 on desk ✓ (was #FF7373)
    catSocial: '#FFB860', // 8.76:1 on desk ✓ (already passing)
    catScience: '#7EFFC0', // 12.10:1 on desk ✓ (already passing)
    catCompSci: '#60D4FF', // 8.82:1 on desk ✓ (already passing)
    catWorldLang: '#C4A2FF', // 7.11:1 on desk ✓ (was #AB84F4)
    catArts: '#FF8EC4', // 7.08:1 on desk ✓ (was #FF60A0)
    catPhysEd: '#40F0FF', // 10.80:1 on desk ✓ (already passing)

    // Status
    statusSuccess: t.statusSuccess,
    statusSuccessLight: t.statusSuccessLight,
    statusLive: t.statusLive,
    statusLiveBg: t.statusLiveBg,

    // Sidebar
    sidebarBg: t.sidebarBg,
    sidebarBorder: t.sidebarBorder,
  },

  // Component-level overrides — same as light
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
