"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  IconBold,
  IconItalic,
  IconUnderline,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconMail,
  IconLoader2,
  IconSparkles,
  IconBolt,
  IconCopy,
  IconScissors,
  IconClipboard,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";

export default function ButtonsPage() {
  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Buttons &amp; Toggle
      </h1>
      <p className="text-muted-foreground mb-8">
        Six button variants for every level of emphasis — from the dark default
        for primary actions to ghost for minimal chrome.
      </p>

      <ShowcaseSection title="Button Variants" description="Core button styles for different levels of emphasis.">
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="brand">Brand</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="pt-4 border-t border-border mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-xs text-muted-foreground">
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">default</code> — Dark fill, primary action (most pages)</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">brand</code> — Orange fill, hero CTA only</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">secondary</code> — Subtle fill, secondary actions</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">outline</code> — Border only, tertiary actions</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">ghost</code> — No border, minimal chrome</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">destructive</code> — Red, delete/remove actions</p>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection
        title="Brand Action"
        description="Orange brand button for the single most important CTA on a page. Use sparingly."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="brand">
            <IconSparkles className="w-4 h-4" stroke={1.75} />
            Get Started Free
          </Button>
          <Button variant="brand" size="lg">
            <IconBolt className="w-5 h-5" stroke={1.75} />
            Upgrade to Pro
          </Button>
          <Button variant="brand">
            Subscribe Now
            <IconArrowRight className="w-4 h-4" stroke={1.75} />
          </Button>
        </div>
        <div className="pt-4 border-t border-border mt-6">
          <p className="text-xs font-mono text-muted-foreground/60">
            variant=&quot;brand&quot; — bg-primary (#E84530), white text
          </p>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Button Sizes" description="Three sizes for different density contexts.">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Send email"><IconMail size={16} stroke={1.75} /></Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Button States" description="Interactive states for feedback.">
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button className="ring-2 ring-primary ring-offset-2 ring-offset-card">Focused</Button>
          <Button disabled>
            <IconLoader2 className="animate-spin" stroke={1.75} />
            Loading
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Buttons with Icons" description="Leading and trailing icon patterns.">
        <div className="flex flex-wrap gap-3">
          <Button>
            <IconMail stroke={1.75} /> Login with Email
          </Button>
          <Button variant="outline">
            Next <IconChevronRight stroke={1.75} />
          </Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Button Group" description="Group buttons together with shared borders and separators.">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Horizontal</p>
            <ButtonGroup>
              <Button variant="outline"><IconChevronLeft className="h-4 w-4" stroke={1.75} /></Button>
              <Button variant="outline">Today</Button>
              <Button variant="outline"><IconChevronRight className="h-4 w-4" stroke={1.75} /></Button>
            </ButtonGroup>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">With separators</p>
            <ButtonGroup>
              <Button variant="outline" size="sm"><IconScissors className="h-4 w-4" stroke={1.75} /> Cut</Button>
              <ButtonGroupSeparator />
              <Button variant="outline" size="sm"><IconCopy className="h-4 w-4" stroke={1.75} /> Copy</Button>
              <ButtonGroupSeparator />
              <Button variant="outline" size="sm"><IconClipboard className="h-4 w-4" stroke={1.75} /> Paste</Button>
            </ButtonGroup>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Vertical</p>
            <ButtonGroup orientation="vertical">
              <Button variant="outline">Top</Button>
              <Button variant="outline">Middle</Button>
              <Button variant="outline">Bottom</Button>
            </ButtonGroup>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Toggle" description="A two-state button that can be on or off.">
        <div className="flex flex-wrap gap-3">
          <Toggle aria-label="Toggle bold">
            <IconBold className="h-4 w-4" stroke={1.75} />
          </Toggle>
          <Toggle aria-label="Toggle italic">
            <IconItalic className="h-4 w-4" stroke={1.75} />
          </Toggle>
          <Toggle aria-label="Toggle underline">
            <IconUnderline className="h-4 w-4" stroke={1.75} />
          </Toggle>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Toggle Group" description="A group of toggles — single or multiple selection.">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Single select</p>
            <ToggleGroup type="single" defaultValue="center">
              <ToggleGroupItem value="left" aria-label="Align left">
                <IconAlignLeft className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="Align center">
                <IconAlignCenter className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="Align right">
                <IconAlignRight className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Multiple select</p>
            <ToggleGroup type="multiple" defaultValue={["bold", "italic"]}>
              <ToggleGroupItem value="bold" aria-label="Toggle bold">
                <IconBold className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Toggle italic">
                <IconItalic className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Toggle underline">
                <IconUnderline className="h-4 w-4" stroke={1.75} />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Responsive Patterns" description="Common button layout patterns that adapt to screen size.">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground mb-3">Full-width on mobile, inline on desktop</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="w-full sm:w-auto">Save Changes</Button>
              <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-3">Icon-only on mobile, labeled on desktop</p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="sm:hidden" aria-label="Edit activity"><IconPencil className="h-4 w-4" stroke={1.75} /></Button>
              <Button variant="outline" className="hidden sm:inline-flex"><IconPencil className="h-4 w-4" stroke={1.75} /> Edit Activity</Button>
              <Button variant="outline" size="icon" className="sm:hidden" aria-label="Delete"><IconTrash className="h-4 w-4" stroke={1.75} /></Button>
              <Button variant="destructive" className="hidden sm:inline-flex"><IconTrash className="h-4 w-4" stroke={1.75} /> Delete</Button>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-3">Stacked action group</p>
            <div className="flex flex-col sm:flex-row sm:justify-end gap-2">
              <Button variant="ghost" className="sm:order-1">Cancel</Button>
              <Button variant="outline" className="sm:order-2">Save Draft</Button>
              <Button className="sm:order-3">Publish</Button>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      {/* Prop Reference */}
      <section className="mb-10 mt-4">
        <h2 className="text-lg font-semibold mb-1">Prop Reference</h2>
        <p className="text-sm text-muted-foreground mb-4">Quick reference for component APIs.</p>

        <h3 className="text-sm font-semibold mb-2">Button</h3>
        <div className="rounded-lg border border-border bg-card overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-2 font-medium">Prop</th>
                <th className="text-left px-4 py-2 font-medium">Type</th>
                <th className="text-left px-4 py-2 font-medium">Default</th>
                <th className="text-left px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">variant</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;brand&quot; | &quot;secondary&quot; | &quot;outline&quot; | &quot;ghost&quot; | &quot;destructive&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Visual style</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">size</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;sm&quot; | &quot;lg&quot; | &quot;icon&quot; | &quot;icon-sm&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Button size</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">asChild</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">false</code></td>
                <td className="px-4 py-2 text-muted-foreground">Merge props onto child element</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">disabled</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">false</code></td>
                <td className="px-4 py-2 text-muted-foreground">Disable interaction</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-sm font-semibold mb-2">Toggle</h3>
        <div className="rounded-lg border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-2 font-medium">Prop</th>
                <th className="text-left px-4 py-2 font-medium">Type</th>
                <th className="text-left px-4 py-2 font-medium">Default</th>
                <th className="text-left px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">pressed</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Controlled pressed state</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">defaultPressed</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">false</code></td>
                <td className="px-4 py-2 text-muted-foreground">Initial pressed state</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">onPressedChange</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">{`(pressed: boolean) => void`}</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Callback when toggled</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </ShowcaseLayout>
  );
}
