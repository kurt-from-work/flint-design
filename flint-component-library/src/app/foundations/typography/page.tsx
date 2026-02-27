"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";

/* ── Data ── */

const fontFamilies = [
  {
    name: "Greeting",
    font: "GT Super Display",
    fallback: "Libre Baskerville",
    cssVar: "--font-display",
    specimen: "Welcome back, Sarah",
    description:
      "A warm serif reserved for the greeting hero text only — the \"Welcome back, Sarah\" moment on the dashboard. GT Super Display is self-hosted via @font-face at weights 400, 500, and 700. Libre Baskerville (Google Fonts) serves as the web-safe fallback. Do NOT use for page headings, section titles, or any other UI text.",
    usage: "Dashboard greeting hero text only. All other headings use Inter.",
  },
  {
    name: "Body",
    font: "Inter",
    cssVar: "--font-body (default sans-serif)",
    specimen: "The quick brown fox jumps over the lazy dog",
    description:
      "A clean, highly legible sans-serif optimized for screen reading at small sizes. Inter is used for all body text, labels, descriptions, and UI controls. Its open apertures and neutral character ensure readability across devices and screen densities.",
    usage: "Body text, form labels, button text, navigation items, descriptions",
  },
  {
    name: "Mono",
    font: "Geist Mono",
    cssVar: "--font-mono",
    specimen: "const flint = { warm: true };",
    description:
      "A modern monospace typeface for code snippets, technical content, and token references. Geist Mono pairs well with Inter at matching sizes and provides clear differentiation between code and prose.",
    usage: "Code blocks, token names, technical values, keyboard shortcuts",
  },
];

const typeScale = [
  { style: "Display", font: "Body", size: "3rem (48px)", weight: "700", lineHeight: "1.1", usage: "Hero moments, empty states, onboarding screens. Rarely used." },
  { style: "Heading 1", font: "Body", size: "2.25rem (36px)", weight: "700", lineHeight: "1.2", usage: "Page titles, primary headings" },
  { style: "Heading 2", font: "Body", size: "1.875rem (30px)", weight: "600", lineHeight: "1.3", usage: "Section headings" },
  { style: "Heading 3", font: "Body", size: "1.5rem (24px)", weight: "600", lineHeight: "1.4", usage: "Subsection headings" },
  { style: "Heading 4", font: "Body", size: "1.25rem (20px)", weight: "500", lineHeight: "1.5", usage: "Small headings, group labels, card titles" },
  { style: "Body Large", font: "Body", size: "1.125rem (18px)", weight: "400", lineHeight: "1.6", usage: "Lead paragraphs, descriptions" },
  { style: "Body", font: "Body", size: "1rem (16px)", weight: "400", lineHeight: "1.5", usage: "Default body text, paragraphs" },
  { style: "Body Small", font: "Body", size: "0.875rem (14px)", weight: "400", lineHeight: "1.5", usage: "Secondary text, captions, form labels" },
  { style: "Caption", font: "Body", size: "0.75rem (12px)", weight: "400", lineHeight: "1.4", usage: "Metadata, timestamps, helper text" },
  { style: "Overline", font: "Body", size: "0.625rem (10px)", weight: "600", lineHeight: "1.5", usage: "Section labels, breadcrumb prefixes, all-caps labels" },
];

/* ── Page ── */

export default function TypographyPage() {
  return (
    <ShowcaseLayout>
      {/* Hero */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Foundations
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Typography
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Typography in Flint uses a three-font system: a warm serif for display,
          a clean sans-serif for body, and a modern monospace for code. Together they
          create clear hierarchy while maintaining the approachable, education-focused
          personality of the brand.
        </p>
      </div>

      {/* Font Families */}
      <ShowcaseSection
        title="Font Families"
        description="Flint uses three font families, each serving a distinct role in the interface. The display font carries brand personality, the body font ensures readability, and the mono font differentiates technical content."
      >
        <div className="space-y-8">
          {fontFamilies.map((f) => (
            <div key={f.name} className="space-y-3">
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="text-sm font-semibold">{f.name}</h3>
                <span className="text-sm text-muted-foreground">
                  {f.font}
                  {"fallback" in f && (f as { fallback: string }).fallback && (
                    <span className="text-xs text-muted-foreground/60">
                      {" "}/ {(f as { fallback: string }).fallback}
                    </span>
                  )}
                </span>
                <span className="text-xs text-muted-foreground font-mono">{f.cssVar}</span>
              </div>
              <div
                className="text-2xl py-3 border-b border-border/50"
                style={{
                  fontFamily: f.name === "Greeting"
                    ? "var(--font-display)"
                    : f.name === "Mono"
                    ? "var(--font-mono, monospace)"
                    : "inherit",
                }}
              >
                {f.specimen}
              </div>
              <p className="text-xs text-muted-foreground">{f.description}</p>
              <p className="text-xs">
                <span className="font-medium">Use for: </span>
                <span className="text-muted-foreground">{f.usage}</span>
              </p>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Type Scale */}
      <ShowcaseSection
        title="Type Scale"
        description="The type scale defines standardized text styles across the interface. Each style specifies a font family, size, weight, and line height to maintain consistent hierarchy."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Style</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Font</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Size</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Weight</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Line Height</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Usage</th>
              </tr>
            </thead>
            <tbody>
              {typeScale.map((t) => (
                <tr key={t.style} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-medium text-xs">{t.style}</td>
                  <td className="py-2.5 pr-4 text-xs text-muted-foreground">{t.font}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.size}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.weight}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.lineHeight}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{t.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>

      {/* Live Specimens */}
      <ShowcaseSection
        title="Heading Preview"
        description="Live rendering of each heading level. All headings use Inter (the body font). GT Super is reserved for the dashboard greeting only."
      >
        <div className="space-y-4">
          <div className="rounded-md border border-dashed border-primary/30 bg-primary/5 p-4 mb-2">
            <p className="text-[10px] text-primary font-mono mb-1">greeting &middot; GT Super Display &middot; special use only</p>
            <h1 className="text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              Welcome back, Sarah
            </h1>
            <p className="text-[10px] text-muted-foreground mt-1">↑ The only place GT Super should appear in the app</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">h1 &middot; Inter &middot; 2.25rem &middot; bold</p>
            <h1 className="text-4xl font-bold">
              Activities
            </h1>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">h2 &middot; Inter &middot; 1.875rem &middot; semibold</p>
            <h2 className="text-3xl font-semibold">
              Section Heading
            </h2>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">h3 &middot; Body &middot; 1.5rem</p>
            <h3 className="text-2xl font-semibold">Subsection Title</h3>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">h4 &middot; Body &middot; 1.25rem</p>
            <h4 className="text-xl font-semibold">Card Title</h4>
          </div>
          <div className="pt-2 border-t border-border/50">
            <p className="text-[10px] text-muted-foreground font-mono mb-1">body &middot; 1rem</p>
            <p className="text-base">
              This is standard body text used throughout the interface for paragraphs,
              descriptions, and general content. It uses Inter at 16px for comfortable
              reading at any screen distance.
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">small &middot; 0.875rem</p>
            <p className="text-sm text-muted-foreground">
              Secondary text for captions, form labels, and supporting content.
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-mono mb-1">caption &middot; 0.75rem</p>
            <p className="text-xs text-muted-foreground">
              Metadata, timestamps, and fine print at the smallest readable size.
            </p>
          </div>
        </div>
      </ShowcaseSection>

      {/* Font Weight */}
      <ShowcaseSection
        title="Font Weight"
        description="Flint uses four font weights to create hierarchy within text and navigation."
      >
        <div className="space-y-4">
          <div className="flex items-baseline gap-4">
            <span className="text-lg font-normal">Regular (400)</span>
            <span className="text-xs text-muted-foreground">Body text, descriptions, labels</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-lg font-medium">Medium (500)</span>
            <span className="text-xs text-muted-foreground">Navigation items (default state), emphasized body text</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-lg font-semibold">Semibold (600)</span>
            <span className="text-xs text-muted-foreground">Headings (h2-h4), button labels, table headers, active navigation items</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-lg font-bold">Bold (700)</span>
            <span className="text-xs text-muted-foreground">Page titles (h1), hero headings, strong emphasis</span>
          </div>
        </div>
      </ShowcaseSection>

      {/* Usage Guidelines */}
      <ShowcaseSection
        title="Usage Guidelines"
        description="Best practices for applying typography consistently across the interface."
      >
        <div className="space-y-4 text-sm">
          <div className="rounded-md border border-primary/30 bg-primary/5 px-4 py-3">
            <h3 className="font-semibold mb-1">⚠️ GT Super is greeting-only</h3>
            <p className="text-muted-foreground">
              GT Super Display is reserved exclusively for the dashboard greeting hero text
              (e.g. &quot;Welcome back, Sarah&quot;). <strong>All page headings, section titles, and UI text use Inter.</strong>
              {" "}This is a v2 change — older code may still use GT Super on h1/h2 elements. Replace it with Inter.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Maintain heading hierarchy</h3>
            <p className="text-muted-foreground">
              Always use heading levels in order (h1 &rarr; h2 &rarr; h3). Skipping levels
              breaks screen reader navigation and weakens visual hierarchy. Each page should
              have exactly one h1.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Monospace for technical content</h3>
            <p className="text-muted-foreground">
              Use Geist Mono exclusively for code snippets, token names, keyboard shortcuts,
              and technical values. Never use monospace for regular UI text or headings.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Size and contrast</h3>
            <p className="text-muted-foreground">
              Body text should never go below 12px (0.75rem). For secondary text,
              reduce opacity or use <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">text-muted-foreground</code> rather
              than decreasing font size below the minimum.
            </p>
          </div>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
