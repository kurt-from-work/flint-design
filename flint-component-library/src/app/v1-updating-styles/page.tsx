"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import Link from "next/link";
import { IconArrowRight, IconPalette, IconComponents } from "@tabler/icons-react";

export default function V1UpdatingStylesPage() {
  return (
    <ShowcaseLayout>
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          V1: Updating Styles
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Design System Migration Guide
        </h1>
        <p className="text-muted-foreground text-lg">
          A comprehensive reference for migrating the Flint web app from the
          current live app at <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">app.flintk12.com</code> (Mantine&nbsp;UI&nbsp;v7)
          to the updated design system (shadcn/ui + Tailwind&nbsp;v4).
          This guide covers every color token, primitive, component, and pattern
          that needs remapping.
        </p>
      </div>

      <ShowcaseSection
        title="What&rsquo;s Changing"
        description="An overview of the key differences between the current live app and the brand update."
      >
        <div className="space-y-4 text-sm text-foreground">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-base">Framework</h4>
              <ul className="list-disc list-inside space-y-1.5 text-muted-foreground">
                <li>Mantine UI v7 → shadcn/ui (Radix primitives)</li>
                <li>Mantine color scales → CSS custom properties</li>
                <li>System font stack → Inter + GT Super Display</li>
                <li>Mantine spacing/radius → Tailwind v4 utilities</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-base">Color System</h4>
              <ul className="list-disc list-inside space-y-1.5 text-muted-foreground">
                <li>Primary blue (#228be6) → indigo (#5658F1)</li>
                <li>Brand orange (#fd500b) → warm orange (#D4431A)</li>
                <li>Cool gray scale → warm-toned grays</li>
                <li>White backgrounds → warm cream surfaces</li>
                <li>New: Sparky AI yellow, UI Violet, learning pastels</li>
                <li>Warm dark mode (reds/browns, not cold/blue)</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-base">Components</h4>
              <ul className="list-disc list-inside space-y-1.5 text-muted-foreground">
                <li>Tabler Icons (stroke 1.5 → 1.75)</li>
                <li>Sidebar restructured for 3-role support</li>
                <li>New: PersonaSwitcher, InsightCard, ActivityCard</li>
                <li>ChatBox with Sparky AI integration</li>
                <li>RichTextEditor: Mantine RTE → Tiptap standalone</li>
              </ul>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Migration Pages">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/v1-updating-styles/color-remapping"
            className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary hover:shadow-sm transition-all no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <IconPalette className="size-5 text-primary" stroke={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-1.5">
                Color Remapping
                <IconArrowRight className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors" stroke={1.75} />
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Complete mapping of every Mantine color token from the
                live app to our new CSS custom properties. Includes brand orange,
                gray scale, blue/indigo shift, subject colors, surfaces, text, borders, and dark mode.
              </p>
            </div>
          </Link>

          <Link
            href="/v1-updating-styles/component-remapping"
            className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary hover:shadow-sm transition-all no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <IconComponents className="size-5 text-accent" stroke={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-1.5">
                Component Remapping
                <IconArrowRight className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors" stroke={1.75} />
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every primitive, component, and pattern from the live Mantine app
                mapped to its shadcn/ui equivalent. Organized as Primitives →
                Components → Patterns following the design systems hierarchy.
              </p>
            </div>
          </Link>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
