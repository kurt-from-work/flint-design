"use client";

import { useState } from "react";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconHome,
  IconSearch,
  IconSettings,
  IconMessage,
  IconChevronRight,
  IconChevronDown,
  IconDots,
  IconMail,
  IconStar,
  IconTrash,
  IconPin,
  IconX,
  IconPlus,
  IconPaperclip,
  IconMicrophone,
  IconCamera,
  IconLoader2,
  IconAlertCircle,
  IconInfoCircle,
  IconCheck,
  IconSparkles,
} from "@tabler/icons-react";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function ColumnLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function StateLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[9px] text-muted-foreground/60 block mt-1 text-center">{children}</span>
  );
}

function ComparisonGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ComponentsPage() {
  const [selectValue, setSelectValue] = useState("");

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
          Components
        </h1>
        <p className="text-muted-foreground text-lg">
          Reusable UI elements mapped from Mantine UI v7 to shadcn/ui, showing all interactive states.
        </p>
      </div>

      {/* ============================================================ */}
      {/*  SECTION 1: BUTTONS                                          */}
      {/* ============================================================ */}

      {/* 1a. Button — Filled Primary */}
      <ShowcaseSection
        title="Button &mdash; Filled Primary"
        description="Primary call-to-action button. Mantine uses blue (#228be6), brand update uses brand-dark (--primary)."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#228be6] text-white transition-colors">
                  Default
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#1c7ed6] text-white">
                  Hover
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#1971c2] text-white">
                  Active
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#228be6] text-white ring-2 ring-[#228be6] ring-offset-2 ring-offset-white">
                  Focus
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#228be6]/50 text-white/70 cursor-not-allowed"
                  disabled
                >
                  Disabled
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button>Default</Button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Button className="bg-brand-dark-hover">Hover</Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button className="bg-brand-dark-hover brightness-95">Active</Button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <Button className="ring-2 ring-ring ring-offset-2 ring-offset-card">Focus</Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button disabled>Disabled</Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Button variant=&quot;filled&quot; color=&quot;blue&quot; &rarr; shadcn: Button (default, primary is brand-dark)
          </p>
        </div>
      </ShowcaseSection>

      {/* 1b. Button — Brand Orange / Gradient */}
      <ShowcaseSection
        title="Button &mdash; Brand Orange / Gradient"
        description="The live app's orange variant. In the brand update, orange CTA is handled via the gradient variant; default primary is brand-dark."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#fd500b] text-white transition-colors">
                  Default
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#e84800] text-white">
                  Hover
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#d44000] text-white">
                  Active
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#fd500b] text-white ring-2 ring-[#fd500b] ring-offset-2 ring-offset-white">
                  Focus
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#fd500b]/50 text-white/70 cursor-not-allowed"
                  disabled
                >
                  Disabled
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button variant="gradient">
                  <IconSparkles stroke={1.75}className="size-4" /> Special Action
                </Button>
                <StateLabel>Gradient</StateLabel>
              </div>
              <div>
                <Button>Default</Button>
                <StateLabel>Primary (dark)</StateLabel>
              </div>
              <div>
                <Button className="bg-brand-dark-hover">Hover</Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button className="ring-2 ring-ring ring-offset-2 ring-offset-card">Focus</Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button disabled>Disabled</Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Button variant=&quot;filled&quot; color=&quot;orange&quot; &rarr; shadcn: Button variant=&quot;gradient&quot; for orange CTA; default primary is brand-dark
          </p>
        </div>
      </ShowcaseSection>

      {/* 1c. Button — Default / Outlined */}
      <ShowcaseSection
        title="Button &mdash; Default / Outlined"
        description="Secondary action with border."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-white border border-[#ced4da] text-[#212529] transition-colors">
                  Default
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#f8f9fa] border border-[#ced4da] text-[#212529]">
                  Hover
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#f1f3f5] border border-[#ced4da] text-[#212529]">
                  Active
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-white border border-[#ced4da] text-[#212529] ring-2 ring-[#228be6] ring-offset-2 ring-offset-white">
                  Focus
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-white border border-[#ced4da] text-[#212529] opacity-50 cursor-not-allowed"
                  disabled
                >
                  Disabled
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button variant="outline">Default</Button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Button variant="outline" className="border-muted-foreground/50">
                  Hover
                </Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button variant="outline" className="border-muted-foreground/50 bg-secondary">
                  Active
                </Button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <Button variant="outline" className="ring-2 ring-ring ring-offset-2 ring-offset-card">
                  Focus
                </Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button variant="outline" disabled>
                  Disabled
                </Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Button variant=&quot;default&quot; &rarr; shadcn: Button variant=&quot;outline&quot;
          </p>
        </div>
      </ShowcaseSection>

      {/* 1d. Button — Subtle / Ghost */}
      <ShowcaseSection
        title="Button &mdash; Subtle / Ghost"
        description="Transparent with text color only."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-transparent text-[#228be6] transition-colors">
                  Default
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#e7f5ff] text-[#228be6]">
                  Hover
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#d0ebff] text-[#228be6]">
                  Active
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-transparent text-[#228be6] ring-2 ring-[#228be6] ring-offset-2 ring-offset-white">
                  Focus
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-transparent text-[#228be6] opacity-50 cursor-not-allowed"
                  disabled
                >
                  Disabled
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button variant="ghost">Default</Button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Button variant="ghost" className="bg-secondary">
                  Hover
                </Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button variant="ghost" className="bg-secondary brightness-95">
                  Active
                </Button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <Button variant="ghost" className="ring-2 ring-ring ring-offset-2 ring-offset-card">
                  Focus
                </Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button variant="ghost" disabled>
                  Disabled
                </Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Button variant=&quot;subtle&quot; &rarr; shadcn: Button variant=&quot;ghost&quot;
          </p>
        </div>
      </ShowcaseSection>

      {/* 1e. Button — Light / Secondary */}
      <ShowcaseSection
        title="Button &mdash; Light / Secondary"
        description="Tinted background with matching text."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#e7f5ff] text-[#1c7ed6] transition-colors">
                  Default
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#d0ebff] text-[#1c7ed6]">
                  Hover
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#a5d8ff] text-[#1c7ed6]">
                  Active
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#e7f5ff] text-[#1c7ed6] ring-2 ring-[#228be6] ring-offset-2 ring-offset-white">
                  Focus
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="inline-flex items-center justify-center h-9 px-4 rounded text-sm font-semibold bg-[#e7f5ff] text-[#1c7ed6] opacity-50 cursor-not-allowed"
                  disabled
                >
                  Disabled
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button variant="secondary">Default</Button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Button variant="secondary" className="bg-secondary-hover">
                  Hover
                </Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button variant="secondary" className="bg-secondary-hover brightness-95">
                  Active
                </Button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <Button variant="secondary" className="ring-2 ring-ring ring-offset-2 ring-offset-card">
                  Focus
                </Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Button variant=&quot;light&quot; &rarr; shadcn: Button variant=&quot;secondary&quot;
          </p>
        </div>
      </ShowcaseSection>

      {/* 1f. ActionIcon / Icon Button */}
      <ShowcaseSection
        title="ActionIcon / Icon Button"
        description="Square icon-only button."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <button className="w-9 h-9 inline-flex items-center justify-center bg-transparent border border-[#ced4da] rounded text-[#868e96] transition-colors">
                  <IconSettings stroke={1.75}className="size-4" />
                </button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <button className="w-9 h-9 inline-flex items-center justify-center bg-[#f8f9fa] border border-[#ced4da] rounded text-[#868e96]">
                  <IconSearch stroke={1.75}className="size-4" />
                </button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <button className="w-9 h-9 inline-flex items-center justify-center bg-[#f1f3f5] border border-[#ced4da] rounded text-[#868e96]">
                  <IconMail stroke={1.75}className="size-4" />
                </button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <button className="w-9 h-9 inline-flex items-center justify-center bg-transparent border border-[#ced4da] rounded text-[#868e96] ring-2 ring-[#228be6] ring-offset-2 ring-offset-white">
                  <IconStar stroke={1.75}className="size-4" />
                </button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <button
                  className="w-9 h-9 inline-flex items-center justify-center bg-transparent border border-[#ced4da] rounded text-[#868e96] opacity-50 cursor-not-allowed"
                  disabled
                >
                  <IconTrash stroke={1.75}className="size-4" />
                </button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <Button variant="ghost" size="icon">
                  <IconSettings stroke={1.75}className="size-4" />
                </Button>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Button variant="ghost" size="icon" className="bg-secondary">
                  <IconSearch stroke={1.75}className="size-4" />
                </Button>
                <StateLabel>Hover</StateLabel>
              </div>
              <div>
                <Button variant="ghost" size="icon" className="bg-secondary brightness-95">
                  <IconMail stroke={1.75}className="size-4" />
                </Button>
                <StateLabel>Active</StateLabel>
              </div>
              <div>
                <Button variant="ghost" size="icon" className="ring-2 ring-ring ring-offset-2 ring-offset-card">
                  <IconStar stroke={1.75}className="size-4" />
                </Button>
                <StateLabel>Focus</StateLabel>
              </div>
              <div>
                <Button variant="ghost" size="icon" disabled>
                  <IconTrash stroke={1.75}className="size-4" />
                </Button>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: ActionIcon variant=&quot;default&quot; &rarr; shadcn: Button variant=&quot;ghost&quot; size=&quot;icon&quot;
          </p>
        </div>
      </ShowcaseSection>

      {/* 1g. ActionIcon — Round */}
      <ShowcaseSection
        title="ActionIcon &mdash; Round"
        description="Fully circular icon buttons used for subject categories."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#e7f5ff] text-[#228be6] inline-flex items-center justify-center">
                  <IconHome stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Home</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#fff4e6] text-[#e8590c] inline-flex items-center justify-center">
                  <IconStar stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Favorites</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#ebfbee] text-[#2f9e44] inline-flex items-center justify-center">
                  <IconMessage stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Chat</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-end">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary inline-flex items-center justify-center">
                  <IconHome stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Home</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 inline-flex items-center justify-center">
                  <IconStar stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Favorites</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 inline-flex items-center justify-center">
                  <IconMessage stroke={1.75}className="size-5" />
                </div>
                <StateLabel>Chat</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: ActionIcon radius=&quot;xl&quot; &rarr; Tailwind: rounded-full + bg-primary/10
          </p>
        </div>
      </ShowcaseSection>

      {/* ============================================================ */}
      {/*  SECTION 2: FORM CONTROLS                                    */}
      {/* ============================================================ */}

      {/* 2a. TextInput */}
      <ShowcaseSection
        title="TextInput / Input"
        description="Standard text input with label."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-[#212529] mb-1">Email</label>
                <input
                  className="h-9 w-full max-w-[220px] rounded border border-[#ced4da] bg-white px-3 text-sm text-[#212529] placeholder-[#adb5bd]"
                  placeholder="your@email.com"
                  readOnly
                />
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <input
                  className="h-9 w-full max-w-[220px] rounded border-[#228be6] ring-1 ring-[#228be6] bg-white px-3 text-sm text-[#212529] placeholder-[#adb5bd] border"
                  placeholder="Focused..."
                  readOnly
                />
                <StateLabel>Focused</StateLabel>
              </div>
              <div>
                <input
                  className="h-9 w-full max-w-[220px] rounded border border-[#ced4da] bg-white px-3 text-sm text-[#212529]"
                  value="kurt@flintk12.com"
                  readOnly
                />
                <StateLabel>Filled</StateLabel>
              </div>
              <div>
                <input
                  className="h-9 w-full max-w-[220px] rounded border border-[#ced4da] bg-[#f8f9fa] px-3 text-sm text-[#212529] opacity-60 cursor-not-allowed"
                  value="Disabled"
                  disabled
                />
                <StateLabel>Disabled</StateLabel>
              </div>
              <div>
                <input
                  className="h-9 w-full max-w-[220px] rounded border-[#fa5252] ring-1 ring-[#fa5252] bg-white px-3 text-sm text-[#212529] border"
                  value="invalid"
                  readOnly
                />
                <p className="text-[11px] text-[#fa5252] mt-0.5">Invalid email address</p>
                <StateLabel>Error</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-3">
              <div>
                <Label className="mb-1">Email</Label>
                <Input className="max-w-[220px]" placeholder="your@email.com" readOnly />
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Input
                  className="max-w-[220px] border-ring ring-1 ring-ring"
                  placeholder="Focused..."
                  readOnly
                />
                <StateLabel>Focused</StateLabel>
              </div>
              <div>
                <Input className="max-w-[220px]" value="kurt@flintk12.com" readOnly />
                <StateLabel>Filled</StateLabel>
              </div>
              <div>
                <Input className="max-w-[220px]" value="Disabled" disabled />
                <StateLabel>Disabled</StateLabel>
              </div>
              <div>
                <Input
                  className="max-w-[220px] border-destructive ring-1 ring-destructive"
                  value="invalid"
                  readOnly
                />
                <p className="text-[11px] text-destructive mt-0.5">Invalid email address</p>
                <StateLabel>Error</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: TextInput &rarr; shadcn: Input + Label
          </p>
        </div>
      </ShowcaseSection>

      {/* 2b. Textarea */}
      <ShowcaseSection title="Textarea" description="Multi-line text input.">
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-3">
              <div>
                <textarea
                  className="w-full max-w-[280px] min-h-[80px] rounded border border-[#ced4da] bg-white px-3 py-2 text-sm text-[#212529] placeholder-[#adb5bd] resize-y"
                  placeholder="Write your message..."
                  readOnly
                />
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <textarea
                  className="w-full max-w-[280px] min-h-[80px] rounded border border-[#228be6] ring-1 ring-[#228be6] bg-white px-3 py-2 text-sm text-[#212529] resize-y"
                  placeholder="Focused..."
                  readOnly
                />
                <StateLabel>Focused</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-3">
              <div>
                <Textarea
                  className="max-w-[280px]"
                  placeholder="Write your message..."
                  readOnly
                />
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <Textarea
                  className="max-w-[280px] border-ring ring-1 ring-ring"
                  placeholder="Focused..."
                  readOnly
                />
                <StateLabel>Focused</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Textarea &rarr; shadcn: Textarea
          </p>
        </div>
      </ShowcaseSection>

      {/* 2c. Select */}
      <ShowcaseSection
        title="Select / Dropdown"
        description="Dropdown selection control."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-3">
              <div>
                <div className="h-9 w-full max-w-[220px] rounded border border-[#ced4da] bg-white px-3 text-sm text-[#adb5bd] inline-flex items-center justify-between cursor-pointer">
                  <span>Select a subject</span>
                  <IconChevronDown stroke={1.75}className="size-4 text-[#868e96]" />
                </div>
                <StateLabel>Default</StateLabel>
              </div>
              <div>
                <div className="h-9 w-full max-w-[220px] rounded border border-[#228be6] ring-1 ring-[#228be6] bg-white px-3 text-sm text-[#adb5bd] inline-flex items-center justify-between cursor-pointer">
                  <span>Select a subject</span>
                  <IconChevronDown stroke={1.75}className="size-4 text-[#868e96]" />
                </div>
                <StateLabel>Focused</StateLabel>
              </div>
              <div>
                <div className="h-9 w-full max-w-[220px] rounded border border-[#ced4da] bg-white px-3 text-sm text-[#212529] inline-flex items-center justify-between">
                  <span>6th Grade Math</span>
                  <IconChevronDown stroke={1.75}className="size-4 text-[#868e96]" />
                </div>
                <StateLabel>Selected</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-3">
              <div className="max-w-[220px]">
                <Select value={selectValue} onValueChange={setSelectValue}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="math">6th Grade Math</SelectItem>
                    <SelectItem value="english">AP English</SelectItem>
                    <SelectItem value="physics">11th Grade Physics</SelectItem>
                  </SelectContent>
                </Select>
                <StateLabel>Functional</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Select &rarr; shadcn: Select (Radix-based)
          </p>
        </div>
      </ShowcaseSection>

      {/* 2d. Checkbox */}
      <ShowcaseSection title="Checkbox" description="Toggle options on or off.">
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-6 items-end">
              <div className="flex flex-col items-center">
                <div className="w-[18px] h-[18px] rounded-sm border-2 border-[#ced4da] bg-white" />
                <StateLabel>Unchecked</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[18px] h-[18px] rounded-sm bg-[#228be6] inline-flex items-center justify-center">
                  <IconCheck stroke={1.75}className="size-3 text-white" strokeWidth={3} />
                </div>
                <StateLabel>Checked</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[18px] h-[18px] rounded-sm border-2 border-[#ced4da] bg-[#f8f9fa] opacity-50" />
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-6 items-end">
              <div className="flex flex-col items-center">
                <Checkbox />
                <StateLabel>Unchecked</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <Checkbox checked />
                <StateLabel>Checked</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <Checkbox disabled />
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Checkbox color=&quot;blue&quot; &rarr; shadcn: Checkbox (primary color)
          </p>
        </div>
      </ShowcaseSection>

      {/* 2e. Switch */}
      <ShowcaseSection
        title="Switch / Toggle"
        description="Binary on/off control."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-6 items-end">
              <div className="flex flex-col items-center">
                <div className="w-[42px] h-[22px] rounded-full bg-[#dee2e6] relative">
                  <div className="w-[18px] h-[18px] rounded-full bg-white absolute left-[2px] top-[2px] shadow-sm" />
                </div>
                <StateLabel>Off</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[42px] h-[22px] rounded-full bg-[#228be6] relative">
                  <div className="w-[18px] h-[18px] rounded-full bg-white absolute right-[2px] top-[2px] shadow-sm" />
                </div>
                <StateLabel>On</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[42px] h-[22px] rounded-full bg-[#dee2e6] relative opacity-50">
                  <div className="w-[18px] h-[18px] rounded-full bg-white absolute left-[2px] top-[2px] shadow-sm" />
                </div>
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-6 items-end">
              <div className="flex flex-col items-center">
                <Switch />
                <StateLabel>Off</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <Switch checked />
                <StateLabel>On</StateLabel>
              </div>
              <div className="flex flex-col items-center">
                <Switch disabled />
                <StateLabel>Disabled</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Switch color=&quot;blue&quot; &rarr; shadcn: Switch (primary color)
          </p>
        </div>
      </ShowcaseSection>

      {/* ============================================================ */}
      {/*  SECTION 3: DATA DISPLAY                                     */}
      {/* ============================================================ */}

      {/* 3a. Badge Variants */}
      <ShowcaseSection
        title="Badge Variants"
        description="All badge types from the live app."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex flex-col items-center gap-1">
                <span className="bg-[#e7f5ff] text-[#1971c2] text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                  ACTIVITY
                </span>
                <StateLabel>Default</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="bg-[#ebfbee] text-[#2f9e44] text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                  LIVE
                </span>
                <StateLabel>Live</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="border border-[#dee2e6] text-[#868e96] text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                  FOR TEACHERS
                </span>
                <StateLabel>Outline</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="bg-[#fff9db] text-[#e67700] text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                  EXPERIMENTAL
                </span>
                <StateLabel>Warning</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="bg-[#fa5252] text-white rounded-full w-5 h-5 text-[10px] inline-flex items-center justify-center font-bold">
                  2
                </span>
                <StateLabel>Count</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="bg-[#e7f5ff] text-[#1c7ed6] rounded-md px-2 py-0.5 text-[11px]">
                  6th Grade Math
                </span>
                <StateLabel>Subject</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex flex-col items-center gap-1">
                <Badge>ACTIVITY</Badge>
                <StateLabel>Default</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Badge className="bg-green-100 text-green-700 border-0">LIVE</Badge>
                <StateLabel>Live</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Badge variant="outline">FOR TEACHERS</Badge>
                <StateLabel>Outline</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Badge className="bg-yellow-100 text-yellow-700 border-0">EXPERIMENTAL</Badge>
                <StateLabel>Warning</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="bg-destructive text-white rounded-full w-5 h-5 text-[10px] inline-flex items-center justify-center font-bold">
                  2
                </span>
                <StateLabel>Count</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Badge variant="secondary">6th Grade Math</Badge>
                <StateLabel>Subject</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Badge variant=&quot;light/filled/outline&quot; &rarr; shadcn: Badge default/secondary/outline + className overrides
          </p>
        </div>
      </ShowcaseSection>

      {/* 3b. Avatar */}
      <ShowcaseSection title="Avatar" description="User avatar with image and fallback.">
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-[#228be6] text-white inline-flex items-center justify-center text-xs font-semibold">
                  KJ
                </div>
                <StateLabel>32px</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-[#228be6] text-white inline-flex items-center justify-center text-sm font-semibold">
                  KJ
                </div>
                <StateLabel>40px</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-[#228be6] text-white inline-flex items-center justify-center text-base font-semibold">
                  KJ
                </div>
                <StateLabel>48px</StateLabel>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex flex-col items-center gap-1">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">KJ</AvatarFallback>
                </Avatar>
                <StateLabel>32px</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="text-sm">KJ</AvatarFallback>
                </Avatar>
                <StateLabel>40px</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="text-base">KJ</AvatarFallback>
                </Avatar>
                <StateLabel>48px</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Avatar radius=&quot;xl&quot; color=&quot;blue&quot; &rarr; shadcn: Avatar + AvatarFallback
          </p>
        </div>
      </ShowcaseSection>

      {/* 3c. Card */}
      <ShowcaseSection
        title="Card"
        description="Activity card, metric card, and chat card."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="max-w-[320px]">
              <div className="bg-white border border-[#dee2e6] rounded shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">&#x1f3f0;</span>
                  <h3 className="text-sm font-semibold text-[#212529]">French Restaurant</h3>
                </div>
                <div className="bg-[#f8f9fa] rounded-lg p-3 mb-3">
                  <p className="text-xs text-[#495057]">
                    Welcome! You are ordering at a French restaurant. Practice ordering food in French.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="bg-[#e7f5ff] text-[#1c7ed6] rounded-md px-2 py-0.5 text-[10px] font-medium">
                    6th Grade French
                  </span>
                  <span className="text-[10px] text-[#868e96]">Updated 2h ago</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="max-w-[320px]">
              <div className="bg-card border border-border rounded-xl shadow-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">&#x1f3f0;</span>
                  <h3 className="text-sm font-semibold text-foreground">French Restaurant</h3>
                </div>
                <div className="bg-secondary rounded-lg p-3 mb-3">
                  <p className="text-xs text-muted-foreground">
                    Welcome! You are ordering at a French restaurant. Practice ordering food in French.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px]">6th Grade French</Badge>
                  <span className="text-[10px] text-muted-foreground">Updated 2h ago</span>
                </div>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Paper shadow=&quot;xs&quot; &rarr; shadcn: Card (bg-card, rounded-xl, shadow-sm)
          </p>
        </div>
      </ShowcaseSection>

      {/* 3d. Skeleton */}
      <ShowcaseSection
        title="Skeleton / Loading"
        description="Loading placeholder states."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-3 max-w-[280px]">
              <div className="h-4 w-48 bg-[#e9ecef] animate-pulse rounded" />
              <div className="h-3 w-32 bg-[#e9ecef] animate-pulse rounded" />
              <div className="h-3 w-64 bg-[#e9ecef] animate-pulse rounded" />
              <div className="flex gap-2 items-center">
                <div className="w-8 h-8 rounded-full bg-[#e9ecef] animate-pulse" />
                <div className="space-y-1.5">
                  <div className="h-3 w-24 bg-[#e9ecef] animate-pulse rounded" />
                  <div className="h-2.5 w-16 bg-[#e9ecef] animate-pulse rounded" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-3 max-w-[280px]">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-64" />
              <div className="flex gap-2 items-center">
                <Skeleton className="w-8 h-8 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-2.5 w-16" />
                </div>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Skeleton &rarr; shadcn: Skeleton (animate-pulse)
          </p>
        </div>
      </ShowcaseSection>

      {/* 3e. Table Row */}
      <ShowcaseSection
        title="Table Row"
        description="Member list table row."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-[#dee2e6]">
                    <td className="py-2.5 pr-3">
                      <div className="w-[18px] h-[18px] rounded-sm border-2 border-[#ced4da] bg-white" />
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#228be6] text-white inline-flex items-center justify-center text-xs font-semibold shrink-0">
                          KJ
                        </div>
                        <div>
                          <p className="text-[#212529] font-medium text-sm">Kurt Jeske</p>
                          <p className="text-[#868e96] text-xs">kurt@flintk12.com</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="bg-[#e7f5ff] text-[#1c7ed6] text-[10px] font-medium px-2 py-0.5 rounded-full">
                        Admin
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-1">
                        <button className="w-7 h-7 inline-flex items-center justify-center rounded text-[#868e96] hover:bg-[#f8f9fa]">
                          <IconDots stroke={1.75}className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-2.5 pr-3">
                      <Checkbox />
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="text-xs">KJ</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-foreground font-medium text-sm">Kurt Jeske</p>
                          <p className="text-muted-foreground text-xs">kurt@flintk12.com</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge variant="secondary" className="text-[10px]">Admin</Badge>
                    </td>
                    <td className="py-2.5">
                      <Button variant="ghost" size="icon-xs">
                        <IconDots stroke={1.75}className="size-4" />
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Table + Avatar + Badge &rarr; shadcn: native table + Avatar + Badge + Checkbox
          </p>
        </div>
      </ShowcaseSection>

      {/* ============================================================ */}
      {/*  SECTION 4: OVERLAYS & FEEDBACK                              */}
      {/* ============================================================ */}

      {/* 4a. Alert Banner */}
      <ShowcaseSection
        title="Alert Banner"
        description="Informational and destructive alert banners."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-3">
              <div className="bg-[#e7f5ff] border border-[#228be6]/20 rounded-lg p-4 flex gap-3">
                <IconInfoCircle stroke={1.75}className="size-5 text-[#228be6] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1c7ed6]">New feature available</p>
                  <p className="text-xs text-[#1c7ed6]/80 mt-0.5">
                    You can now export activities as PDF. Check the activity menu for the new option.
                  </p>
                </div>
              </div>
              <div className="bg-[#fff5f5] border border-[#fa5252]/20 rounded-lg p-4 flex gap-3">
                <IconAlertCircle stroke={1.75}className="size-5 text-[#fa5252] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#e03131]">Action required</p>
                  <p className="text-xs text-[#e03131]/80 mt-0.5">
                    Your subscription expires in 3 days. Please update your billing information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-3">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex gap-3">
                <IconInfoCircle stroke={1.75}className="size-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">New feature available</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    You can now export activities as PDF. Check the activity menu for the new option.
                  </p>
                </div>
              </div>
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4 flex gap-3">
                <IconAlertCircle stroke={1.75}className="size-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-destructive">Action required</p>
                  <p className="text-xs text-destructive/80 mt-0.5">
                    Your subscription expires in 3 days. Please update your billing information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Alert color=&quot;blue/red&quot; &rarr; shadcn: custom Alert with primary/destructive theming
          </p>
        </div>
      </ShowcaseSection>

      {/* 4b. Tooltip */}
      <ShowcaseSection
        title="Tooltip"
        description="Contextual information on hover."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex flex-col items-start gap-4">
              <div className="relative inline-block">
                <button className="w-9 h-9 inline-flex items-center justify-center bg-transparent border border-[#ced4da] rounded text-[#868e96]">
                  <IconPin stroke={1.75}className="size-4" />
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 bg-[#212529] text-white text-xs px-2.5 py-1.5 rounded-md whitespace-nowrap shadow-lg">
                  Pin activity
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-[#212529] rotate-45" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex flex-col items-start gap-4">
              <div className="relative inline-block">
                <Button variant="ghost" size="icon">
                  <IconPin stroke={1.75}className="size-4" />
                </Button>
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 bg-foreground text-background text-xs px-2.5 py-1.5 rounded-md whitespace-nowrap shadow-lg">
                  Pin activity
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-foreground rotate-45" />
                </div>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Tooltip &rarr; shadcn: Tooltip (Radix) with bg-foreground text-background
          </p>
        </div>
      </ShowcaseSection>

      {/* 4c. Loading States */}
      <ShowcaseSection
        title="Loading States"
        description="Spinner and dot animations."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  <div
                    className="w-2 h-2 rounded-full bg-[#228be6]"
                    style={{
                      animation: "componentsBounce 1.4s infinite ease-in-out both",
                      animationDelay: "0s",
                    }}
                  />
                  <div
                    className="w-2 h-2 rounded-full bg-[#228be6]"
                    style={{
                      animation: "componentsBounce 1.4s infinite ease-in-out both",
                      animationDelay: "0.16s",
                    }}
                  />
                  <div
                    className="w-2 h-2 rounded-full bg-[#228be6]"
                    style={{
                      animation: "componentsBounce 1.4s infinite ease-in-out both",
                      animationDelay: "0.32s",
                    }}
                  />
                </div>
                <StateLabel>Dots</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-5 h-5 border-2 border-[#228be6] border-t-transparent rounded-full"
                  style={{ animation: "componentsSpin 0.6s linear infinite" }}
                />
                <StateLabel>Spinner</StateLabel>
              </div>
            </div>
            {/* Inline keyframes via a style element inside a div */}
            <div
              dangerouslySetInnerHTML={{
                __html: `<style>
                  @keyframes componentsBounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
                  @keyframes componentsSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                </style>`,
              }}
            />
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <IconLoader2 stroke={1.75}className="size-5 animate-spin text-primary" />
                <StateLabel>Spinner</StateLabel>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
                <StateLabel>Dots</StateLabel>
              </div>
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Loader type=&quot;dots/oval&quot; &rarr; Lucide: Loader2 animate-spin
          </p>
        </div>
      </ShowcaseSection>

      {/* ============================================================ */}
      {/*  SECTION 5: NAVIGATION ELEMENTS                              */}
      {/* ============================================================ */}

      {/* 5a. Tabs */}
      <ShowcaseSection
        title="Tabs"
        description="Underline-style tab navigation."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex gap-0 border-b border-[#dee2e6]">
              {["All", "Admins", "Teachers", "Students", "Unassigned"].map((tab, i) => (
                <button
                  key={tab}
                  className={`px-4 pb-2 text-sm transition-colors ${
                    i === 0
                      ? "text-[#212529] border-b-2 border-[#228be6] font-semibold"
                      : "text-[#868e96]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="admins">Admins</TabsTrigger>
                <TabsTrigger value="teachers">Teachers</TabsTrigger>
                <TabsTrigger value="students">Students</TabsTrigger>
                <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Tabs variant=&quot;default&quot; &rarr; shadcn: Tabs + TabsList + TabsTrigger
          </p>
        </div>
      </ShowcaseSection>

      {/* 5b. Breadcrumb */}
      <ShowcaseSection
        title="Breadcrumb"
        description="Navigation path indicator."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <nav className="flex items-center gap-1.5 text-sm">
              <span className="text-[#228be6] cursor-pointer hover:underline">Home</span>
              <span className="text-[#868e96]">&gt;</span>
              <span className="text-[#228be6] cursor-pointer hover:underline">6th Grade Math</span>
              <span className="text-[#868e96]">&gt;</span>
              <span className="text-[#212529] font-medium">French Restaurant</span>
            </nav>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <nav className="flex items-center gap-1.5 text-sm">
              <span className="text-primary cursor-pointer hover:underline">Home</span>
              <IconChevronRight stroke={1.75}className="size-3.5 text-muted-foreground" />
              <span className="text-primary cursor-pointer hover:underline">6th Grade Math</span>
              <IconChevronRight stroke={1.75}className="size-3.5 text-muted-foreground" />
              <span className="text-foreground font-medium">French Restaurant</span>
            </nav>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Breadcrumbs separator=&quot;&gt;&quot; &rarr; shadcn: Breadcrumb with ChevronRight icons
          </p>
        </div>
      </ShowcaseSection>

      {/* 5c. Divider with Label */}
      <ShowcaseSection
        title="Divider with Label"
        description="Section separator with centered text."
      >
        <ComparisonGrid>
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-6">
              <div className="relative flex items-center">
                <div className="flex-grow border-t border-[#dee2e6]" />
                <span className="mx-4 text-xs text-[#868e96]">Or</span>
                <div className="flex-grow border-t border-[#dee2e6]" />
              </div>
              <div className="border-t border-[#dee2e6]" />
            </div>
          </div>

          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-6">
              <div className="relative flex items-center">
                <div className="flex-grow border-t border-border" />
                <span className="mx-4 text-xs text-muted-foreground">Or</span>
                <div className="flex-grow border-t border-border" />
              </div>
              <Separator />
            </div>
          </div>
        </ComparisonGrid>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine: Divider label=&quot;Or&quot; &rarr; shadcn: Separator + custom label pattern
          </p>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
