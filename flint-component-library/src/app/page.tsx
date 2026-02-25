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
  { name: "Color", description: "Palette, scales, and semantic tokens", href: "/foundations/color", icon: IconPalette, color: "text-[#D8441A] dark:text-[#F97316]" },
  { name: "Typography", description: "Fonts, type scale, and weights", href: "/foundations/typography", icon: IconTypography, color: "text-[#5C3330] dark:text-[#D4A5B9]" },
  { name: "Spacing", description: "4px grid, scale, and layout patterns", href: "/foundations/spacing", icon: IconRuler2, color: "text-[#0369A1] dark:text-[#38BDF8]" },
  { name: "Border & Radius", description: "Corner rounding and border tokens", href: "/foundations/radius", icon: IconRectangle, color: "text-[#6B665C] dark:text-[#B9B3A6]" },
  { name: "Iconography", description: "Tabler icons and emoji system", href: "/foundations/iconography", icon: IconShape, color: "text-[#9828D9] dark:text-[#C084FC]" },
  { name: "Accessibility", description: "Building for inclusive design", href: "/foundations/accessibility", icon: IconAccessible, color: "text-[#047857] dark:text-[#34D399]" },
  { name: "Tokens", description: "Token architecture and naming", href: "/foundations/tokens", icon: IconBraces, color: "text-[#BE123C] dark:text-[#FB7185]" },
];

const componentGroups = [
  { name: "Buttons & Toggle", count: 4, href: "/buttons" },
  { name: "Forms & Input", count: 14, href: "/forms" },
  { name: "Cards & Containers", count: 3, href: "/cards" },
  { name: "Navigation & Layout", count: 7, href: "/navigation" },
  { name: "Overlays", count: 9, href: "/overlays" },
  { name: "Messaging", count: 3, href: "/messaging" },
  { name: "Status & Loading", count: 4, href: "/status" },
  { name: "Data Display", count: 6, href: "/data-display" },
  { name: "Text & Code", count: 3, href: "/text-code" },
];

export default function Home() {
  return (
    <ShowcaseLayout>
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Design system + Component library
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ fontFamily: "var(--font-display)" }}>
          Better education by design
        </h1>
        <p className="text-muted-foreground text-lg">
          A living reference of every component, token, and foundation in the Flint design system.
          Explore foundations for design decisions, or dive into components for live, interactive examples.
        </p>
      </div>

      {/* Foundations */}
      <div className="mb-8">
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
                className="group rounded-lg border border-border bg-brand-white dark:bg-card px-4 py-3 hover:border-primary hover:shadow-md dark:hover:border-primary/40 transition-all"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <Icon size={14} stroke={1.75} className={page.color} />
                  <h3 className="text-sm font-semibold text-brand-dark dark:text-foreground">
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
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
          Components
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {componentGroups.map((group) => (
            <Link
              key={group.href}
              href={group.href}
              className="group rounded-lg border border-border bg-brand-white dark:bg-card p-5 hover:border-primary hover:shadow-md dark:hover:border-primary/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-brand-dark dark:text-foreground">
                  {group.name}
                </h3>
                <Badge variant="secondary">{group.count}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                View {group.count} component{group.count !== 1 ? "s" : ""}
              </p>
            </Link>
          ))}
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
