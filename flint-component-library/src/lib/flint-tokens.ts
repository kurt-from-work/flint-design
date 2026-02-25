/**
 * Flint Design System - Core Tokens
 * This file contains the primary hex values and configuration for the Flint Design System.
 * You can import this into your Tailwind config, theme providers, or charting libraries.
 */

export const flintTokens = {
  colors: {
    brand: {
      orange: "#E84530",
      cream: "#FFF8F0",
      dark: "#160D0E",
      darkHover: "#4A2426",
      darkAccent: "#1E0A0A",
      darkCream: "#F5D5B8",
      paleCream: "#FFFAF5",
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
        50:  "#FAF8F5",
        100: "#F1ECE6",
        200: "#DFD9D1",
        300: "#C0B9AE",
        400: "#9B9488",
        500: "#756F63",
        600: "#524C42",
        700: "#342F28",
      },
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
      primary: "linear-gradient(135deg, #E84530 0%, #E11D48 50%, #6366F1 100%)",
      hover: "linear-gradient(135deg, #F97316 0%, #F43F5E 50%, #818CF8 100%)",
    }
  },
  typography: {
    display: "'GT Super', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
    scales: {
      h1: "2.25rem",
      h2: "1.875rem",
      h3: "1.5rem",
      h4: "1.25rem",
      base: "1rem",
      sm: "0.875rem",
      xs: "0.75rem",
    }
  },
  animation: {
    duration: "50ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    hoverScale: "1.02",
  }
};

/**
 * Helper to generate Tailwind-compatible CSS variable maps
 */
export const flintCssVars = {
  light: {
    "--background": "#FFFCF9",
    "--foreground": flintTokens.colors.brand.dark,
    "--card": "#FFFFFF",
    "--secondary": "#FFF0E0",
    "--secondary-hover": "#FFF5EA",
    "--primary": flintTokens.colors.brand.dark,
    "--border": "rgba(60, 50, 38, 0.10)",
  },
  dark: {
    "--background": flintTokens.colors.brand.dark,
    "--foreground": flintTokens.colors.brand.cream,
    "--card": "#2E1614",
    "--secondary": "#3D2420",
    "--secondary-hover": "#4A2E28",
    "--primary": flintTokens.colors.brand.cream,
    "--border": "rgba(255, 255, 255, 0.1)",
  }
};
