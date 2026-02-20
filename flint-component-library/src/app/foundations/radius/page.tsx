"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";

/* ── Data ── */

const radiusTokens = [
  { token: "sm", cssVar: "--radius-sm", value: "calc(var(--radius) - 4px)", computed: "4px", usage: "Small UI elements: badges, chips, tags, inline code blocks" },
  { token: "md", cssVar: "--radius-md", value: "calc(var(--radius) - 2px)", computed: "6px", usage: "Buttons, input fields, select triggers, tooltips" },
  { token: "lg", cssVar: "--radius-lg", value: "var(--radius)", computed: "8px", usage: "Cards, dialogs, dropdown menus, medium containers" },
  { token: "xl", cssVar: "--radius-xl", value: "calc(var(--radius) + 4px)", computed: "12px", usage: "Large containers, modals, feature cards, popovers" },
  { token: "2xl", cssVar: "--radius-2xl", value: "calc(var(--radius) + 8px)", computed: "16px", usage: "Hero cards, onboarding panels, full-width feature sections" },
];

const borderTokens = [
  { token: "--border", lightValue: "rgba(30, 10, 10, 0.1)", darkValue: "rgba(255, 255, 255, 0.1)", usage: "Default border for cards, dividers, separators, and section boundaries" },
  { token: "--input-border", lightValue: "var(--dark-cream) #EADECD", darkValue: "rgba(255, 255, 255, 0.15)", usage: "Form input borders, select triggers, and interactive field outlines" },
  { token: "--sidebar-border", lightValue: "transparent", darkValue: "rgba(255, 255, 255, 0.1)", usage: "Sidebar navigation edge and dividers" },
];

/* ── Page ── */

export default function RadiusPage() {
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
          Border & Radius
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Borders and radius tokens define the shape language of Flint. Consistent
          corner rounding creates visual cohesion across components, while border
          tokens control the subtle lines that separate and organize content.
        </p>
      </div>

      {/* Base Radius */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Base radius</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          All radius values derive from a single base token: <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">--radius: 0.5rem</code> (8px).
          Each step in the scale adds or subtracts from this base, ensuring proportional
          rounding across all component sizes. Changing the base value will update every
          radius in the system.
        </p>
      </section>

      {/* Radius Tokens */}
      <ShowcaseSection
        title="Radius Tokens"
        description="Five radius tokens provide a scale from tight corners for small elements to generous rounding for large containers."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Token</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">CSS Variable</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Value</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Computed</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Usage</th>
              </tr>
            </thead>
            <tbody>
              {radiusTokens.map((t) => (
                <tr key={t.token} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-mono text-xs font-medium">{t.token}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.cssVar}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.value}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.computed}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{t.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>

      {/* Visual Demo */}
      <ShowcaseSection
        title="Radius Preview"
        description="Visual comparison of each radius token applied to identically sized elements."
      >
        <div className="flex flex-wrap gap-6">
          {radiusTokens.map((t) => (
            <div key={t.token} className="text-center">
              <div
                className="h-20 w-20 bg-primary mb-2"
                style={{ borderRadius: t.computed }}
              />
              <p className="text-xs font-mono text-muted-foreground">{t.token}</p>
              <p className="text-[10px] text-muted-foreground">{t.computed}</p>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Border Tokens */}
      <ShowcaseSection
        title="Border Tokens"
        description="Border color tokens use semi-transparent values to adapt naturally across different backgrounds. In light mode they use a dark brown tint; in dark mode they use a white tint."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Token</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Light Mode</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Dark Mode</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Usage</th>
              </tr>
            </thead>
            <tbody>
              {borderTokens.map((t) => (
                <tr key={t.token} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-mono text-xs font-medium">{t.token}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.lightValue}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.darkValue}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{t.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>

      {/* Border Width */}
      <ShowcaseSection
        title="Border Width"
        description="Flint uses a single 1px border width for all standard borders. This ensures visual consistency and prevents competing line weights."
      >
        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-4">
            <div className="h-16 w-full rounded-lg border border-border flex items-center justify-center text-xs text-muted-foreground">
              1px border (default)
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Focus rings use a 2px <code className="font-mono bg-muted px-1 py-0.5 rounded">--ring</code> token
            applied as a box-shadow rather than a border, so they don&apos;t affect layout. The ring color
            matches <code className="font-mono bg-muted px-1 py-0.5 rounded">--primary</code> to
            maintain visual connection with interactive elements.
          </p>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
