"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  IconLayoutDashboard,
  IconClick,
  IconForms,
  IconColumns,
  IconMessage,
  IconStack2,
  IconTable,
  IconNavigation,
  IconTypography,
  IconPalette,
  IconSun,
  IconMoon,
  IconMenu2,
  IconX,
  IconRuler2,
  IconShape,
  IconPhoto,
  IconAccessible,
  IconBraces,
  IconRectangle,
  IconActivity,
  IconTerminal,
  IconPencil,
  IconArrowsLeftRight,
  IconComponents,
} from "@tabler/icons-react";
import type { TablerIcon } from "@tabler/icons-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { FlintLogo } from "./flint-logo";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

type NavItem = {
  label: string;
  href: string;
  icon: TablerIcon;
  wip?: boolean;
  exact?: boolean;
};

type NavSection = {
  title?: string;
  items: NavItem[];
};

const navSections: NavSection[] = [
  {
    items: [
      { label: "Get Started", href: "/", icon: IconLayoutDashboard },
    ],
  },
  {
    title: "Foundations",
    items: [
      { label: "Color", href: "/foundations/color", icon: IconPalette },
      { label: "Typography", href: "/foundations/typography", icon: IconTypography },
      { label: "Spacing", href: "/foundations/spacing", icon: IconRuler2 },
      { label: "Iconography", href: "/foundations/iconography", icon: IconShape },
      { label: "Logos", href: "/foundations/logos", icon: IconPhoto, wip: true },
      { label: "Illustrations", href: "/foundations/illustrations", icon: IconPencil, wip: true },
      { label: "Border & Radius", href: "/foundations/radius", icon: IconRectangle },
      { label: "Accessibility", href: "/foundations/accessibility", icon: IconAccessible },
      { label: "Tokens", href: "/foundations/tokens", icon: IconBraces },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Buttons & Toggle", href: "/buttons", icon: IconClick },
      { label: "Forms & Input", href: "/forms", icon: IconForms },
      { label: "Cards & Containers", href: "/cards", icon: IconColumns },
      { label: "Navigation & Layout", href: "/navigation", icon: IconNavigation },
      { label: "Overlays", href: "/overlays", icon: IconStack2 },
      { label: "Messaging", href: "/messaging", icon: IconMessage },
      { label: "Status & Loading", href: "/status", icon: IconActivity },
      { label: "Data Display", href: "/data-display", icon: IconTable },
      { label: "Text & Code", href: "/text-code", icon: IconTerminal },
    ],
  },
  {
    title: "V1: Updating Styles",
    items: [
      { label: "Overview", href: "/v1-updating-styles", icon: IconArrowsLeftRight, exact: true },
      { label: "Color Remapping", href: "/v1-updating-styles/color-remapping", icon: IconPalette },
      { label: "Component Remapping", href: "/v1-updating-styles/component-remapping", icon: IconComponents, exact: true },
      { label: "Primitives", href: "/v1-updating-styles/component-remapping/primitives", icon: IconShape },
      { label: "Components", href: "/v1-updating-styles/component-remapping/components", icon: IconClick },
      { label: "Patterns", href: "/v1-updating-styles/component-remapping/patterns", icon: IconStack2 },
    ],
  },
];

function SidebarContent({
  onNavClick,
}: {
  onNavClick?: () => void;
}) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <div className="p-4 pb-2">
        <div className="flex items-center gap-2">
          <FlintLogo size={18} className="text-brand-orange" />
          <h1 className="text-[18px] font-bold text-sidebar-foreground tracking-tight leading-none" style={{ fontFamily: "var(--font-display)" }}>
            Flint
          </h1>
        </div>
        <span className="block text-[10px] font-extrabold tracking-widest uppercase ml-[26px] w-fit" style={{ background: "linear-gradient(135deg, #F05023 0%, #E11D48 70%, #9828D9 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Design System</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {navSections.map((section, sectionIdx) => (
          <div key={section.title || "top"} className={sectionIdx > 0 ? "mt-4" : ""}>
            {section.title && (
              <p className="px-3 py-1.5 text-[10px] font-semibold tracking-widest uppercase text-sidebar-foreground/40">
                {section.title}
              </p>
            )}
            {section.items.map((item) => {
              const active = item.href === "/"
                ? pathname === "/"
                : item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              const Icon = item.icon;

              if (item.wip) {
                return (
                  <span
                    key={item.href}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-sidebar-foreground/35 cursor-not-allowed select-none"
                  >
                    <Icon size={16} />
                    <span className="flex-1">{item.label}</span>
                    <Badge
                      variant="outline"
                      className="text-[9px] px-1.5 py-0 h-4 border-sidebar-foreground/20 text-sidebar-foreground/35 font-normal"
                    >
                      WIP
                    </Badge>
                  </span>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavClick}
                  className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-dark-cream dark:bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                      : "text-sidebar-foreground/70 hover:bg-dark-cream/40 dark:hover:bg-sidebar-accent/50 hover:text-sidebar-foreground font-medium"
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <Separator className="bg-ui-gray-200 dark:bg-sidebar-border" />
      <div className="p-3">
        {mounted && (
          <div className="flex items-center justify-between">
            <Label
              htmlFor="dark-mode"
              className="flex items-center gap-2 text-xs text-sidebar-foreground/70 cursor-pointer"
            >
              {isDark ? <IconMoon size={14} /> : <IconSun size={14} />}
              {isDark ? "Dark" : "Light"} mode
            </Label>
            <Switch
              id="dark-mode"
              checked={isDark}
              onCheckedChange={(checked) =>
                setTheme(checked ? "dark" : "light")
              }
              aria-label="Toggle dark mode"
              className=""
            />
          </div>
        )}
      </div>
    </>
  );
}

export function MobileHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="md:hidden sticky top-0 z-40 flex items-center gap-3 border-b border-ui-gray-200 dark:border-sidebar-border bg-sidebar px-4 py-3">
      <button
        onClick={onMenuClick}
        className="text-sidebar-foreground"
        aria-label="Open navigation menu"
      >
        <IconMenu2 size={22} />
      </button>
      <FlintLogo size={16} className="text-brand-orange" />
      <span className="text-sm font-bold text-sidebar-foreground tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        Flint
      </span>
    </header>
  );
}

export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity md:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-ui-gray-200 dark:border-sidebar-border flex flex-col transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-end p-2">
          <button
            onClick={onClose}
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground p-1"
            aria-label="Close navigation menu"
          >
            <IconX size={20} />
          </button>
        </div>
        <SidebarContent onNavClick={onClose} />
      </aside>
    </>
  );
}

export function AppSidebar() {
  return (
    <aside className="hidden md:flex w-60 min-w-60 border-r border-ui-gray-200 dark:border-sidebar-border bg-sidebar h-screen sticky top-0 flex-col">
      <SidebarContent />
    </aside>
  );
}
