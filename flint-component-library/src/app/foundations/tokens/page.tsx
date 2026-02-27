"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";

/* ── Data ── */

const tokenLayers = [
  {
    name: "Global Tokens",
    selector: ":root { }",
    description:
      "Raw color, spacing, and font values defined as CSS custom properties. These are the actual hex codes, pixel values, and font stacks. Global tokens never change between themes.",
    examples: [
      { token: "--brand-orange", value: "#E84530" },
      { token: "--ui-gray-400", value: "#9B9488" },
      { token: "--status-green", value: "#0D9488" },
      { token: "--status-blue", value: "#5658F1" },
    ],
  },
  {
    name: "Semantic Tokens",
    selector: ":root { } + .dark { }",
    description:
      "Mapped tokens that reference global tokens and swap values between light and dark mode. These are what components should use, because they adapt automatically when the theme changes.",
    examples: [
      { token: "--background", value: "#FEFCF9 / #1C1618" },
      { token: "--primary", value: "#E84530 / #F05A3E" },
      { token: "--card", value: "#FFFFFF / #251E20" },
      { token: "--muted-foreground", value: "#5C5650 / #B0A89F" },
    ],
  },
  {
    name: "Tailwind Mappings",
    selector: "@theme inline { }",
    description:
      "Bridge between CSS custom properties and Tailwind utility classes. Each entry maps a CSS variable to a Tailwind-compatible name so you can use classes like bg-primary, text-muted-foreground, and border-border.",
    examples: [
      { token: "--color-primary", value: "var(--primary)" },
      { token: "--color-ui-orange", value: "var(--ui-orange)" },
      { token: "--color-background", value: "var(--background)" },
      { token: "--radius-lg", value: "var(--radius)" },
    ],
  },
];

const namingConventions = [
  { prefix: "--brand-*", layer: "Global", example: "--brand-orange, --brand-cream", purpose: "Immutable brand identity colors. These define the core Flint palette and never change per theme." },
  { prefix: "--ui-[color]-*", layer: "Global", example: "--ui-orange-500, --ui-red-100", purpose: "Functional UI color scales. Each color has 100 (light), hover, 500 (default), and 900 (dark) stops." },
  { prefix: "--ui-gray-*", layer: "Global", example: "--ui-gray-50 through --ui-gray-700", purpose: "Yellow-tinted gray scale in 8 steps for text, borders, and neutral elements." },
  { prefix: "--learning-*", layer: "Global", example: "--learning-blue, --learning-peach", purpose: "Soft pastels for subject-area categories in learning content." },
  { prefix: "--background, --card, etc.", layer: "Semantic", example: "--background, --card-foreground", purpose: "Theme-aware surface and text tokens. Swap automatically between light and dark." },
  { prefix: "--primary, --secondary", layer: "Semantic", example: "--primary, --destructive", purpose: "Theme-aware interactive tokens for actions, buttons, and status colors." },
  { prefix: "--sidebar-*", layer: "Semantic", example: "--sidebar, --sidebar-accent", purpose: "Dedicated sidebar tokens allowing the nav to maintain a distinct visual identity." },
  { prefix: "--radius-*", layer: "Tailwind", example: "--radius-sm, --radius-lg", purpose: "Border radius scale derived from the base --radius token (0.5rem)." },
  { prefix: "--font-*", layer: "CSS", example: "--font-display, --font-mono", purpose: "Font family stacks for display, body, and monospace typefaces." },
  { prefix: "--status-*", layer: "Global", example: "--status-green, --status-red", purpose: "Status tokens for data visualization and feedback (green, yellow, red, blue)." },
  { prefix: "--input-*", layer: "Semantic", example: "--input-border, --input-focus", purpose: "Form input tokens for border, background, and focus ring styling." },
  { prefix: "--z-index-*", layer: "Global", example: "--z-index-raised, --z-index-toast", purpose: "Z-index scale for layering (raised, app-backdrop, app-panel, toast)." },
];

/* ── Page ── */

export default function TokensPage() {
  return (
    <ShowcaseLayout>
      {/* Hero */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Foundations
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-3"
        >
          Tokens
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Design tokens are the single source of truth for naming and storing design
          decisions. They replace hard-coded values with meaningful names, making the
          system easier to maintain, theme, and scale.
        </p>
      </div>

      {/* What are tokens */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">What are design tokens?</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          A design token is a named value that represents a design decision. Instead of
          writing <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">#E84530</code> directly
          in your code, you reference <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">var(--primary)</code> or
          use the Tailwind class <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">text-primary</code>.
          This abstraction means you can update every primary button in the system by changing
          a single value, and theme switching happens automatically.
        </p>
      </section>

      {/* Token Layers */}
      <ShowcaseSection
        title="Token Architecture"
        description="Flint organizes tokens into three layers. Each layer builds on the previous one, creating a clear path from raw values to component usage."
      >
        <div className="space-y-8">
          {tokenLayers.map((layer) => (
            <div key={layer.name} className="space-y-3">
              <div className="flex items-baseline gap-3">
                <h3 className="text-sm font-semibold">{layer.name}</h3>
                <code className="text-[10px] text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded">
                  {layer.selector}
                </code>
              </div>
              <p className="text-xs text-muted-foreground">{layer.description}</p>
              <div className="bg-muted/50 rounded-md p-3 space-y-1">
                {layer.examples.map((ex) => (
                  <div key={ex.token} className="flex gap-2 font-mono text-xs">
                    <span className="text-foreground">{ex.token}:</span>
                    <span className="text-muted-foreground">{ex.value};</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Naming Conventions */}
      <ShowcaseSection
        title="Naming Conventions"
        description="Token names follow consistent prefixes that indicate their layer, scope, and purpose. This makes it easy to find the right token for any use case."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Prefix</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Layer</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Example</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {namingConventions.map((n) => (
                <tr key={n.prefix} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-mono text-xs font-medium">{n.prefix}</td>
                  <td className="py-2.5 pr-4 text-xs">{n.layer}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{n.example}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{n.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>

      {/* Theme Switching */}
      <ShowcaseSection
        title="Theme Switching"
        description="Flint supports light and dark themes using CSS class-based switching powered by next-themes."
      >
        <div className="space-y-4 text-sm">
          <p className="text-muted-foreground">
            Semantic tokens are defined twice: once in <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">:root</code> for
            light mode and once in <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">.dark</code> for
            dark mode. When the <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">dark</code> class
            is added to the HTML element, all semantic tokens automatically update to their dark values.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-md p-3 space-y-1">
              <p className="text-xs font-semibold mb-2">Light mode (:root)</p>
              <div className="font-mono text-xs space-y-0.5">
                <p>--background: <span className="text-muted-foreground">#FEFCF9</span></p>
                <p>--foreground: <span className="text-muted-foreground">#1A1210</span></p>
                <p>--card: <span className="text-muted-foreground">#FFFFFF</span></p>
              </div>
            </div>
            <div className="bg-muted/50 rounded-md p-3 space-y-1">
              <p className="text-xs font-semibold mb-2">Dark mode (.dark)</p>
              <div className="font-mono text-xs space-y-0.5">
                <p>--background: <span className="text-muted-foreground">#1C1618</span></p>
                <p>--foreground: <span className="text-muted-foreground">#F5F0EB</span></p>
                <p>--card: <span className="text-muted-foreground">#251E20</span></p>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Toggle the theme using the switch in the sidebar to see semantic tokens update live.
            Global tokens (brand, UI scales, gray, learning) remain unchanged across themes.
          </p>
        </div>
      </ShowcaseSection>

      {/* Using Tokens in Code */}
      <ShowcaseSection
        title="Using Tokens in Code"
        description="Tokens can be consumed in two ways depending on your context: CSS custom properties for stylesheets and inline styles, or Tailwind utility classes for component markup."
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">CSS Custom Properties</h3>
            <p className="text-xs text-muted-foreground mb-2">
              Use <code className="font-mono bg-muted px-1 py-0.5 rounded">var(--token-name)</code> in
              any CSS context: stylesheets, inline styles, or CSS-in-JS.
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs space-y-0.5">
              <p className="text-muted-foreground">/* In CSS */</p>
              <p>.card {"{"} background: <span className="text-foreground">var(--card)</span>; {"}"}</p>
              <p>.text {"{"} color: <span className="text-foreground">var(--foreground)</span>; {"}"}</p>
              <p>&nbsp;</p>
              <p className="text-muted-foreground">/* Inline style */</p>
              <p>style={"{"}{"{"} backgroundColor: &apos;var(--primary)&apos; {"}"}{"}"}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Tailwind Utility Classes</h3>
            <p className="text-xs text-muted-foreground mb-2">
              The <code className="font-mono bg-muted px-1 py-0.5 rounded">@theme inline</code> block
              maps CSS variables to Tailwind classes. Use standard Tailwind naming with
              our custom color names.
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs space-y-0.5">
              <p className="text-muted-foreground">{"// Semantic tokens"}</p>
              <p>className=&quot;<span className="text-foreground">bg-primary text-primary-foreground</span>&quot;</p>
              <p>className=&quot;<span className="text-foreground">bg-card border-border</span>&quot;</p>
              <p>&nbsp;</p>
              <p className="text-muted-foreground">{"// Global tokens"}</p>
              <p>className=&quot;<span className="text-foreground">bg-ui-gray-100 text-ui-gray-600</span>&quot;</p>
              <p>className=&quot;<span className="text-foreground">bg-brand-cream text-brand-brown</span>&quot;</p>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      {/* JavaScript Access */}
      <ShowcaseSection
        title="JavaScript Access"
        description="For programmatic use (charts, dynamic styles, theme utilities), tokens are exported as a TypeScript object."
      >
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Import from <code className="font-mono bg-muted px-1 py-0.5 rounded">@/lib/flint-tokens</code> to
            access all color values as a typed object. This is useful for charting libraries,
            canvas rendering, or any context where CSS variables aren&apos;t available.
          </p>
          <div className="bg-muted/50 rounded-md p-3 font-mono text-xs space-y-0.5">
            <p className="text-muted-foreground">{"// Import"}</p>
            <p>import {"{"} flintTokens {"}"} from &quot;@/lib/flint-tokens&quot;;</p>
            <p>&nbsp;</p>
            <p className="text-muted-foreground">{"// Usage"}</p>
            <p>flintTokens.colors.brand.orange  <span className="text-muted-foreground">// &quot;#E84530&quot;</span></p>
            <p>flintTokens.colors.ui.gray[400]  <span className="text-muted-foreground">// &quot;#9B9488&quot;</span></p>
            <p>flintTokens.colors.status.green  <span className="text-muted-foreground">// &quot;#0D9488&quot;</span></p>
          </div>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
