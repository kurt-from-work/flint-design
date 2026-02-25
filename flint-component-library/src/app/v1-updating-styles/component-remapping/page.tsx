"use client";

import Link from "next/link";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { IconShape, IconClick, IconStack2 } from "@tabler/icons-react";

const sections = [
  {
    title: "Primitives",
    href: "/v1-updating-styles/component-remapping/primitives",
    icon: IconShape,
    description:
      "The foundational building blocks: typography, icons, spacing, shadows, and radius. These are design tokens and atomic elements that all components are built from.",
    items: ["Typography & Fonts", "Icon System", "Spacing & Layout", "Border Radius & Shadows"],
  },
  {
    title: "Components",
    href: "/v1-updating-styles/component-remapping/components",
    icon: IconClick,
    description:
      "Reusable UI elements built from primitives: buttons, inputs, cards, badges, tables, overlays. Each one has a direct Mantine-to-shadcn mapping with interactive states.",
    items: ["Buttons (8 variants)", "Form Controls (8 types)", "Data Display", "Overlays & Feedback", "Navigation Elements"],
  },
  {
    title: "Patterns",
    href: "/v1-updating-styles/component-remapping/patterns",
    icon: IconStack2,
    description:
      "Compositions of components that solve specific user needs: the sidebar navigation, the chat interface, the activity builder, analytics dashboards, and search.",
    items: ["App Shell & Sidebar", "Sparky Chat", "Activity Cards", "Analytics", "Settings & Auth"],
  },
];

export default function ComponentRemappingPage() {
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
          Component Remapping
        </h1>
        <p className="text-muted-foreground text-lg mb-6">
          A comprehensive mapping of every UI element from the current live Flint web app
          at <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">app.flintk12.com</code>{" "}
          (Mantine&nbsp;UI&nbsp;v7) to the updated design system (shadcn/ui + Tailwind&nbsp;v4).
          Each section contains live interactive demos showing every component in all its
          interactive states — default, hover, active, focus, and disabled.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Organized following the design systems hierarchy:{" "}
          <strong className="text-foreground">Primitives</strong> →{" "}
          <strong className="text-foreground">Components</strong> →{" "}
          <strong className="text-foreground">Patterns</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary">
                  <Icon size={18} stroke={1.75} />
                </div>
                <h3
                  className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {section.title}
                </h3>
              </div>
              <p className="text-[12px] text-muted-foreground leading-relaxed mb-4">
                {section.description}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="text-[11px] text-muted-foreground/70 flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </Link>
          );
        })}
      </div>
    </ShowcaseLayout>
  );
}
