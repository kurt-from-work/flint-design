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
      darkHover: "#370D0E",
      darkAccent: "#1E0A0A",
      darkCream: "#F5D5B8",
      paleCream: "#FFFAF5",
      brown: "#6B6580",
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
      indigo: {
        100: "#E8EEFF",
        500: "#6366F1",
        hover: "#818CF8",
        900: "#3730A3",
      },
      green: {
        100: "#D1FAE5",
        500: "#047857",
        hover: "#10B981",
        900: "#064E3B",
      },
      gray: {
        50:  "#FAF7F4",
        100: "#F0EBE5",
        200: "#DDD6CE",
        300: "#B8B0C0",
        400: "#9490A8",
        500: "#706B88",
        600: "#4A4568",
        700: "#2D2850",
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
    "--primary": flintTokens.colors.ui.orange[500],
    "--border": "rgba(45, 40, 80, 0.08)",
  },
  dark: {
    "--background": flintTokens.colors.brand.dark,
    "--foreground": flintTokens.colors.brand.cream,
    "--card": flintTokens.colors.brand.deepBrown,
    "--secondary": "#3D2420",
    "--secondary-hover": "#4A2E28",
    "--primary": flintTokens.colors.ui.orange[500],
    "--border": "rgba(255, 255, 255, 0.1)",
  }
};
