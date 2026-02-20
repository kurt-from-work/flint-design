/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // shadcn/ui colors
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Flint design system colors
        desk: "var(--desk)",
        paper: "var(--paper)",
        chalkboard: "var(--chalkboard)",
        flint: {
          orange: "var(--primary-orange)",
          "orange-light": "var(--primary-orange-light)",
        },
        // Activity colors
        activity: {
          math: "var(--activity-math)",
          english: "var(--activity-english)",
          "social-studies": "var(--activity-social-studies)",
          science: "var(--activity-science)",
          other: "var(--activity-other)",
          green: "var(--activity-green)",
        },
        // Status colors
        status: {
          success: "var(--status-success)",
          "success-light": "var(--status-success-light)",
          live: "var(--status-live)",
          "live-bg": "var(--status-live-bg)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["GT Super Display", "Georgia", "serif"],
      },
      spacing: {
        // Flint spacing scale (4px base)
        "flint-1": "4px",
        "flint-2": "8px",
        "flint-3": "12px",
        "flint-4": "16px",
        "flint-5": "20px",
        "flint-6": "24px",
        "flint-8": "32px",
        "flint-10": "40px",
        "flint-12": "48px",
        "flint-16": "64px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
