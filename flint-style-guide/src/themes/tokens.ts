// Flint Design System Tokens
// Source of truth: /Users/kurtjeske/Projects/flint-redesign/public/prototype.html
//
// COLOR STRATEGY (Airbnb-inspired):
// The primary interaction color is a warm dark neutral — NOT the brand orange.
// Most buttons, links, input focus rings, and active states use this dark tone.
// Flint Orange is reserved as a HIGH-IMPACT ACCENT for:
//   - Primary CTAs ("Start Session", "Create Activity")
//   - The logo / brand mark
//   - Sparingly in illustrations or feature highlights
// This creates a calm, professional UI where orange pops when it matters.

export const flintTokens = {
  light: {
    // Core
    desk: '#FAF5F0',
    lightDesk: 'rgba(250, 245, 240, 0.5)',
    paper: '#FBF5F1',
    chalkboard: '#17090E',

    // Text
    textPrimary: '#201515',
    textSecondary: '#5A4E4E', // WCAG AAA: 7.97:1 on white, 7.36:1 on desk (was #6B5E5E)
    textMuted: '#5E5252', // WCAG AAA: 7.49:1 on white, 6.91:1 on desk (was #7A6E6E)

    // Primary interaction color — warm dark neutral
    // Used for: filled buttons, input focus, active nav, links
    primary: '#201515',
    primaryHover: '#3A2A2A',
    primaryLight: 'rgba(32, 21, 21, 0.06)',

    // Brand accent — Flint Orange (used sparingly)
    // Used for: primary CTA, logo, key highlights
    accent: '#8C2F09', // WCAG AAA: 8.31:1 w/ white text (was #C7400A)
    accentHover: '#7C2908', // WCAG AAA: 9.64:1 w/ white text (was #B5390A)
    accentLight: 'rgba(140, 47, 9, 0.08)',

    // Borders
    borderLight: '#F0EBE4', // Decorative only — subtle card dividers
    borderMedium: '#928578', // WCAG 1.4.11: 3.59:1 on white, 3.31:1 on desk (was #E0D8CF)
    hoverBg: 'rgba(32, 21, 21, 0.04)',

    // Accents
    pencil: '#F2C94C',
    soap: '#FF8A80',
    fruitsnack: '#F8BBD9',

    // Pale tints
    paleYellow: '#FFF9C4',
    palePeach: '#FFE0B2',
    paleBlue: '#B3E5FC',
    paleGreen: '#C8E6C9',
    paleMauve: '#E1BEE7',
    paleOrange: '#FDDCCC',

    // Activity cards
    activityBlue: '#E3F2FD',
    activityBlueText: '#0D4F8C', // WCAG AAA: 7.31:1 on #E3F2FD (was #1565C0)
    activityGreen: '#E8F5E9',
    activityGreenText: '#165A1E', // WCAG AAA: 7.42:1 on #E8F5E9 (was #2E7D32)
    activityPurple: '#F3E5F5',
    activityPurpleText: '#641988', // WCAG AAA: 8.51:1 on #F3E5F5 (was #7B1FA2)
    activityAmber: '#FFF8E1',
    activityAmberText: '#6E4B00', // WCAG AAA: 7.40:1 on #FFF8E1 (was #8B5E00)
    activityPink: '#FCE4EC',
    activityPinkText: '#960C44', // WCAG AAA: 7.17:1 on #FCE4EC (was #C2185B)

    // Category colors — WCAG AAA compliant as text on white (7:1+)
    catMath: '#5A2ED0', // 7.67:1 on white, 7.08:1 on desk (was #7040F0)
    catEnglish: '#A21A1A', // 7.78:1 on white, 7.18:1 on desk (was #CC2929)
    catSocial: '#704C00', // 7.71:1 on white, 7.12:1 on desk (was #9B6200)
    catScience: '#136030', // 7.65:1 on white, 7.07:1 on desk (was #1B7A42)
    catCompSci: '#005980', // 7.66:1 on white, 7.07:1 on desk (was #0071A8)
    catWorldLang: '#5E3EA0', // 7.86:1 on white, 7.25:1 on desk (was #7E57C2)
    catArts: '#A01848', // 7.72:1 on white, 7.13:1 on desk (was #D12660)
    catPhysEd: '#005C65', // 7.72:1 on white, 7.13:1 on desk (was #007A8A)

    // Status
    statusSuccess: '#1A6020', // WCAG AAA: 7.67:1 on white (was #2E7D32)
    statusSuccessLight: 'rgba(26, 96, 32, 0.08)',
    statusLive: '#0B6028', // WCAG AAA: 7.03:1 on liveBg (was #0E7B36)
    statusLiveBg: '#DCFCE7',

    // Shadows
    shadowSm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    shadowMd: '0 4px 6px rgba(0, 0, 0, 0.07)',
    shadowLg: '0 10px 15px rgba(0, 0, 0, 0.1)',

    // Sidebar specific
    sidebarBg: '#FFF6EC',
    sidebarBorder: '#937F5E', // WCAG 1.4.11: 3.61:1 on sidebarBg (3:1 UI — no AAA level)
  },

  dark: {
    desk: '#1D1B1B',
    lightDesk: '#2A2022',
    paper: '#1D1B1B',
    chalkboard: '#FAF5F0',

    textPrimary: '#F0EBE6',
    textSecondary: '#B8B0B0', // WCAG AAA: 7.50:1 on paper, 7.05:1 on desk (was #A89F9F)
    textMuted: '#BAB1B1', // WCAG AAA: 7.60:1 on paper, 7.14:1 on desk (was #ADA3A3)

    // Primary interaction color — light neutral for dark bg
    primary: '#F0EBE6',
    primaryHover: '#D6CFC8',
    primaryLight: 'rgba(240, 235, 230, 0.1)',

    // Brand accent — Flint Orange (brighter for dark mode)
    accent: '#FF8040', // WCAG AAA: 7.13:1 w/ dark text via resolver (was #FF6B2C)
    accentHover: '#FF9058', // WCAG AAA: 7.95:1 w/ dark text via resolver (was #FF7D42)
    accentLight: 'rgba(255, 128, 64, 0.15)',

    borderLight: '#3A3230', // Decorative only
    borderMedium: '#857B79', // WCAG 1.4.11: 3.88:1 on paper, 3.29:1 on desk (3:1 UI — no AAA level)
    hoverBg: 'rgba(255, 255, 255, 0.06)',

    activityBlue: '#1E3A5F',
    activityBlueText: '#8ED4FF', // WCAG AAA: 7.13:1 on #1E3A5F (was #64B5F6)
    activityGreen: '#1E3E28',
    activityGreenText: '#98D89A', // WCAG AAA: 7.11:1 on #1E3E28 (was #81C784)
    activityPurple: '#2E1F3D',
    activityPurpleText: '#D8A0E8', // WCAG AAA: 7.33:1 on #2E1F3D (was #CC88DD)
    activityAmber: '#3D3520',
    activityAmberText: '#FBBF24', // WCAG AAA: 7.28:1 on #3D3520 (already passing)
    activityPink: '#3D1E2E',
    activityPinkText: '#F8A0BE', // WCAG AAA: 7.56:1 on #3D1E2E (was #F48FB1)

    statusSuccess: '#81C784',
    statusSuccessLight: 'rgba(129, 199, 132, 0.1)',
    statusLive: '#58E690', // WCAG AAA: 7.40:1 on liveBg (was #4ADE80)
    statusLiveBg: '#1E3E28',

    shadowSm: '0 1px 2px rgba(0, 0, 0, 0.2)',
    shadowMd: '0 4px 6px rgba(0, 0, 0, 0.25)',
    shadowLg: '0 10px 15px rgba(0, 0, 0, 0.3)',

    sidebarBg: '#1A1614',
    sidebarBorder: '#756966', // WCAG 1.4.11: 3.40:1 on sidebarBg (3:1 UI — no AAA level)
  },

  // Shared (mode-independent)
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },

  radius: {
    xs: '4px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },

  fonts: {
    body: "'Inter', system-ui, -apple-system, sans-serif",
    display: "'GT Super Display', Georgia, serif",
  },

  layout: {
    sidebarExpanded: '231px',
    sidebarCollapsed: '56px',
    contentMax: '1200px',
    contentNarrow: '760px',
  },
} as const
