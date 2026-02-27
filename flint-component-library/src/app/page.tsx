import Link from "next/link";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { Badge } from "@/components/ui/badge";
import {
  IconPalette,
  IconTypography,
  IconRuler2,
  IconRectangle,
  IconShape,
  IconAccessible,
  IconBraces,
  IconClick,
  IconForms,
  IconColumns,
  IconNavigation,
  IconStack2,
  IconMessage,
  IconActivity,
  IconTable,
  IconTerminal,
} from "@tabler/icons-react";
import type { TablerIcon } from "@tabler/icons-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const foundationPages: {
  name: string;
  description: string;
  href: string;
  icon: TablerIcon;
  color: string;
}[] = [
  { name: "Color", description: "Palette, scales, and semantic tokens", href: "/foundations/color", icon: IconPalette, color: "text-primary" },
  { name: "Typography", description: "Inter + GT Super, type scale", href: "/foundations/typography", icon: IconTypography, color: "text-foreground" },
  { name: "Spacing", description: "4px grid, scale, and layout patterns", href: "/foundations/spacing", icon: IconRuler2, color: "text-status-blue" },
  { name: "Border & Radius", description: "Corner rounding and border tokens", href: "/foundations/radius", icon: IconRectangle, color: "text-muted-foreground" },
  { name: "Iconography", description: "Tabler icons, stroke={1.75}", href: "/foundations/iconography", icon: IconShape, color: "text-ui-violet" },
  { name: "Accessibility", description: "WCAG 2.1 AA guidelines", href: "/foundations/accessibility", icon: IconAccessible, color: "text-status-green" },
  { name: "Tokens", description: "Architecture and naming", href: "/foundations/tokens", icon: IconBraces, color: "text-status-red" },
];

const componentGroups: {
  name: string;
  count: number;
  href: string;
  icon: TablerIcon;
}[] = [
  { name: "Buttons & Toggle", count: 4, href: "/buttons", icon: IconClick },
  { name: "Forms & Input", count: 16, href: "/forms", icon: IconForms },
  { name: "Cards & Containers", count: 3, href: "/cards", icon: IconColumns },
  { name: "Navigation & Layout", count: 7, href: "/navigation", icon: IconNavigation },
  { name: "Overlays", count: 9, href: "/overlays", icon: IconStack2 },
  { name: "Messaging", count: 3, href: "/messaging", icon: IconMessage },
  { name: "Status & Loading", count: 4, href: "/status", icon: IconActivity },
  { name: "Data Display", count: 6, href: "/data-display", icon: IconTable },
  { name: "Text & Code", count: 3, href: "/text-code", icon: IconTerminal },
];

export default function Home() {
  return (
    <ShowcaseLayout>
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Flint Design System v2
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Component Library
        </h1>
        <p className="text-muted-foreground text-base max-w-2xl">
          The source of truth for building Flint. Every component, token, and pattern — with live
          interactive examples. If it&apos;s not documented here, ask before inventing.
        </p>
      </div>

      {/* Quick Reference */}
      <div className="mb-10 rounded-lg border border-border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Quick reference</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 text-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Icons:</span>
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">@tabler/icons-react</code>
            <span className="text-muted-foreground text-xs">stroke=&#123;1.75&#125;</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Primary:</span>
            <span className="inline-block w-3 h-3 rounded-sm bg-primary" />
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">#E84530</code>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Font:</span>
            <span>Inter (body) · GT Super (greetings only)</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Radius:</span>
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">0.5rem</code>
            <span className="text-muted-foreground text-xs">(rounded-lg)</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Buttons:</span>
            <span>default · brand · secondary · outline · ghost · destructive</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-muted-foreground">Status:</span>
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-status-green" />
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-status-yellow" />
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-status-red" />
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-status-blue" />
            <span className="text-muted-foreground text-xs">data only, never decorative</span>
          </div>
        </div>
      </div>

      {/* Foundations */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
          Foundations
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {foundationPages.map((page) => {
            const Icon = page.icon;
            return (
              <Link
                key={page.href}
                href={page.href}
                className="group rounded-lg border border-border bg-card px-4 py-3 hover:border-border-hover transition-colors"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <Icon size={14} stroke={1.75} className={page.color} />
                  <h3 className="text-sm font-semibold text-foreground">
                    {page.name}
                  </h3>
                </div>
                <p className="text-[11px] text-muted-foreground">{page.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Components */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
          Components
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {componentGroups.map((group) => {
            const Icon = group.icon;
            return (
              <Link
                key={group.href}
                href={group.href}
                className="group rounded-lg border border-border bg-card p-5 hover:border-border-hover transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon size={16} stroke={1.75} className="text-muted-foreground" />
                    <h3 className="font-semibold text-foreground">
                      {group.name}
                    </h3>
                  </div>
                  <Badge variant="default" size="sm">{group.count}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  View {group.count} component{group.count !== 1 ? "s" : ""}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Brand Gradient Banner */}
      <div className="mt-2 relative mb-6 sm:mb-10">
        <div
          className="rounded-lg text-white relative"
          style={{ background: "linear-gradient(135deg, #F05023 0%, #E11D48 70%, #9828D9 100%)" }}
        >
          <div className="p-6 pr-32 sm:pr-40 md:pr-44">
            <h2 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-display)" }}>
              The Flint Brand
            </h2>
            <p className="text-white/80 text-sm mb-4">
              Bold &amp; Energetic &middot; Warm &amp; Inviting &middot; Deep &amp; Grounded
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">Next.js 16</Badge>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">TypeScript</Badge>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">Tailwind CSS v4</Badge>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">shadcn/ui</Badge>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">Radix Primitives</Badge>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">Tabler Icons</Badge>
            </div>
          </div>
        </div>
        {/* Sparky – anchored bottom-right of banner, popping out below */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${basePath}/sparky-pennant-clear.png`}
          alt="Sparky mascot"
          className="hidden sm:block absolute right-4 md:right-6 bottom-0 w-[117px] md:w-[135px] lg:w-[155px] object-contain drop-shadow-lg"
          style={{ transform: "translateY(calc(30% - 20px))" }}
        />
      </div>
    </ShowcaseLayout>
  );
}
