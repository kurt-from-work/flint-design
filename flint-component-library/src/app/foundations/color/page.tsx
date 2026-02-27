"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { IconBraces } from "@tabler/icons-react";

/* ── Data ── */

const brandColors = [
  { name: "Brand Orange", var: "brand-orange", hex: "#E84530" },
  { name: "Brand Cream", var: "brand-cream", hex: "#FFF8F0" },
  { name: "Brand White", var: "brand-white", hex: "#FFFFFF" },
  { name: "Brand Dark", var: "brand-dark", hex: "#160D0E" },
];

const uiOrange = [
  { name: "Orange 100", var: "ui-orange-100", hex: "#FBDABB" },
  { name: "Orange Hover", var: "ui-orange-hover", hex: "#E84530" },
  { name: "Orange 500", var: "ui-orange", hex: "#D4431A" },
  { name: "Orange 900", var: "ui-orange-900", hex: "#7C2D12" },
];

const uiCream = [
  { name: "Pale Cream", var: "brand-pale-cream", hex: "#FFFAF5" },
  { name: "Cream", var: "brand-cream", hex: "#FFF8F0" },
  { name: "Warm Cream", var: "warm-cream", hex: "#FFF0E0" },
  { name: "Dark Cream", var: "dark-cream", hex: "#E6BE9F" },
];

const uiBrown = [
  { name: "Muted Brown", var: "brand-brown", hex: "#5A5347" },
  { name: "Dark Hover", var: "brand-dark-hover", hex: "#4A2426" },
  { name: "Deep Brown", var: "brand-deep-brown", hex: "#24100F" },
  { name: "Dark Accent", var: "dark-accent", hex: "#1E0A0A" },
];

const uiGray = [
  { name: "Gray 50", var: "ui-gray-50", hex: "#FAF8F5" },
  { name: "Gray 100", var: "ui-gray-100", hex: "#F1ECE6" },
  { name: "Gray 200", var: "ui-gray-200", hex: "#DFD9D1" },
  { name: "Gray 300", var: "ui-gray-300", hex: "#C0B9AE" },
  { name: "Gray 400", var: "ui-gray-400", hex: "#9B9488" },
  { name: "Gray 500", var: "ui-gray-500", hex: "#756F63" },
  { name: "Gray 600", var: "ui-gray-600", hex: "#524C42" },
  { name: "Gray 700", var: "ui-gray-700", hex: "#342F28" },
];

const uiRed = [
  { name: "Red 100", var: "ui-red-100", hex: "#FECDD3" },
  { name: "Red Hover", var: "ui-red-hover", hex: "#E11D48" },
  { name: "Red 500", var: "ui-red", hex: "#BE123C" },
  { name: "Red 900", var: "ui-red-900", hex: "#881337" },
];

const uiBlue = [
  { name: "Indigo 100", var: "ui-blue-100", hex: "#E0E0FC" },
  { name: "Indigo Hover", var: "ui-blue-hover", hex: "#8384F5" },
  { name: "Indigo 500", var: "ui-blue", hex: "#5658F1" },
  { name: "Indigo 900", var: "ui-blue-900", hex: "#3638C1" },
];

const uiGreen = [
  { name: "Green 100", var: "ui-green-100", hex: "#D1FAE5" },
  { name: "Green Hover", var: "ui-green-hover", hex: "#10B981" },
  { name: "Green 500", var: "ui-green", hex: "#047857" },
  { name: "Green 900", var: "ui-green-900", hex: "#016450" },
];

const learningPastels = [
  { name: "Pink", var: "learning-peach", hex: "#F9D5E5", usage: "Warm highlight for creative and arts-related content" },
  { name: "Mint", var: "learning-blue", hex: "#E0F7F7", usage: "STEM and science subject indicators" },
  { name: "Sage", var: "learning-green", hex: "#DCEDC8", usage: "Nature, environment, and health topics" },
  { name: "Rose", var: "learning-mauve", hex: "#F2B8D6", usage: "Humanities, social studies, and literature" },
  { name: "Lavender", var: "learning-lavender", hex: "#E8EEFF", usage: "Language arts, writing, and communication" },
  { name: "Teal Tint", var: "learning-buttercup", hex: "#D4F5F5", usage: "Mathematics, logic, and problem-solving" },
];

const statusColors = [
  {
    name: "Green",
    var: "status-green",
    light: "#0D9488",
    dark: "#2DD4BF",
    usage: "Success, completion, positive scores, and passing grades.",
  },
  {
    name: "Yellow",
    var: "status-yellow",
    light: "#D97706",
    dark: "#FBBF24",
    usage: "Warnings, in-progress states, and needs-attention indicators.",
  },
  {
    name: "Red",
    var: "status-red",
    light: "#BE123C",
    dark: "#FB7185",
    usage: "Errors, failing grades, overdue items, and critical alerts.",
  },
  {
    name: "Blue",
    var: "status-blue",
    light: "#5658F1",
    dark: "#8384F5",
    usage: "Informational states, links, help indicators, and neutral status.",
  },
];

const semanticTokens = [
  { name: "Background", var: "background", fg: "foreground" },
  { name: "Card", var: "card", fg: "card-foreground" },
  { name: "Popover", var: "popover", fg: "popover-foreground" },
  { name: "Primary", var: "primary", fg: "primary-foreground" },
  { name: "Secondary", var: "secondary", fg: "secondary-foreground" },
  { name: "Muted", var: "muted", fg: "muted-foreground" },
  { name: "Accent", var: "accent", fg: "accent-foreground" },
  { name: "Destructive", var: "destructive", fg: "destructive-foreground" },
];

const sidebarColors = [
  { name: "Sidebar", var: "sidebar", fg: "sidebar-foreground" },
  { name: "Sidebar Primary", var: "sidebar-primary", fg: "sidebar-primary-foreground" },
  { name: "Sidebar Accent", var: "sidebar-accent", fg: "sidebar-accent-foreground" },
];

const themePairings = [
  {
    token: "background",
    light: { label: "Warm White", hex: "#FEFCF9", var: "" },
    dark: { label: "Dark Base", hex: "#1C1618", var: "" },
  },
  {
    token: "foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "card",
    light: { label: "White", hex: "#FFFFFF", var: "" },
    dark: { label: "Dark Card", hex: "#251E20", var: "" },
  },
  {
    token: "card-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "popover",
    light: { label: "White", hex: "#FFFFFF", var: "" },
    dark: { label: "Dark Card", hex: "#251E20", var: "" },
  },
  {
    token: "popover-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "primary",
    light: { label: "Orange", hex: "#E84530", var: "" },
    dark: { label: "Orange Light", hex: "#F05A3E", var: "" },
  },
  {
    token: "primary-foreground",
    light: { label: "White", hex: "#FFFFFF", var: "" },
    dark: { label: "White", hex: "#FFFFFF", var: "" },
  },
  {
    token: "secondary",
    light: { label: "Warm Fill", hex: "#F4F1ED", var: "" },
    dark: { label: "Dark Fill", hex: "#2E2528", var: "" },
  },
  {
    token: "secondary-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "muted",
    light: { label: "Warm Fill", hex: "#F4F1ED", var: "" },
    dark: { label: "Dark Fill", hex: "#2E2528", var: "" },
  },
  {
    token: "muted-foreground",
    light: { label: "Muted Text", hex: "#5C5650", var: "" },
    dark: { label: "Muted Text", hex: "#B0A89F", var: "" },
  },
  {
    token: "accent",
    light: { label: "Warm Fill", hex: "#F4F1ED", var: "" },
    dark: { label: "Dark Fill", hex: "#2E2528", var: "" },
  },
  {
    token: "accent-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "destructive",
    light: { label: "Red", hex: "#BE123C", var: "" },
    dark: { label: "Red Light", hex: "#E11D48", var: "" },
  },
  {
    token: "border",
    light: { label: "Warm Border", hex: "rgba(54,52,46,0.10)", var: "" },
    dark: { label: "Dark Border", hex: "rgba(255,245,235,0.08)", var: "" },
  },
  {
    token: "input-border",
    light: { label: "Input Border", hex: "rgba(54,52,46,0.30)", var: "" },
    dark: { label: "Input Border", hex: "rgba(255,245,235,0.25)", var: "" },
  },
  {
    token: "sidebar",
    light: { label: "Sidebar Light", hex: "#F6F3EE", var: "" },
    dark: { label: "Dark Base", hex: "#181215", var: "" },
  },
  {
    token: "sidebar-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
  {
    token: "sidebar-accent",
    light: { label: "Sidebar Accent", hex: "rgba(120,60,46,0.10)", var: "" },
    dark: { label: "Sidebar Accent", hex: "rgba(200,140,120,0.09)", var: "" },
  },
  {
    token: "sidebar-accent-foreground",
    light: { label: "Warm Black", hex: "#1A1210", var: "" },
    dark: { label: "Warm Cream", hex: "#F5F0EB", var: "" },
  },
];

const colorRoles = [
  { scale: "Orange", role: "Primary", usage: "Primary actions, buttons, CTAs, links, and interactive elements. The main call-to-action color across the interface." },
  { scale: "Cream", role: "Light Tones", usage: "Light backgrounds, card surfaces, input fields, and content areas in light mode." },
  { scale: "Brown", role: "Dark Tones", usage: "Dark surfaces, card backgrounds in dark mode, borders, and secondary text on light backgrounds." },
  { scale: "Gray", role: "Text & Neutrals", usage: "Body text, icons, dividers, placeholder text, muted secondary content, and input borders." },
  { scale: "Red", role: "Destructive", usage: "Error states, destructive actions, validation messages, and danger alerts." },
  { scale: "Yellow", role: "Warning", usage: "Warning states, caution indicators, and attention-required alerts." },
  { scale: "Green", role: "Success", usage: "Success states, positive feedback, completion indicators, and progress markers." },
  { scale: "Blue", role: "Informational", usage: "Informational elements, help indicators, and neutral status signals." },
];

const tokenNaming = [
  { prefix: "--brand-*", layer: "Global", example: "--brand-orange", purpose: "Immutable brand identity colors. Never change per theme." },
  { prefix: "--ui-*", layer: "Global", example: "--ui-orange-500", purpose: "Functional UI color scales with 100/hover/500/900 stops." },
  { prefix: "--ui-gray-*", layer: "Global", example: "--ui-gray-400", purpose: "Yellow-tinted gray scale in 8 steps (50-700) for text and neutrals." },
  { prefix: "--learning-*", layer: "Global", example: "--learning-blue", purpose: "Soft subject-area pastels for learning content categories." },
  { prefix: "--background", layer: "Semantic", example: "--card", purpose: "Theme-aware surface tokens. Swap automatically between light and dark." },
  { prefix: "--primary", layer: "Semantic", example: "--primary-foreground", purpose: "Theme-aware interactive tokens for buttons, links, and actions." },
  { prefix: "--sidebar-*", layer: "Semantic", example: "--sidebar-accent", purpose: "Dedicated sidebar navigation tokens with their own visual identity." },
];

/* ── Helper Components ── */

function ColorSwatch({ name, cssVar, hex }: { name: string; cssVar: string; hex: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-10 w-10 rounded-md border border-border shrink-0"
        style={{ backgroundColor: `var(--${cssVar})` }}
      />
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground font-mono">{hex}</p>
        <p className="text-[10px] text-muted-foreground/70 font-mono">--{cssVar}</p>
      </div>
    </div>
  );
}

function ColorScaleRow({ colors: scaleColors, label }: { colors: typeof uiOrange; label: string }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex gap-1 rounded-lg overflow-hidden">
        {scaleColors.map((c) => (
          <div key={c.var} className="flex-1">
            <div
              className="h-12 w-full"
              style={{ backgroundColor: `var(--${c.var})` }}
            />
            <p className="text-[10px] text-muted-foreground font-mono mt-1 text-center">{c.hex}</p>
            <p className="text-[9px] text-muted-foreground/70 font-mono text-center">--{c.var}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PairedSwatch({ name, bg, fg }: { name: string; bg: string; fg: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-10 w-20 rounded-md border border-border shrink-0 flex items-center justify-center text-xs font-medium"
        style={{
          backgroundColor: `var(--${bg})`,
          color: `var(--${fg})`,
        }}
      >
        Aa
      </div>
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground font-mono">--{bg}</p>
      </div>
    </div>
  );
}

/* ── Page ── */

export default function ColorPage() {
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
          Color
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Color in Flint is warm, accessible, and education-focused. The palette balances
          bold orange energy with soft cream neutrals to create an interface that feels
          inviting for K-12 classrooms while maintaining clear visual hierarchy.
        </p>
      </div>

      {/* Color Anatomy */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Color anatomy</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          Flint organizes color into three layers. Each serves a distinct purpose
          and follows specific rules about when and how it can be used.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="h-3 w-12 rounded-full bg-primary mb-3" />
            <h3 className="text-sm font-semibold mb-1">Brand Core</h3>
            <p className="text-xs text-muted-foreground">
              Immutable colors that define the Flint identity: orange, cream, white,
              and dark. These appear in logos, hero moments, and brand expressions.
              They should never be used for general UI elements.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex gap-1 mb-3">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--ui-orange)" }} />
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--ui-red)" }} />
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--ui-blue)" }} />
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--ui-green)" }} />
            </div>
            <h3 className="text-sm font-semibold mb-1">UI Scales</h3>
            <p className="text-xs text-muted-foreground">
              Functional color scales for daily interface use. Each provides
              100 (light), hover, 500 (default), and 900 (dark) stops. Use these
              for buttons, alerts, badges, and interactive elements.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-3" aria-hidden="true">
              <defs>
                <linearGradient id="brand-gradient-icon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E84530" />
                  <stop offset="50%" stopColor="#E11D48" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
              <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" stroke="url(#brand-gradient-icon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" stroke="url(#brand-gradient-icon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3 className="text-sm font-semibold mb-1">Semantic Tokens</h3>
            <p className="text-xs text-muted-foreground">
              Theme-aware tokens that automatically adapt between light and dark mode.
              Use these for backgrounds, text, borders, and surfaces so your components
              work in any theme without modification.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Core */}
      <ShowcaseSection
        title="Brand Core"
        description="Immutable brand marks that define the Flint identity. These four colors appear in the logo, hero moments, and marketing materials. They anchor the visual language and should never be modified or used for general UI elements."
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {brandColors.map((c) => (
            <ColorSwatch key={c.var} name={c.name} cssVar={c.var} hex={c.hex} />
          ))}
        </div>
        <div className="space-y-3">
          <p className="text-sm font-medium">Brand Gradient</p>
          <p className="text-xs text-muted-foreground mb-2">
            The signature 3-stage gradient flows from orange through red to indigo.
            Use it for hero banners, featured content, and brand moments.
          </p>
          <div
            className="h-16 w-full rounded-lg"
            style={{ background: "linear-gradient(135deg, #E84530 0%, #E11D48 50%, #6366F1 100%)" }}
          />
          <p className="text-[10px] text-muted-foreground font-mono">
            Default: 135deg · #E84530 (0%) &rarr; #E11D48 (50%) &rarr; #6366F1 (100%)
          </p>
          <div
            className="h-16 w-full rounded-lg"
            style={{ background: "linear-gradient(135deg, #F97316 0%, #F43F5E 50%, #818CF8 100%)" }}
          />
          <p className="text-[10px] text-muted-foreground font-mono">
            Hover: 135deg · #F97316 (0%) &rarr; #F43F5E (50%) &rarr; #818CF8 (100%)
          </p>
        </div>
      </ShowcaseSection>

      {/* Applying Color with Tokens */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Applying color with tokens</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          Rather than using raw hex values, Flint uses design tokens to apply color.
          Tokens follow a naming convention that describes their layer and purpose,
          making it clear where and how each color should be used.
        </p>
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6 overflow-x-auto">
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
              {tokenNaming.map((t) => (
                <tr key={t.prefix} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-mono text-xs">{t.prefix}</td>
                  <td className="py-2.5 pr-4 text-xs">{t.layer}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{t.example}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{t.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* UI Color Scales */}
      <ShowcaseSection
        title="UI Color Scales"
        description="Functional color scales for daily UI use. Each scale provides light (100), hover, default (500), and dark (900) stops. The gray scale uses an extended 8-step range (50-700) for fine-grained text and neutral control."
      >
        <div className="rounded-md border border-border bg-muted/50 px-4 py-3 text-xs text-muted-foreground mb-6">
          <strong className="text-foreground">Note for engineers:</strong> Prefer semantic tokens
          (e.g. <code className="font-mono">--primary</code>,{" "}
          <code className="font-mono">--destructive</code>,{" "}
          <code className="font-mono">--border</code>) over raw primitive variables whenever
          possible. Primitives are retained for backward compatibility, but semantic tokens
          ensure your components adapt correctly across light and dark themes.
        </div>
        <div className="space-y-6">
          <ColorScaleRow colors={uiOrange} label="Orange (Primary)" />
          <ColorScaleRow colors={uiCream} label="Cream (Light Tones)" />
          <ColorScaleRow colors={uiBrown} label="Brown (Dark Tones)" />
          <ColorScaleRow colors={uiGray} label="Gray (Text)" />
          <ColorScaleRow colors={uiRed} label="Red (Destructive)" />
          <ColorScaleRow colors={uiBlue} label="Indigo (Support)" />
          <ColorScaleRow colors={uiGreen} label="Green (Success)" />
        </div>
      </ShowcaseSection>

      {/* Learning Pastels */}
      <ShowcaseSection
        title="Learning Pastels"
        description="Soft subject-area category colors used to visually distinguish learning domains. These appear as backgrounds for cards, tags, and subject indicators throughout the classroom experience."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {learningPastels.map((c) => (
            <div key={c.var} className="flex items-start gap-3">
              <div
                className="h-10 w-10 rounded-md border border-border shrink-0 mt-0.5"
                style={{ backgroundColor: `var(--${c.var})` }}
              />
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{c.hex}</p>
                <p className="text-[10px] text-muted-foreground/70 font-mono">--{c.var}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Status Colors */}
      <ShowcaseSection
        title="Status Colors"
        description="Dedicated status tokens for data visualization and contextual feedback. These are used for grades, scores, progress indicators, and alerts. Never use status colors for decoration — they are reserved for conveying meaning."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {statusColors.map((c) => (
            <div key={c.var} className="flex items-start gap-3">
              <div className="flex gap-1 shrink-0 mt-0.5">
                <div
                  className="h-10 w-10 rounded-l-md border border-border"
                  style={{ backgroundColor: c.light }}
                  title="Light mode"
                />
                <div
                  className="h-10 w-10 rounded-r-md border border-border"
                  style={{ backgroundColor: c.dark }}
                  title="Dark mode"
                />
              </div>
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground font-mono">
                  Light: {c.light} / Dark: {c.dark}
                </p>
                <p className="text-[10px] text-muted-foreground/70 font-mono">--{c.var}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      {/* Semantic Tokens */}
      <ShowcaseSection
        title="Semantic Tokens"
        description="Theme-aware background/foreground pairs that automatically adapt between light and dark mode. Always use semantic tokens for component surfaces, text colors, and borders so your UI works in any theme without manual overrides."
      >
        <p className="text-xs text-muted-foreground mb-4">
          Each token provides a background and a matching foreground color. When the
          user switches between light and dark mode, these values update automatically.
          Toggle the theme using the switch in the sidebar to see them change.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {semanticTokens.map((c) => (
            <PairedSwatch key={c.var} name={c.name} bg={c.var} fg={c.fg} />
          ))}
        </div>
      </ShowcaseSection>

      {/* Sidebar Tokens */}
      <ShowcaseSection
        title="Sidebar Tokens"
        description="Dedicated tokens for the navigation sidebar. These are intentionally separate from the main semantic tokens to allow the sidebar to maintain its own visual identity with a dark surface and warm accent colors."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sidebarColors.map((c) => (
            <PairedSwatch key={c.var} name={c.name} bg={c.var} fg={c.fg} />
          ))}
        </div>
      </ShowcaseSection>

      {/* Light ↔ Dark Mode Pairings */}
      <ShowcaseSection
        title="Light ↔ Dark Mode Pairings"
        description="A visual mapping of how each semantic token translates between light and dark themes. Tokens marked as unchanged use the same color in both modes. Use this reference when building theme-aware components."
      >
        <div className="space-y-1">
          {/* Header */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 pb-2 border-b border-border mb-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Light Mode</div>
            <div className="w-8" />
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Dark Mode</div>
          </div>

          {themePairings.map((pair) => {
            const isSame = pair.light.hex === pair.dark.hex;
            return (
              <div key={pair.token} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2 border-b border-border/50">
                {/* Light */}
                <div className="flex items-center gap-3">
                  <div
                    className="h-8 w-8 rounded-md border border-border shrink-0"
                    style={{ backgroundColor: pair.light.hex.startsWith("rgba") ? pair.light.hex : pair.light.hex }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{pair.light.label}</p>
                    <p className="text-[10px] text-muted-foreground font-mono truncate">{pair.light.hex}</p>
                  </div>
                </div>

                {/* Arrow + Token Name */}
                <div className="flex flex-col items-center gap-0.5 w-24">
                  <span className="text-[10px] font-mono text-muted-foreground leading-tight text-center">--{pair.token}</span>
                  <span className={`text-xs ${isSame ? "text-muted-foreground/50" : "text-primary"}`}>
                    {isSame ? "=" : "→"}
                  </span>
                </div>

                {/* Dark */}
                <div className="flex items-center gap-3">
                  <div
                    className="h-8 w-8 rounded-md border border-border shrink-0"
                    style={{ backgroundColor: pair.dark.hex.startsWith("rgba") ? pair.dark.hex : pair.dark.hex }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{pair.dark.label}</p>
                    <p className="text-[10px] text-muted-foreground font-mono truncate">{pair.dark.hex}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className="text-primary font-medium">→</span>
            <span>Value changes between themes</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground/50 font-medium">=</span>
            <span>Same value in both themes</span>
          </div>
        </div>
      </ShowcaseSection>

      {/* Color Roles */}
      <ShowcaseSection
        title="Color Roles"
        description="A quick reference mapping each UI color scale to its semantic role in the system."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Scale</th>
                <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Role</th>
                <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Usage</th>
              </tr>
            </thead>
            <tbody>
              {colorRoles.map((r) => (
                <tr key={r.scale} className="border-b border-border/50">
                  <td className="py-2.5 pr-4 font-medium text-xs">{r.scale}</td>
                  <td className="py-2.5 pr-4 text-xs">{r.role}</td>
                  <td className="py-2.5 text-xs text-muted-foreground">{r.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
