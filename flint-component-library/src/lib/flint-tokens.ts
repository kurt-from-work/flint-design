/**
 * Flint Design System v2 — Core Tokens
 *
 * Source of truth: globals.css (:root + .dark)
 * Import into charting libraries, canvas rendering, or any context
 * where CSS variables aren't available.
 */

export const flintTokens = {
  colors: {
    brand: {
      orange: "#E84530",
      cream: "#FFF8F0",
      dark: "#160D0E",
      darkHover: "#4A2426",
      darkAccent: "#1E0A0A",
      darkCream: "#E6BE9F",
      paleCream: "#FFFAF5",
      white: "#FFFFFF",
      brown: "#5A5347",
      deepBrown: "#24100F",
    },
    ui: {
      orange: {
        100: "#FBDABB",
        500: "#D4431A",
        hover: "#E84530",
        900: "#7C2D12",
      },
      red: {
        100: "#FECDD3",
        500: "#BE123C",
        hover: "#E11D48",
        900: "#881337",
      },
      blue: {
        100: "#E0E0FC",
        500: "#5658F1",
        hover: "#8384F5",
        900: "#3638C1",
      },
      green: {
        100: "#D1FAE5",
        500: "#047857",
        hover: "#10B981",
        900: "#016450",
      },
      gray: {
        50: "#FAF8F5",
        100: "#F1ECE6",
        200: "#DFD9D1",
        300: "#C0B9AE",
        400: "#9B9488",
        500: "#756F63",
        600: "#524C42",
        700: "#342F28",
      },
    },
    status: {
      green: "#0D9488",
      yellow: "#D97706",
      red: "#BE123C",
      blue: "#5658F1",
    },
    learning: {
      pink: "#F9D5E5",
      mint: "#E0F7F7",
      sage: "#DCEDC8",
      rose: "#F2B8D6",
      lavender: "#E8EEFF",
      tealTint: "#D4F5F5",
    },
    sparky: {
      default: "#F2C94C",
      100: "rgba(242, 201, 76, 0.15)",
      border: "rgba(242, 201, 76, 0.3)",
    },
    violet: {
      default: "#6366F1",
      100: "rgba(99, 102, 241, 0.1)",
      hover: "#818CF8",
    },
    gradients: {
      primary:
        "linear-gradient(135deg, #E84530 0%, #E11D48 50%, #6366F1 100%)",
      hover: "linear-gradient(135deg, #F97316 0%, #F43F5E 50%, #818CF8 100%)",
    },
  },
  typography: {
    display:
      "'GT Super Display', 'Libre Baskerville', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
    mono: "'Geist Mono', ui-monospace, monospace",
    weight: {
      bold: 700,
      semibold: 600,
      medium: 500,
      normal: 400,
    },
    scales: {
      display: "3rem",
      h1: "2.25rem",
      h2: "1.875rem",
      h3: "1.5rem",
      h4: "1.25rem",
      base: "1rem",
      sm: "0.875rem",
      xs: "0.75rem",
    },
  },
  animation: {
    duration: "100ms",
    durationNormal: "150ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  },
  radius: "0.5rem",
};

/**
 * v2 semantic CSS variable map — matches globals.css exactly.
 * Use for programmatic theme generation or SSR style injection.
 */
export const flintCssVars = {
  light: {
    "--background": "#FEFCF9",
    "--foreground": "#1A1210",
    "--card": "#FFFFFF",
    "--card-foreground": "#1A1210",
    "--popover": "#FFFFFF",
    "--popover-foreground": "#1A1210",
    "--primary": "#E84530",
    "--primary-hover": "#D03A28",
    "--primary-foreground": "#FFFFFF",
    "--secondary": "#F4F1ED",
    "--secondary-hover": "#ECEAE5",
    "--secondary-foreground": "#1A1210",
    "--muted": "#F4F1ED",
    "--muted-foreground": "#5C5650",
    "--accent": "#F4F1ED",
    "--accent-foreground": "#1A1210",
    "--destructive": "#BE123C",
    "--destructive-foreground": "#FFFFFF",
    "--border": "rgba(54, 52, 46, 0.10)",
    "--border-hover": "rgba(54, 52, 46, 0.21)",
    "--border-strong": "rgba(54, 52, 46, 0.30)",
    "--input-border": "rgba(54, 52, 46, 0.30)",
    "--input-background": "#FFFFFF",
    "--input-focus": "#E84530",
    "--ring": "#E84530",
    "--status-red": "#BE123C",
    "--status-green": "#0D9488",
    "--status-blue": "#5658F1",
    "--status-yellow": "#D97706",
  },
  dark: {
    "--background": "#1C1618",
    "--foreground": "#F5F0EB",
    "--card": "#251E20",
    "--card-foreground": "#F5F0EB",
    "--popover": "#251E20",
    "--popover-foreground": "#F5F0EB",
    "--primary": "#F05A3E",
    "--primary-hover": "#F7705A",
    "--primary-foreground": "#FFFFFF",
    "--secondary": "#2E2528",
    "--secondary-hover": "#3A2F32",
    "--secondary-foreground": "#F5F0EB",
    "--muted": "#2E2528",
    "--muted-foreground": "#B0A89F",
    "--accent": "#2E2528",
    "--accent-foreground": "#F5F0EB",
    "--destructive": "#E11D48",
    "--destructive-foreground": "#FFFFFF",
    "--border": "rgba(255, 245, 235, 0.08)",
    "--border-hover": "rgba(255, 245, 235, 0.18)",
    "--border-strong": "rgba(255, 245, 235, 0.25)",
    "--input-border": "rgba(255, 245, 235, 0.25)",
    "--input-background": "#2E2528",
    "--input-focus": "#F05A3E",
    "--ring": "#F05A3E",
    "--status-red": "#FB7185",
    "--status-green": "#2DD4BF",
    "--status-blue": "#8384F5",
    "--status-yellow": "#FBBF24",
  },
};
