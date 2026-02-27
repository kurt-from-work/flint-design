"use client";

import { useState } from "react";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FormField,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  IconSearch,
  IconPencil,
  IconShare,
  IconTrash,
} from "@tabler/icons-react";

const activities = [
  {
    emoji: "\u{1F4DD}",
    title: "Creative Writing Workshop",
    description: "Students write a short story using AI prompts",
    status: "Active" as const,
  },
  {
    emoji: "\u{1F52C}",
    title: "Lab Report Review",
    description: "Peer review of biology lab observations",
    status: "Draft" as const,
  },
  {
    emoji: "\u{1F3A8}",
    title: "Art History Timeline",
    description: "Build an interactive timeline of art movements",
    status: "Archived" as const,
  },
];

const statusVariant = {
  Active: "success",
  Draft: "warning",
  Archived: "outline",
} as const;

export default function PatternsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">Patterns</h1>
      <p className="text-muted-foreground mb-8">
        Composed examples showing how components work together in real Flint
        screens.
      </p>

      {/* Pattern 1: Form with Validation */}
      <ShowcaseSection
        title="Form with Validation"
        description="A card form using FormField primitives with error states."
      >
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle>Create Activity</CardTitle>
            <CardDescription>
              Fill in the details for a new learning activity.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField>
              <FormLabel>Activity name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Creative Writing Workshop" aria-invalid />
              </FormControl>
              <FormMessage>Activity name is required.</FormMessage>
            </FormField>
            <FormField>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="history">History</SelectItem>
                    <SelectItem value="art">Art</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormDescription>
                Choose the primary subject area.
              </FormDescription>
            </FormField>
            <FormField>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe what students will do..." />
              </FormControl>
              <FormDescription>
                A brief summary shown to students before they start.
              </FormDescription>
            </FormField>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="secondary">Cancel</Button>
            <Button>Save Activity</Button>
          </CardFooter>
        </Card>
      </ShowcaseSection>

      {/* Pattern 2: List Page with Search & Filters */}
      <ShowcaseSection
        title="List Page with Search & Filters"
        description="Search, filter, and browse a collection of items."
      >
        <div className="max-w-lg space-y-4">
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>
                <IconSearch className="h-4 w-4" stroke={1.75} />
              </InputGroupText>
            </InputGroupAddon>
            <InputGroupInput placeholder="Search activities..." />
          </InputGroup>

          <div className="flex items-center gap-2">
            {["all", "active", "draft", "archived"].map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            Showing 3 of 12 activities
          </p>

          <div className="space-y-3">
            {activities.map((activity) => (
              <Card key={activity.title} className="flex items-center gap-4 p-4">
                <span className="text-2xl">{activity.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {activity.description}
                  </p>
                </div>
                <Badge variant={statusVariant[activity.status]}>
                  {activity.status}
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </ShowcaseSection>

      {/* Pattern 3: Detail Page Header */}
      <ShowcaseSection
        title="Detail Page Header"
        description="Breadcrumbs, title, actions, and tabbed content for a detail view."
      >
        <div className="max-w-2xl space-y-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Activities</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Creative Writing Workshop</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{"\u{1F4DD}"}</span>
              <div>
                <h2 className="text-xl font-bold">
                  Creative Writing Workshop
                </h2>
                <p className="text-sm text-muted-foreground">
                  Students write a short story using AI-guided prompts
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <IconPencil className="h-4 w-4" stroke={1.75} /> Edit
              </Button>
              <Button variant="outline" size="sm">
                <IconShare className="h-4 w-4" stroke={1.75} /> Share
              </Button>
              <Button variant="destructive" size="sm">
                <IconTrash className="h-4 w-4" stroke={1.75} /> Delete
              </Button>
            </div>
          </div>

          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-2xl font-bold">142</p>
                    <p className="text-xs text-muted-foreground">Sessions</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-xs text-muted-foreground">Avg Score</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-xs text-muted-foreground">Completion</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="students" className="mt-4">
              <p className="text-sm text-muted-foreground">
                Student list would appear here.
              </p>
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <p className="text-sm text-muted-foreground">
                Activity settings would appear here.
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </ShowcaseSection>

      {/* Pattern 4: Confirmation Flow */}
      <ShowcaseSection
        title="Confirmation Flow"
        description="Destructive action with dialog confirmation and toast feedback."
      >
        <div className="space-y-4">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <IconTrash className="h-4 w-4" stroke={1.75} /> Delete Activity
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete activity?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete &quot;Creative Writing
                  Workshop&quot; and all student data. This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-white hover:bg-destructive/90"
                  onClick={() =>
                    toast.success("Activity deleted", {
                      description:
                        "Creative Writing Workshop has been removed.",
                    })
                  }
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground mb-3">
              After confirmation, show a success toast:
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast.success("Activity deleted", {
                  description: "Creative Writing Workshop has been removed.",
                })
              }
            >
              Preview Toast
            </Button>
          </div>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
