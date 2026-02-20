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
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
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
    </ShowcaseLayout>
  );
}
