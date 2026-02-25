"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { IconInfoCircle, IconAlertCircle, IconInbox, IconFileSearch } from "@tabler/icons-react";

export default function MessagingPage() {
  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">Messaging</h1>
      <p className="text-muted-foreground mb-8">
        Alerts, toasts, and empty state placeholders for communicating status to users.
      </p>

      <ShowcaseSection title="Alert" description="Contextual feedback messages.">
        <div className="space-y-3 max-w-lg">
          <Alert>
            <IconInfoCircle className="h-4 w-4" stroke={1.75} />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              You can add components using the shadcn CLI.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <IconAlertCircle className="h-4 w-4" stroke={1.75} />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again.
            </AlertDescription>
          </Alert>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Toast (Sonner)" description="Non-intrusive notification messages.">
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => toast("Activity created successfully.")}
          >
            Default Toast
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Activity published!", {
                description: "Students can now access this activity.",
              })
            }
          >
            Success Toast
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("Failed to save", {
                description: "Please try again.",
              })
            }
          >
            Error Toast
          </Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Empty" description="Placeholder for empty states with icon, title, description, and actions.">
        <div className="grid gap-6 max-w-lg">
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconInbox stroke={1.75} />
              </EmptyMedia>
              <EmptyTitle>No activities yet</EmptyTitle>
              <EmptyDescription>
                Create your first AI-powered learning activity to get started.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>Create Activity</Button>
            </EmptyContent>
          </Empty>
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconFileSearch stroke={1.75} />
              </EmptyMedia>
              <EmptyTitle>No results found</EmptyTitle>
              <EmptyDescription>
                Try adjusting your search or filters to find what you&apos;re looking for.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline">Clear filters</Button>
            </EmptyContent>
          </Empty>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
