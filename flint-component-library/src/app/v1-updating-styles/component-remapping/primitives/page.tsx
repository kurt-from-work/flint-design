"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { IconHome, IconSearch, IconSettings, IconMessage, IconChartBar, IconUsers } from "@tabler/icons-react";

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

function TypeSample({
  label,
  meta,
  style,
  className,
  children,
}: {
  label: string;
  meta: string;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <span className="text-[9px] text-muted-foreground/50 font-mono block mb-0.5">{label}</span>
      <p style={style} className={className}>
        {children}
      </p>
      <span className="text-[9px] text-muted-foreground/50 font-mono block mt-0.5">{meta}</span>
    </div>
  );
}

const SYSTEM_FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO_FONT =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

/* ------------------------------------------------------------------ */
/*  Icon helper                                                       */
/* ------------------------------------------------------------------ */

const ICONS = [IconHome, IconSearch, IconSettings, IconMessage, IconChartBar, IconUsers] as const;
const ICON_LABELS = ["Home", "Search", "Settings", "Chat", "Chart", "Users"];

function IconRow({
  sizePx,
  sizeClass,
  label,
  strokeWidth,
}: {
  sizePx: number;
  sizeClass: string;
  label: string;
  strokeWidth: number;
}) {
  return (
    <div className="mb-4">
      <p className="text-[10px] text-muted-foreground mb-2">
        {sizePx}px ({label})
      </p>
      <div className="flex items-center gap-4">
        {ICONS.map((Icon, i) => (
          <div key={ICON_LABELS[i]} className="flex flex-col items-center gap-1">
            <Icon className={sizeClass} strokeWidth={strokeWidth} />
            <span className="text-[9px] text-muted-foreground/60">{ICON_LABELS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function PrimitivesPage() {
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
          Primitives
        </h1>
        <p className="text-muted-foreground text-lg">
          The atomic design tokens and foundational elements &mdash; typography, icons, spacing, and
          shape.
        </p>
      </div>

      {/* ------------------------------------------------------------ */}
      {/*  1. Typography                                                */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection title="Typography" description="Font families, sizes, and text styling.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>

            <TypeSample
              label="Display heading"
              meta={`System font stack \u00b7 700 \u00b7 2rem`}
              style={{ fontFamily: SYSTEM_FONT, fontSize: "2rem", fontWeight: 700 }}
            >
              The future of learning
            </TypeSample>

            <TypeSample
              label="Section heading"
              meta={`System font stack \u00b7 600 \u00b7 1.25rem`}
              style={{ fontFamily: SYSTEM_FONT, fontSize: "1.25rem", fontWeight: 600 }}
            >
              Activities Overview
            </TypeSample>

            <TypeSample
              label="Body text"
              meta={`System font stack \u00b7 400 \u00b7 0.875rem`}
              style={{ fontFamily: SYSTEM_FONT, fontSize: "0.875rem", fontWeight: 400 }}
            >
              Sparky helps teachers create engaging activities for students.
            </TypeSample>

            <TypeSample
              label="Caption text"
              meta={`System font stack \u00b7 400 \u00b7 0.75rem`}
              style={{ fontFamily: SYSTEM_FONT, fontSize: "0.75rem", fontWeight: 400, color: "#868e96" }}
            >
              Last updated 2 hours ago
            </TypeSample>

            <TypeSample
              label="Monospace"
              meta={`Monospace stack \u00b7 400 \u00b7 0.75rem`}
              style={{ fontFamily: MONO_FONT, fontSize: "0.75rem" }}
            >
              {`const activity = getActivity()`}
            </TypeSample>
          </div>

          {/* Updated */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>

            <TypeSample
              label="Display heading"
              meta={`var(--font-display) \u00b7 700 \u00b7 2rem`}
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700 }}
              className="tracking-tight"
            >
              The future of learning
            </TypeSample>

            <TypeSample
              label="Section heading"
              meta={`var(--font-display) \u00b7 600 \u00b7 1.25rem`}
              style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 600 }}
            >
              Activities Overview
            </TypeSample>

            <TypeSample
              label="Body text"
              meta={`var(--font-sans) Inter \u00b7 400 \u00b7 0.875rem`}
              className="font-sans"
              style={{ fontSize: "0.875rem", fontWeight: 400 }}
            >
              Sparky helps teachers create engaging activities for students.
            </TypeSample>

            <TypeSample
              label="Caption text"
              meta={`var(--font-sans) Inter \u00b7 400 \u00b7 0.75rem`}
              className="font-sans text-muted-foreground"
              style={{ fontSize: "0.75rem" }}
            >
              Last updated 2 hours ago
            </TypeSample>

            <TypeSample
              label="Monospace"
              meta={`var(--font-mono) Geist Mono \u00b7 400 \u00b7 0.75rem`}
              className="font-mono"
              style={{ fontSize: "0.75rem" }}
            >
              {`const activity = getActivity()`}
            </TypeSample>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine --mantine-font-family &rarr; Tailwind font-sans (Inter)
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  2. Icon System                                               */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection title="Icon System" description="Tabler icons at two stroke weights.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <IconRow sizePx={14} sizeClass="size-3.5" label="sidebar" strokeWidth={1.5} />
            <IconRow sizePx={16} sizeClass="size-4" label="default" strokeWidth={1.5} />
            <IconRow sizePx={20} sizeClass="size-5" label="large" strokeWidth={1.5} />
            <p className="text-[9px] text-muted-foreground/50 font-mono mt-2">
              strokeWidth: 1.5 (Tabler default)
            </p>
          </div>

          {/* Updated */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <IconRow sizePx={14} sizeClass="size-3.5" label="sidebar" strokeWidth={1.75} />
            <IconRow sizePx={16} sizeClass="size-4" label="default" strokeWidth={1.75} />
            <IconRow sizePx={20} sizeClass="size-5" label="large" strokeWidth={1.75} />
            <p className="text-[9px] text-muted-foreground/50 font-mono mt-2">
              strokeWidth: 1.75 (brand weight)
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            @tabler/icons-react: strokeWidth 1.5 (v1) &rarr; 1.75 (brand update)
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  3. Spacing & Layout                                          */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection title="Spacing & Layout" description="Spacing tokens and layout primitives.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current - Mantine spacing */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="space-y-2">
              {[
                { label: "xs", value: "0.625rem" },
                { label: "sm", value: "0.75rem" },
                { label: "md", value: "1rem" },
                { label: "lg", value: "1.25rem" },
                { label: "xl", value: "2rem" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="text-[10px] font-mono w-6 text-muted-foreground">{s.label}</span>
                  <div
                    className="h-4 bg-[#228be6]/20 border border-[#228be6]/40 rounded-sm"
                    style={{ width: s.value }}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Updated - Tailwind spacing */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="space-y-2">
              {[
                { label: "gap-2", value: "0.5rem" },
                { label: "gap-3", value: "0.75rem" },
                { label: "gap-4", value: "1rem" },
                { label: "gap-5", value: "1.25rem" },
                { label: "gap-6", value: "1.5rem" },
                { label: "gap-8", value: "2rem" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="text-[10px] font-mono w-10 text-muted-foreground">
                    {s.label}
                  </span>
                  <div
                    className="h-4 bg-primary/20 border border-primary/40 rounded-sm"
                    style={{ width: s.value }}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine spacing.xs/sm/md/lg/xl &rarr; Tailwind gap-2/3/4/5/6/8
          </p>
        </div>
      </ShowcaseSection>

      {/* ------------------------------------------------------------ */}
      {/*  4. Border Radius & Shadows                                   */}
      {/* ------------------------------------------------------------ */}
      <ShowcaseSection
        title="Border Radius & Shadows"
        description="Shape and elevation primitives."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current - Mantine radius */}
          <div>
            <ColumnLabel>Current (app.flintk12.com)</ColumnLabel>
            <div className="flex items-end gap-4 flex-wrap">
              {[
                { cls: "rounded-[0.25rem]", label: "default (4px)" },
                { cls: "rounded-[0.5rem]", label: "md (8px)" },
                { cls: "rounded-[1rem]", label: "lg (16px)" },
                { cls: "rounded-full", label: "xl (full)" },
              ].map((r) => (
                <div key={r.label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-16 h-16 bg-[#e7f5ff] border border-[#dee2e6] ${r.cls}`}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{r.label}</span>
                </div>
              ))}
            </div>

            {/* Mantine Shadows */}
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mt-6 mb-3">
              Shadows
            </p>
            <div className="flex items-end gap-4 flex-wrap">
              {[
                {
                  cls: "shadow-[0_1px_3px_rgba(0,0,0,0.05)]",
                  label: "default",
                },
                {
                  cls: "shadow-[0_1px_3px_rgba(0,0,0,0.05),0_28px_23px_-7px_rgba(0,0,0,0.1)]",
                  label: "elevated",
                },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-24 h-16 bg-white dark:bg-card rounded-lg ${s.cls}`}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Updated - Tailwind / shadcn radius */}
          <div>
            <ColumnLabel>Updated (Brand Update)</ColumnLabel>
            <div className="flex items-end gap-4 flex-wrap">
              {[
                { cls: "rounded-md", label: "rounded-md (6px)" },
                { cls: "rounded-lg", label: "rounded-lg (8px)" },
                { cls: "rounded-xl", label: "rounded-xl (12px)" },
                { cls: "rounded-full", label: "rounded-full" },
              ].map((r) => (
                <div key={r.label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-16 h-16 bg-secondary border border-border ${r.cls}`}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{r.label}</span>
                </div>
              ))}
            </div>

            {/* Tailwind Shadows */}
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mt-6 mb-3">
              Shadows
            </p>
            <div className="flex items-end gap-4 flex-wrap">
              {[
                { cls: "shadow-sm", label: "shadow-sm" },
                { cls: "shadow-md", label: "shadow-md" },
                { cls: "shadow-lg", label: "shadow-lg" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-24 h-16 bg-white dark:bg-card rounded-lg ${s.cls}`}
                  />
                  <span className="text-[9px] text-muted-foreground/60">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-4">
          <p className="text-[10px] text-muted-foreground font-mono">
            Mantine radius.md/lg &rarr; Tailwind rounded-lg/xl &middot; Mantine shadow &rarr;
            Tailwind shadow-sm/md/lg
          </p>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
