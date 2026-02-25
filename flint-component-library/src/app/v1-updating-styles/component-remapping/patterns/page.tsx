"use client";

import { useState } from "react";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import {
  IconHome,
  IconSearch,
  IconMessage,
  IconChartBar,
  IconSettings,
  IconUsers,
  IconBook,
  IconGlobe,
  IconChevronRight,
  IconChevronLeft,
  IconChevronDown,
  IconPlus,
  IconPaperclip,
  IconMicrophone,
  IconCamera,
  IconPin,
  IconSend,
  IconVolume,
  IconX,
  IconSparkles,
} from "@tabler/icons-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function ColumnLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function ComparisonGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">{children}</div>;
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function PatternsPage() {
  return (
    <ShowcaseLayout>
      {/* Page header */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          V1: Updating Styles &rarr; Component Remapping
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Patterns
        </h1>
        <p className="text-muted-foreground text-lg">
          Compositions of components that solve specific user needs &mdash; the major UX flows
          and page-level structures, recreated as miniatures.
        </p>
      </div>

      {/* ------------------------------------------------------------ */}
      {/*  1. App Shell & Sidebar                                      */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="App Shell & Sidebar"
        description="The primary navigation structure: persistent left sidebar with workspace, nav, groups, and user profile."
      >
        <ComparisonGrid>
          {/* Current (live app) */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentSidebar />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedSidebar />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine AppShell + NavLink &rarr; shadcn Sidebar with sidebar-* tokens; Home moved to top, profile below Home
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  2. Sparky Chat Interface                                    */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Sparky Chat Interface"
        description="The AI chat panel with greeting bubble, messages, quick actions, and input bar."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentChat />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedChat />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine chat bubbles + ActionIcon &rarr; shadcn Card + Button with brand tokens
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  3. Activity Card                                            */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Activity Card"
        description="The main content card used across Home, Activities, Groups, and Library."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentActivityCard />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedActivityCard />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine Card + Paper &rarr; shadcn Card with rounded-xl, warm pastels, gradient avatars
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  4. Analytics Metrics Row                                    */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Analytics &mdash; Metrics Row"
        description="The metrics cards with colored icon circles and numbers."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentMetrics />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedMetrics />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine StatsGroup + ColorSwatch &rarr; Tailwind semantic color tokens + date range pill
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  5. Settings Form                                            */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Settings Form"
        description="Form layout with inputs, selects, switches, and action buttons."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentSettingsForm />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedSettingsForm />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine TextInput + Select + Switch + Button &rarr; shadcn Input + Select + Switch + Button
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  6. Search Overlay                                           */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Search Overlay"
        description="Global search modal with categorized results."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentSearchOverlay />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedSearchOverlay />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine Spotlight &rarr; shadcn CommandDialog with popover/accent tokens
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  7. Authentication Flow                                      */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Authentication Flow"
        description="Sign-in page with OAuth buttons, divider, and email input."
      >
        <ComparisonGrid>
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <CurrentAuthFlow />
          </div>

          {/* Updated (Brand Update) */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <UpdatedAuthFlow />
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine Button + TextInput + Divider &rarr; shadcn Button + Input with brand-dark CTA
          </p>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}

/* ================================================================== */
/*  1. Sidebar Components                                             */
/* ================================================================== */

function CurrentSidebar() {
  const [active, setActive] = useState("Home");
  const navItems = [
    { icon: IconHome, label: "Home" },
    { icon: IconMessage, label: "My chats" },
    { icon: IconBook, label: "My activities" },
    { icon: IconChartBar, label: "Analytics" },
    { icon: IconSettings, label: "Settings & members" },
  ];

  return (
    <div
      className="w-[200px] h-[420px] border border-[#dee2e6] rounded-lg bg-white overflow-hidden flex flex-col text-[11px]"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {/* Workspace header */}
      <div className="px-3 py-2.5 border-b border-[#f1f3f5]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#40916c] text-white flex items-center justify-center text-[10px] font-bold">O</div>
          <span className="font-semibold text-[#212529] text-[12px]">Ocean School</span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-2 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;
          return (
            <div
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                isActive
                  ? "bg-[#f1f3f5] text-[#212529] font-semibold"
                  : "text-[#495057] hover:bg-[#f8f9fa]"
              }`}
            >
              <Icon size={13} /> {item.label}
            </div>
          );
        })}

        {/* Groups section */}
        <div className="pt-3">
          <div className="flex items-center justify-between px-2 mb-1">
            <span className="text-[9px] font-semibold text-[#adb5bd] uppercase tracking-wider">Groups</span>
            <IconPlus stroke={1.75}size={11} className="text-[#adb5bd] cursor-pointer hover:text-[#495057] transition-colors" />
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-[#495057] cursor-pointer hover:bg-[#f8f9fa] transition-colors">
            <div className="w-4 h-4 rounded-full bg-[#495057] flex items-center justify-center text-white text-[8px] font-bold">6</div>
            6th Grade Math
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-[#495057] cursor-pointer hover:bg-[#f8f9fa] transition-colors">
            <div className="w-4 h-4 rounded-full bg-[#4f46e5] flex items-center justify-center text-white text-[8px] font-bold">A</div>
            AP English
          </div>
        </div>

        {/* Bottom links */}
        <div className="pt-3 mt-auto border-t border-[#f1f3f5]">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-[#495057] cursor-pointer hover:bg-[#f8f9fa] transition-colors">
            <IconBook stroke={1.75}size={13} /> School library
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-[#495057] cursor-pointer hover:bg-[#f8f9fa] transition-colors">
            <IconGlobe stroke={1.75}size={13} /> Public library
          </div>
        </div>
      </nav>

      {/* User profile */}
      <div className="px-3 py-2.5 border-t border-[#f1f3f5] flex items-center gap-2 cursor-pointer hover:bg-[#f8f9fa] transition-colors">
        <div className="w-7 h-7 rounded-full bg-[#868e96] text-white flex items-center justify-center text-[10px] font-bold">KJ</div>
        <div>
          <div className="text-[11px] font-medium text-[#212529]">Kurt Jeske</div>
          <div className="text-[9px] text-[#868e96]">Teacher</div>
        </div>
      </div>
    </div>
  );
}

function UpdatedSidebar() {
  const [active, setActive] = useState("Home");
  const contentNavItems = [
    { icon: IconMessage, label: "My chats" },
    { icon: IconBook, label: "My activities" },
    { icon: IconChartBar, label: "Analytics" },
    { icon: IconSettings, label: "Settings & members" },
  ];

  return (
    <div
      className="w-[200px] h-[420px] border border-sidebar-border rounded-lg bg-sidebar overflow-hidden flex flex-col text-[11px]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Workspace header */}
      <div className="px-3 py-2.5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">F</div>
          <span className="font-semibold text-sidebar-foreground text-[12px]">Flint School</span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
        {/* Home — first item */}
        <div
          onClick={() => setActive("Home")}
          className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
            active === "Home"
              ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
              : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
          }`}
        >
          <IconHome stroke={1.75}size={13} /> Home
        </div>

        {/* User profile — directly below Home */}
        <div className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors">
          <div className="w-[14px] h-[14px] rounded-full bg-gradient-to-br from-[#3730A3] to-[#5558E6] text-white flex items-center justify-center text-[6px] font-bold flex-shrink-0">KJ</div>
          <span>Kurt Jeske</span>
        </div>

        {/* Content nav: chats, activities, analytics, settings */}
        {contentNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;
          return (
            <div
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
              }`}
            >
              <Icon size={13} /> {item.label}
            </div>
          );
        })}

        {/* Libraries */}
        <div className="pt-3 mt-auto border-t border-sidebar-border">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-sidebar-foreground/70 cursor-pointer hover:bg-sidebar-accent/50 transition-colors">
            <IconBook stroke={1.75}size={13} /> School library
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-sidebar-foreground/70 cursor-pointer hover:bg-sidebar-accent/50 transition-colors">
            <IconGlobe stroke={1.75}size={13} /> Public library
          </div>
        </div>

        {/* Groups section */}
        <div className="pt-3 border-t border-sidebar-border">
          <div className="flex items-center justify-between px-2 mb-1">
            <span className="text-[9px] font-semibold text-sidebar-foreground/40 uppercase tracking-wider">Groups</span>
            <IconPlus stroke={1.75}size={11} className="text-sidebar-foreground/40 cursor-pointer hover:text-sidebar-foreground/70 transition-colors" />
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-sidebar-foreground/70 cursor-pointer hover:bg-sidebar-accent/50 transition-colors">
            <div className="w-4 h-4 rounded-full bg-[#F59E0B] flex items-center justify-center text-white text-[8px] font-bold">6</div>
            6th Grade Math
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded text-sidebar-foreground/70 cursor-pointer hover:bg-sidebar-accent/50 transition-colors">
            <div className="w-4 h-4 rounded-full bg-[#5558E6] flex items-center justify-center text-white text-[8px] font-bold">A</div>
            AP English
          </div>
        </div>
      </nav>
    </div>
  );
}

/* ================================================================== */
/*  2. Chat Components                                                */
/* ================================================================== */

function CurrentChat() {
  return (
    <div
      className="w-[280px] h-[380px] border border-[#dee2e6] rounded-lg bg-white overflow-hidden flex flex-col text-[11px]"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <div className="flex-1 p-3 space-y-3 overflow-hidden">
        {/* Sparky greeting */}
        <div className="flex gap-2">
          <span className="text-lg">&#x1F36A;</span>
          <div className="bg-[#f1f3f5] rounded-lg p-2.5 max-w-[200px]">
            <p className="text-[11px] text-[#212529]">Hi! I&apos;m Sparky, your AI teaching assistant. How can I help today?</p>
            <button className="mt-1.5 flex items-center gap-1 text-[10px] text-[#868e96] hover:text-[#495057] transition-colors cursor-pointer">
              <IconVolume stroke={1.75}size={10} /> Listen
            </button>
          </div>
        </div>

        {/* Quick action chips */}
        <div className="space-y-1.5">
          {["Lower reading level", "Create a worksheet", "Grade papers"].map((label, i) => {
            const emojis = ["\u{1F4DD}", "\u{1F4C4}", "\u{270F}\u{FE0F}"];
            return (
              <div
                key={label}
                className="flex items-center gap-1.5 border border-[#dee2e6] rounded-lg px-2.5 py-1.5 text-[10px] text-[#495057] cursor-pointer hover:bg-[#f8f9fa] hover:border-[#ced4da] transition-colors"
              >
                {emojis[i]} {label} <IconChevronRight stroke={1.75}size={10} className="ml-auto text-[#adb5bd]" />
              </div>
            );
          })}
        </div>

        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-[#f1f3f5] rounded-lg p-2.5 max-w-[180px]">
            <p className="text-[11px] text-[#212529]">Help me create a quiz</p>
          </div>
        </div>
      </div>

      {/* Input bar */}
      <div className="border-t border-[#dee2e6] p-2 flex items-center gap-2">
        <IconPlus stroke={1.75}size={14} className="text-[#868e96] cursor-pointer hover:text-[#495057] transition-colors" />
        <input className="flex-1 text-[11px] bg-transparent outline-none placeholder-[#adb5bd]" placeholder="Type a message here." readOnly />
        <IconPaperclip stroke={1.75}size={14} className="text-[#868e96] cursor-pointer hover:text-[#495057] transition-colors" />
        <IconCamera stroke={1.75}size={14} className="text-[#868e96] cursor-pointer hover:text-[#495057] transition-colors" />
        <div className="w-6 h-6 rounded-full bg-[#40916c] flex items-center justify-center cursor-pointer hover:bg-[#2d6a4f] transition-colors hover:scale-105">
          <IconMicrophone stroke={1.75}size={11} className="text-white" />
        </div>
      </div>
    </div>
  );
}

function UpdatedChat() {
  return (
    <div
      className="w-[280px] h-[380px] border border-border rounded-lg bg-card overflow-hidden flex flex-col text-[11px]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="flex-1 p-3 space-y-3 overflow-hidden">
        {/* Sparky greeting */}
        <div className="flex gap-2">
          <span className="text-lg">&#x1F36A;</span>
          <div className="bg-[#E8EEFF] rounded-lg p-2.5 max-w-[200px]">
            <p className="text-[11px] text-foreground">Hi! I&apos;m Sparky, your AI teaching assistant. How can I help today?</p>
            <button className="mt-1.5 flex items-center gap-1 text-[10px] text-primary hover:text-primary/80 transition-colors cursor-pointer">
              <IconVolume stroke={1.75}size={10} /> Listen
            </button>
          </div>
        </div>

        {/* Quick action chips */}
        <div className="space-y-1.5">
          {["Lower reading level", "Create a worksheet", "Grade papers"].map((label, i) => {
            const emojis = ["\u{1F4DD}", "\u{1F4C4}", "\u{270F}\u{FE0F}"];
            return (
              <div
                key={label}
                className="flex items-center gap-1.5 border border-border rounded-lg px-2.5 py-1.5 text-[10px] text-foreground cursor-pointer hover:bg-secondary/50 hover:border-border/80 transition-colors"
              >
                {emojis[i]} {label} <IconChevronRight stroke={1.75}size={10} className="ml-auto text-muted-foreground" />
              </div>
            );
          })}
        </div>

        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-secondary rounded-lg p-2.5 max-w-[180px]">
            <p className="text-[11px] text-foreground">Help me create a quiz</p>
          </div>
        </div>
      </div>

      {/* Input bar */}
      <div className="border-t border-border p-2 flex items-center gap-2">
        <IconPlus stroke={1.75}size={14} className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
        <input className="flex-1 text-[11px] bg-transparent outline-none placeholder-muted-foreground" placeholder="Type a message here." readOnly />
        <IconPaperclip stroke={1.75}size={14} className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
        <IconCamera stroke={1.75}size={14} className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-all hover:scale-105">
          <IconMicrophone stroke={1.75}size={11} className="text-primary-foreground" />
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  3. Activity Card Components                                       */
/* ================================================================== */

function CurrentActivityCard() {
  return (
    <div
      className="w-[260px] border border-[#dee2e6] rounded bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] overflow-hidden cursor-pointer hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-shadow"
      style={{ fontFamily: "-apple-system, sans-serif" }}
    >
      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">&#x1F1EB;&#x1F1F7;</span>
            <h3 className="text-[13px] font-semibold text-[#212529]">French Restaurant Role-play</h3>
          </div>
          <IconPin stroke={1.75}size={13} className="text-[#adb5bd] shrink-0 hover:text-[#495057] transition-colors cursor-pointer" />
        </div>

        <div className="bg-[#fff4e6] rounded-lg p-2.5 mb-3">
          <p className="text-[10px] text-[#495057] line-clamp-2">Bonjour! Welcome to Caf&eacute; Lumi&egrave;re. Would you like to practice ordering in French?</p>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-[#868e96]">
          <div className="w-4 h-4 rounded-full bg-[#868e96] text-white flex items-center justify-center text-[7px] font-bold">KJ</div>
          <span>Kurt J.</span>
          <span>&middot;</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#495057] flex items-center justify-center text-white text-[6px] font-bold">6</div>
            <span>6th Grade</span>
          </div>
          <span>&middot;</span>
          <span>12 sessions</span>
        </div>
      </div>
    </div>
  );
}

function UpdatedActivityCard() {
  return (
    <div
      className="w-[260px] border border-border rounded-xl bg-card overflow-hidden cursor-pointer hover:shadow-[0_1px_6px_rgba(0,0,0,0.03)] transition-all"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">&#x1F1EB;&#x1F1F7;</span>
            <h3 className="text-[13px] font-semibold text-foreground">French Restaurant Role-play</h3>
          </div>
          <IconPin stroke={1.75}size={13} className="text-muted-foreground shrink-0 hover:text-foreground transition-colors cursor-pointer" />
        </div>

        <div className="bg-[#FFF7ED] rounded-lg p-2.5 mb-3">
          <p className="text-[10px] text-foreground/80 line-clamp-2">Bonjour! Welcome to Caf&eacute; Lumi&egrave;re. Would you like to practice ordering in French?</p>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#3730A3] to-[#5558E6] text-white flex items-center justify-center text-[7px] font-bold">KJ</div>
          <span>Kurt J.</span>
          <span>&middot;</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#F59E0B] flex items-center justify-center text-white text-[6px] font-bold">6</div>
            <span>6th Grade</span>
          </div>
          <span>&middot;</span>
          <span>12 sessions</span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  4. Analytics Metrics Row                                          */
/* ================================================================== */

function CurrentMetrics() {
  const metrics = [
    { icon: IconUsers, color: "#fa5252", bg: "#fff5f5", label: "Members", value: "3" },
    { icon: IconMessage, color: "#40c057", bg: "#ebfbee", label: "Sessions", value: "72" },
    { icon: IconBook, color: "#868e96", bg: "#f8f9fa", label: "Activities", value: "84" },
    { icon: IconChartBar, color: "#be4bdb", bg: "#f8f0fc", label: "Messages", value: "148" },
  ];

  return (
    <div className="flex gap-3" style={{ fontFamily: "-apple-system, sans-serif" }}>
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div key={m.label} className="flex flex-col items-center gap-1.5 min-w-[52px] cursor-pointer group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: m.bg }}>
              <Icon size={14} style={{ color: m.color }} />
            </div>
            <span className="text-[9px] text-[#868e96] truncate">{m.label}</span>
            <span className="text-sm font-bold text-[#212529]">{m.value}</span>
          </div>
        );
      })}
    </div>
  );
}

function UpdatedMetrics() {
  const metrics = [
    { icon: IconUsers, colorClass: "text-destructive", bgClass: "bg-destructive/10", label: "Members", value: "3" },
    { icon: IconMessage, colorClass: "text-green-600", bgClass: "bg-green-50", label: "Sessions", value: "72" },
    { icon: IconBook, colorClass: "text-accent", bgClass: "bg-accent/10", label: "Activities", value: "84" },
    { icon: IconChartBar, colorClass: "text-violet-600", bgClass: "bg-violet-50", label: "Messages", value: "148" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      <div className="flex gap-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="flex flex-col items-center gap-1.5 min-w-[52px] cursor-pointer group">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${m.bgClass}`}>
                <Icon size={14} className={m.colorClass} />
              </div>
              <span className="text-[9px] text-muted-foreground truncate">{m.label}</span>
              <span className="text-sm font-bold text-foreground">{m.value}</span>
            </div>
          );
        })}
      </div>

      {/* Date range selector pill */}
      <div className="flex items-center gap-2 mt-4">
        <button className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground cursor-pointer hover:bg-secondary hover:text-foreground transition-colors active:scale-95">
          <IconChevronLeft stroke={1.75}size={13} />
        </button>
        <span className="text-[11px] font-medium text-foreground px-3 py-1 border border-border rounded-full">Last 30 days</span>
        <button className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground cursor-pointer hover:bg-secondary hover:text-foreground transition-colors active:scale-95">
          <IconChevronRight stroke={1.75}size={13} />
        </button>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  5. Settings Form Components                                       */
/* ================================================================== */

function CurrentSettingsForm() {
  const [switchOn, setSwitchOn] = useState(true);

  return (
    <div className="w-[280px] space-y-3" style={{ fontFamily: "-apple-system, sans-serif" }}>
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-[#212529]">Workspace name</label>
        <input className="w-full h-8 rounded border border-[#ced4da] bg-white px-2.5 text-[11px] text-[#212529] hover:border-[#adb5bd] focus:border-[#ff9100] focus:ring-1 focus:ring-[#ff9100]/20 outline-none transition-colors" defaultValue="Ocean School" />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-[#212529]">Visibility</label>
        <div className="w-full h-8 rounded border border-[#ced4da] bg-white px-2.5 text-[11px] text-[#212529] flex items-center justify-between cursor-pointer hover:border-[#adb5bd] transition-colors">
          <span>Private</span>
          <IconChevronDown stroke={1.75}size={12} className="text-[#868e96]" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-medium text-[#212529]">Add watermark</label>
        <div
          onClick={() => setSwitchOn(!switchOn)}
          className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${
            switchOn ? "bg-[#40916c]" : "bg-[#dee2e6]"
          }`}
        >
          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
            switchOn ? "right-0.5" : "left-0.5"
          }`} />
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <button className="h-8 px-4 rounded text-[11px] font-semibold text-[#ff9100] border border-[#ff9100] bg-white cursor-pointer hover:bg-[#fff4e6] transition-colors">Save</button>
        <button className="h-8 px-4 rounded text-[11px] font-medium border border-[#ced4da] text-[#495057] bg-white cursor-pointer hover:bg-[#f8f9fa] transition-colors">Discard</button>
      </div>
    </div>
  );
}

function UpdatedSettingsForm() {
  const [switchOn, setSwitchOn] = useState(true);

  return (
    <div className="w-[280px] space-y-3" style={{ fontFamily: "var(--font-sans)" }}>
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-foreground">Workspace name</label>
        <input className="w-full h-8 rounded-md border border-border bg-background px-2.5 text-[11px] text-foreground hover:border-foreground/20 focus:border-accent focus:ring-1 focus:ring-accent/20 outline-none transition-colors" defaultValue="Flint School" />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-foreground">Visibility</label>
        <div className="w-full h-8 rounded-md border border-border bg-background px-2.5 text-[11px] text-foreground flex items-center justify-between cursor-pointer hover:border-foreground/20 transition-colors">
          <span>Private</span>
          <IconChevronDown stroke={1.75}size={12} className="text-muted-foreground" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-medium text-foreground">Add watermark</label>
        <div
          onClick={() => setSwitchOn(!switchOn)}
          className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${
            switchOn ? "bg-primary" : "bg-secondary"
          }`}
        >
          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
            switchOn ? "right-0.5" : "left-0.5"
          }`} />
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <button className="h-8 px-4 rounded-md text-[11px] font-semibold bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 transition-colors active:scale-[0.98]">Save</button>
        <button className="h-8 px-4 rounded-md text-[11px] font-medium border border-border text-foreground bg-background cursor-pointer hover:bg-secondary transition-colors">Discard</button>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  6. Search Overlay Components                                      */
/* ================================================================== */

function CurrentSearchOverlay() {
  return (
    <div
      className="w-[280px] border border-[#dee2e6] rounded-lg bg-white shadow-xl overflow-hidden"
      style={{ fontFamily: "-apple-system, sans-serif" }}
    >
      <div className="p-3 border-b border-[#f1f3f5]">
        <div className="flex items-center gap-2">
          <IconSearch stroke={1.75}size={14} className="text-[#868e96]" />
          <span className="text-[12px] text-[#adb5bd]">Search...</span>
        </div>
      </div>
      <div className="p-3 space-y-3">
        {["Groups", "Users", "Activities"].map((cat) => (
          <div key={cat}>
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[9px] font-semibold text-[#868e96] uppercase tracking-wider">{cat}</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1 rounded bg-[#f8f9fa] text-[10px] text-[#495057] cursor-pointer hover:bg-[#f1f3f5] transition-colors">
                <div className="w-4 h-4 rounded-full bg-[#f1f3f5] flex items-center justify-center">
                  <IconSearch stroke={1.75}size={8} className="text-[#868e96]" />
                </div>
                Sample result
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UpdatedSearchOverlay() {
  return (
    <div
      className="w-[280px] border border-border rounded-lg bg-popover shadow-xl overflow-hidden"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="p-3 border-b border-border">
        <div className="flex items-center gap-2">
          <IconSearch stroke={1.75}size={14} className="text-muted-foreground" />
          <span className="text-[12px] text-muted-foreground">Search...</span>
        </div>
      </div>
      <div className="p-3 space-y-3">
        {["Groups", "Users", "Activities"].map((cat) => (
          <div key={cat}>
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">{cat}</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-accent text-[10px] text-accent-foreground cursor-pointer hover:bg-accent/90 transition-colors">
                <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                  <IconSearch stroke={1.75}size={8} className="text-accent-foreground" />
                </div>
                Sample result
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  7. Authentication Flow Components                                 */
/* ================================================================== */

function CurrentAuthFlow() {
  return (
    <div className="w-[260px] space-y-3" style={{ fontFamily: "-apple-system, sans-serif" }}>
      <button className="w-full h-10 rounded border border-[#ced4da] bg-white flex items-center px-3 text-[12px] text-[#212529] cursor-pointer hover:bg-[#f8f9fa] hover:border-[#adb5bd] transition-colors">
        <span className="text-lg mr-3">G</span>
        <span className="flex-1 text-center">Continue with Google</span>
        <IconChevronRight stroke={1.75}size={14} className="text-[#adb5bd]" />
      </button>
      <button className="w-full h-10 rounded border border-[#ced4da] bg-white flex items-center px-3 text-[12px] text-[#212529] cursor-pointer hover:bg-[#f8f9fa] hover:border-[#adb5bd] transition-colors">
        <span className="text-lg mr-3">M</span>
        <span className="flex-1 text-center">Continue with Microsoft</span>
        <IconChevronRight stroke={1.75}size={14} className="text-[#adb5bd]" />
      </button>

      <div className="relative flex items-center">
        <div className="flex-grow border-t border-[#dee2e6]" />
        <span className="mx-3 text-[11px] text-[#868e96]">Or</span>
        <div className="flex-grow border-t border-[#dee2e6]" />
      </div>

      <input className="w-full h-9 rounded border border-[#ced4da] bg-white px-3 text-[12px] placeholder-[#adb5bd] hover:border-[#adb5bd] focus:border-[#ff9100] focus:ring-1 focus:ring-[#ff9100]/20 outline-none transition-colors" placeholder="School email" />

      <button className="w-full h-9 rounded bg-[#ff9100] text-white text-[12px] font-semibold cursor-pointer hover:bg-[#e08200] transition-colors active:scale-[0.98]">Next</button>

      <button className="w-full text-center text-[11px] text-[#40916c] cursor-pointer hover:text-[#2d6a4f] hover:underline transition-colors">Explore public library</button>
    </div>
  );
}

function UpdatedAuthFlow() {
  return (
    <div className="w-[260px] space-y-3" style={{ fontFamily: "var(--font-sans)" }}>
      <button className="w-full h-10 rounded-md border border-border bg-card flex items-center px-3 text-[12px] text-foreground cursor-pointer hover:bg-secondary/50 hover:border-border/80 transition-colors">
        <span className="text-lg mr-3">G</span>
        <span className="flex-1 text-center">Continue with Google</span>
        <IconChevronRight stroke={1.75}size={14} className="text-muted-foreground" />
      </button>
      <button className="w-full h-10 rounded-md border border-border bg-card flex items-center px-3 text-[12px] text-foreground cursor-pointer hover:bg-secondary/50 hover:border-border/80 transition-colors">
        <span className="text-lg mr-3">M</span>
        <span className="flex-1 text-center">Continue with Microsoft</span>
        <IconChevronRight stroke={1.75}size={14} className="text-muted-foreground" />
      </button>

      <div className="relative flex items-center">
        <div className="flex-grow border-t border-border" />
        <span className="mx-3 text-[11px] text-muted-foreground">Or</span>
        <div className="flex-grow border-t border-border" />
      </div>

      <input className="w-full h-9 rounded-md border border-border bg-background px-3 text-[12px] text-foreground placeholder-muted-foreground hover:border-foreground/20 focus:border-accent focus:ring-1 focus:ring-accent/20 outline-none transition-colors" placeholder="School email" />

      <button className="w-full h-9 rounded-md bg-primary text-primary-foreground text-[12px] font-semibold cursor-pointer hover:bg-primary/90 transition-colors active:scale-[0.98]">Next</button>

      <button className="w-full text-center text-[11px] text-accent cursor-pointer hover:text-accent/80 hover:underline transition-colors">Explore public library</button>
    </div>
  );
}
