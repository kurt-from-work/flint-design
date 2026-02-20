"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";

/* ── Data ── */

const spacingScale = [
  { step: "0.5", px: 2,  css: "--spacing(0.5)", tailwind: "p-0.5, gap-0.5",       usage: "Hairline adjustments, icon offsets" },
  { step: "1",   px: 4,  css: "--spacing(1)",   tailwind: "p-1, gap-1",            usage: "Tight/compact spacing, inline code padding" },
  { step: "1.5", px: 6,  css: "--spacing(1.5)", tailwind: "p-1.5, gap-1.5",        usage: "Between compact elements, badge padding" },
  { step: "2",   px: 8,  css: "--spacing(2)",   tailwind: "p-2, gap-2",            usage: "Small components, sidebar items, compact controls" },
  { step: "2.5", px: 10, css: "--spacing(2.5)", tailwind: "p-2.5, gap-2.5",        usage: "Navigation items, sidebar nav gaps" },
  { step: "3",   px: 12, css: "--spacing(3)",   tailwind: "p-3, gap-3, px-3",      usage: "Inputs, buttons, menu items, dropdown padding" },
  { step: "4",   px: 16, css: "--spacing(4)",   tailwind: "p-4, gap-4",            usage: "Cards, sections, standard spacing — most common" },
  { step: "5",   px: 20, css: "--spacing(5)",   tailwind: "p-5, gap-5",            usage: "Card content areas, medium containers" },
  { step: "6",   px: 24, css: "--spacing(6)",   tailwind: "p-6, gap-6",            usage: "Page-level spacing, large sections, card outer padding" },
  { step: "8",   px: 32, css: "--spacing(8)",   tailwind: "p-8",                   usage: "Large container padding, desktop content areas" },
  { step: "10",  px: 40, css: "--spacing(10)",  tailwind: "p-10, mb-10",           usage: "Major section separation, spacious layouts" },
  { step: "12",  px: 48, css: "--spacing(12)",  tailwind: "p-12",                  usage: "Hero sections, onboarding panels" },
  { step: "16",  px: 64, css: "--spacing(16)",  tailwind: "p-16",                  usage: "Maximum internal spacing, full-page layouts" },
];

const componentPatterns = [
  {
    name: "Button Sizes",
    description: "Height and horizontal padding scale together across button variants.",
    patterns: [
      { variant: "Extra Small", classes: "h-6 px-2",      note: "24 × 8px" },
      { variant: "Small",       classes: "h-8 px-3",      note: "32 × 12px" },
      { variant: "Default",     classes: "h-9 px-4 py-2", note: "36 × 16px" },
      { variant: "Large",       classes: "h-10 px-6",     note: "40 × 24px" },
    ],
  },
  {
    name: "Card Internals",
    description: "Cards use consistent outer and inner spacing with tighter header gaps.",
    patterns: [
      { variant: "Outer padding",   classes: "p-6",   note: "24px all sides" },
      { variant: "Content gap",     classes: "gap-6",  note: "24px between sections" },
      { variant: "Header gap",      classes: "gap-2",  note: "8px title → subtitle" },
      { variant: "Actions spacing", classes: "gap-2",  note: "8px between buttons" },
    ],
  },
  {
    name: "Input Fields",
    description: "Form inputs use a fixed height with horizontal padding for text alignment.",
    patterns: [
      { variant: "Default input", classes: "h-9 px-3 py-1", note: "36px tall, 12px horizontal" },
      { variant: "Textarea",     classes: "px-3 py-2",      note: "12px horizontal, 8px vertical" },
    ],
  },
  {
    name: "Sidebar Navigation",
    description: "Navigation items use compact padding with icon-label gaps.",
    patterns: [
      { variant: "Nav item",        classes: "px-3 py-2 gap-2.5", note: "12 × 8px, 10px icon gap" },
      { variant: "Section label",   classes: "px-3 py-1.5",       note: "12 × 6px" },
      { variant: "Sidebar padding", classes: "px-2 pb-4",         note: "8px sides, 16px bottom" },
    ],
  },
  {
    name: "Page Layout",
    description: "Content area padding adapts with responsive breakpoints.",
    patterns: [
      { variant: "Mobile",     classes: "px-4 py-6",           note: "16 × 24px" },
      { variant: "Tablet",     classes: "sm:px-6 sm:py-8",     note: "24 × 32px" },
      { variant: "Desktop",    classes: "md:p-8",               note: "32px all sides" },
      { variant: "Constraint", classes: "max-w-5xl mx-auto",   note: "1024px max, centered" },
    ],
  },
];

const responsivePatterns = [
  {
    property: "Content padding",
    base: "px-4 py-6",
    sm: "sm:px-6 sm:py-8",
    md: "md:p-8",
    description: "Page content areas expand padding at wider viewports.",
  },
  {
    property: "Grid gaps",
    base: "gap-3",
    sm: "sm:gap-4",
    md: "md:gap-6",
    description: "Grid layouts use tighter gaps on mobile, relaxing at desktop.",
  },
  {
    property: "Grid columns",
    base: "grid-cols-1",
    sm: "sm:grid-cols-2",
    md: "lg:grid-cols-3",
    description: "Column count increases with width; gaps stay proportional.",
  },
];

const layoutConstants = [
  { name: "Sidebar (desktop)",       value: "w-60",         computed: "240px",  note: "Fixed-width desktop navigation sidebar" },
  { name: "Sidebar (mobile drawer)", value: "w-64",         computed: "256px",  note: "Mobile drawer sidebar width" },
  { name: "Content max-width",       value: "max-w-5xl",    computed: "1024px", note: "Main content area maximum width" },
  { name: "Section spacing",         value: "mb-10",        computed: "40px",   note: "Between major page sections" },
  { name: "Showcase card padding",   value: "p-4 sm:p-6",  computed: "16–24px", note: "ShowcaseSection internal padding" },
];

/* ── Page ── */

export default function SpacingPage() {
  return (
    <ShowcaseLayout>
      {/* Hero */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Foundations
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Spacing
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Flint uses Tailwind CSS v4&apos;s default spacing scale built on a 4px base grid.
          Rather than defining custom spacing tokens, the system achieves consistency
          through disciplined use of the standard scale — keeping spacing predictable
          and easy to maintain.
        </p>
      </div>

      {/* The 4px Grid */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">The 4px base grid</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          Every spacing value in the system is a multiple of 4px (with 2px and 6px
          half-steps for fine adjustments). This grid creates a visual rhythm that keeps
          elements aligned and proportional across the entire interface.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center mb-3">
              <span className="text-primary font-mono text-sm font-bold">4</span>
            </div>
            <h3 className="text-sm font-semibold mb-1">4px base unit</h3>
            <p className="text-xs text-muted-foreground">
              All spacing derives from multiples of 4px. This creates
              consistent vertical and horizontal rhythm that scales proportionally
              across components.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center mb-3">
              <span className="text-primary font-mono text-sm font-bold">v4</span>
            </div>
            <h3 className="text-sm font-semibold mb-1">Tailwind v4 integration</h3>
            <p className="text-xs text-muted-foreground">
              Tailwind CSS v4 exposes a{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">--spacing()</code>{" "}
              CSS function for programmatic spacing access in
              calculations and custom properties.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center mb-3">
              <span className="text-primary text-sm">✓</span>
            </div>
            <h3 className="text-sm font-semibold mb-1">No custom tokens</h3>
            <p className="text-xs text-muted-foreground">
              Flint deliberately uses Tailwind&apos;s built-in scale rather than
              defining custom spacing tokens. Fewer abstractions means less overhead
              and faster onboarding.
            </p>
          </div>
        </div>
      </section>

      {/* Spacing Scale */}
      <ShowcaseSection
        title="Spacing Scale"
        description="The complete spacing scale from 2px to 64px. Each step is a multiple of 4px (with half-steps for fine adjustments). The step number maps directly to the Tailwind utility."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Step</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Pixels</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">CSS Function</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Tailwind Classes</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Common Usage</th>
              </tr>
            </thead>
            <tbody>
              {spacingScale.map((t) => (
                <tr
                  key={t.step}
                  className={`border-b border-border/50 ${t.step === "4" ? "bg-primary/5" : ""}`}
                >
                  <td className="py-2.5 pr-4 font-mono text-xs font-medium">
                    {t.step}
                    {t.step === "4" && (
                      <span className="ml-1.5 text-[9px] font-sans text-primary font-semibold">★</span>
                    )}
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.px}px</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.css}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.tailwind}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{t.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          <span className="text-primary">★</span> Step 4 (16px) is the most common spacing
          value in the Flint system — use it as your default starting point.
        </p>
      </ShowcaseSection>

      {/* Visual Scale */}
      <ShowcaseSection
        title="Visual Scale"
        description="Proportional visualization of each spacing step. Bar width represents the actual pixel value."
      >
        <div className="space-y-1.5">
          {spacingScale.map((t) => (
            <div key={t.step} className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground w-8 text-right shrink-0">
                {t.step}
              </span>
              <div
                className={`h-3 rounded-sm ${t.step === "4" ? "bg-primary" : "bg-primary/60"}`}
                style={{ width: `${t.px}px`, minWidth: "2px" }}
              />
              <span className="font-mono text-[10px] text-muted-foreground">
                {t.px}px
              </span>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Common Patterns */}
      <ShowcaseSection
        title="Common Patterns"
        description="How spacing is applied in practice across Flint components. These patterns establish consistent rhythm within the interface."
      >
        <div className="space-y-6">
          {componentPatterns.map((pattern, idx) => (
            <div key={pattern.name}>
              {idx > 0 && <div className="border-t border-border/50 mb-6" />}
              <h3 className="text-sm font-semibold mb-1">{pattern.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{pattern.description}</p>
              <div className="bg-muted/50 rounded-md p-3 overflow-x-auto">
                <table className="w-full text-xs">
                  <tbody>
                    {pattern.patterns.map((p) => (
                      <tr key={p.variant}>
                        <td className="py-1 pr-4 font-medium w-32">{p.variant}</td>
                        <td className="py-1 pr-4 font-mono text-muted-foreground">{p.classes}</td>
                        <td className="py-1 text-muted-foreground">{p.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Responsive Spacing */}
      <ShowcaseSection
        title="Responsive Spacing"
        description="Spacing adapts across breakpoints using Tailwind's responsive prefixes. Mobile-first values increase at wider viewports."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Property</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Base</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">sm:</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">md: / lg:</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Description</th>
              </tr>
            </thead>
            <tbody>
              {responsivePatterns.map((r) => (
                <tr key={r.property} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 text-xs font-medium">{r.property}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{r.base}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{r.sm}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{r.md}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <p className="text-xs text-muted-foreground mb-2">Real example from the showcase layout:</p>
          <div className="bg-muted/50 rounded-md p-3">
            <code className="font-mono text-xs text-muted-foreground">
              &lt;main className=&quot;max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8 md:p-8&quot;&gt;
            </code>
          </div>
        </div>
      </ShowcaseSection>

      {/* Layout Constants */}
      <ShowcaseSection
        title="Layout Constants"
        description="Fixed dimensions for structural layout elements. These values are consistent across the application and do not change with content."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Element</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Tailwind</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Computed</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Note</th>
              </tr>
            </thead>
            <tbody>
              {layoutConstants.map((c) => (
                <tr key={c.name} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 text-xs font-medium">{c.name}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{c.value}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{c.computed}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>

      {/* Using Spacing in Code */}
      <ShowcaseSection
        title="Using Spacing in Code"
        description="Spacing can be applied through Tailwind utility classes (preferred) or the CSS --spacing() function when programmatic access is needed."
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold mb-1">Tailwind utility classes</h3>
            <p className="text-xs text-muted-foreground mb-3">
              The preferred way to apply spacing. Utility classes are type-safe, tree-shakeable, and self-documenting.
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs text-muted-foreground space-y-1 overflow-x-auto">
              <p><span className="text-foreground/50">{"// Padding"}</span></p>
              <p>className=&quot;p-4&quot;              <span className="text-foreground/50">{"// 16px all sides"}</span></p>
              <p>className=&quot;px-3 py-2&quot;        <span className="text-foreground/50">{"// 12px horizontal, 8px vertical"}</span></p>
              <p className="mt-2"><span className="text-foreground/50">{"// Gap (flex/grid)"}</span></p>
              <p>className=&quot;gap-4&quot;            <span className="text-foreground/50">{"// 16px between children"}</span></p>
              <p>className=&quot;gap-x-6 gap-y-2&quot;  <span className="text-foreground/50">{"// different x/y gaps"}</span></p>
              <p className="mt-2"><span className="text-foreground/50">{"// Margin"}</span></p>
              <p>className=&quot;mb-10&quot;            <span className="text-foreground/50">{"// 40px bottom margin"}</span></p>
              <p>className=&quot;mx-auto&quot;          <span className="text-foreground/50">{"// auto horizontal centering"}</span></p>
              <p className="mt-2"><span className="text-foreground/50">{"// Size (width/height)"}</span></p>
              <p>className=&quot;h-9&quot;              <span className="text-foreground/50">{"// 36px height (inputs, buttons)"}</span></p>
              <p>className=&quot;w-60&quot;             <span className="text-foreground/50">{"// 240px width (sidebar)"}</span></p>
            </div>
          </div>

          <div className="border-t border-border/50 pt-6">
            <h3 className="text-sm font-semibold mb-1">CSS --spacing() function</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Tailwind v4 exposes a <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">--spacing()</code> CSS
              function for use in calculations and custom properties.
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs text-muted-foreground space-y-1 overflow-x-auto">
              <p><span className="text-foreground/50">{"/* Tailwind v4 CSS spacing function */"}</span></p>
              <p>width: calc(var(--sidebar-width) + --spacing(4));  <span className="text-foreground/50">{"/* + 16px */"}</span></p>
              <p>gap: --spacing(2);                                  <span className="text-foreground/50">{"/* 8px */"}</span></p>
              <p>padding: --spacing(3) --spacing(4);                <span className="text-foreground/50">{"/* 12px 16px */"}</span></p>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      {/* Usage Guidelines */}
      <ShowcaseSection
        title="Usage Guidelines"
        description="Best practices for applying spacing consistently across the interface."
      >
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-semibold mb-1">Stick to the scale</h3>
            <p className="text-muted-foreground">
              Never use arbitrary pixel values. If the scale doesn&apos;t have the
              exact value you need, the closest step is almost always sufficient.
              Arbitrary values fragment the spacing system and make layouts harder
              to maintain.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Default to 16px (step 4)</h3>
            <p className="text-muted-foreground">
              When unsure, start with step 4 (16px). It is the most common spacing
              value in the Flint system and works for most card interiors, section
              gaps, and general content areas.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Increase density for compact UI</h3>
            <p className="text-muted-foreground">
              Sidebar navigation, toolbars, and dense tables should use steps 1–3
              (4–12px). Compact components feel tighter but remain readable and
              interactive.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Responsive padding, consistent gaps</h3>
            <p className="text-muted-foreground">
              Page-level padding should increase with viewport width (e.g., px-4 →
              sm:px-6 → md:p-8). Internal gaps within components generally stay
              fixed — they don&apos;t need to grow with the screen.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Use proximity to show relationships</h3>
            <p className="text-muted-foreground">
              Elements that are conceptually related should share the same gap.
              Unrelated groups should have more space between them. This is the
              Gestalt proximity principle — spacing communicates structure.
            </p>
          </div>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
