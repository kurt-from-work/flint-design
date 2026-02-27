"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function StatusPage() {
  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Status &amp; Loading
      </h1>
      <p className="text-muted-foreground mb-8">
        Badges, progress bars, spinners, and skeleton placeholders for indicating state.
      </p>

      <ShowcaseSection title="Badge" description="Small status indicators and labels.">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="status">Status</Badge>
        </div>
        <div className="pt-4 border-t border-border mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-xs text-muted-foreground">
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">default</code> — Neutral label, dark fill</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">outline</code> — Subtle border-only tag</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">success</code> — Green, completed/active states</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">warning</code> — Yellow, pending/caution</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">danger</code> — Red, errors/overdue</p>
            <p><code className="bg-secondary px-1 py-0.5 rounded text-[11px]">status</code> — Blue, informational</p>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Progress" description="A progress bar showing completion state.">
        <div className="space-y-4 max-w-sm">
          <div>
            <p className="text-sm text-muted-foreground mb-2">25%</p>
            <Progress value={25} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">60%</p>
            <Progress value={60} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">100%</p>
            <Progress value={100} />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Spinner" description="A loading spinner indicator.">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Spinner className="size-4" />
            <span className="text-sm text-muted-foreground">Small (16px)</span>
          </div>
          <div className="flex items-center gap-2">
            <Spinner className="size-5" />
            <span className="text-sm text-muted-foreground">Medium (20px)</span>
          </div>
          <div className="flex items-center gap-2">
            <Spinner className="size-6" />
            <span className="text-sm text-muted-foreground">Large (24px)</span>
          </div>
          <Button disabled>
            <Spinner />
            Saving...
          </Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Skeleton" description="Loading placeholder content.">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[min(250px,60vw)]" />
            <Skeleton className="h-4 w-[min(200px,50vw)]" />
          </div>
        </div>
        <div className="mt-4 space-y-3">
          <Skeleton className="h-[125px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </ShowcaseSection>
      {/* Prop Reference */}
      <section className="mb-10 mt-4">
        <h2 className="text-lg font-semibold mb-1">Prop Reference</h2>
        <p className="text-sm text-muted-foreground mb-4">Quick reference for component APIs.</p>

        <h3 className="text-sm font-semibold mb-2">Badge</h3>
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
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;outline&quot; | &quot;success&quot; | &quot;warning&quot; | &quot;danger&quot; | &quot;status&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Visual style</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">size</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;sm&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Badge size</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-sm font-semibold mb-2">Progress</h3>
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
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">value</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">number</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">0</code></td>
                <td className="px-4 py-2 text-muted-foreground">Completion percentage (0–100)</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">max</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">number</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">100</code></td>
                <td className="px-4 py-2 text-muted-foreground">Maximum value</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </ShowcaseLayout>
  );
}
