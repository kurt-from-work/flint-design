"use client";

import {
  FileText,
  GraduationCap,
  MessageSquare,
  Sparkles,
  Paperclip,
  Image,
  Mic,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const primaryActions = [
  {
    label: "Create content",
    description: "Worksheets, lesson plans, rubrics",
    icon: FileText,
    href: "#",
    featured: false,
  },
  {
    label: "Grade & feedback",
    description: "Grade papers, report card comments",
    icon: GraduationCap,
    href: "#",
    featured: false,
  },
  {
    label: "Ask Sparky",
    description: "Anything else—email, ideas, help",
    icon: MessageSquare,
    href: "#",
    featured: true,
  },
];

const recentChats = [
  { title: "Create Grading Rubric", time: "4 days ago" },
  { title: "Teaching French Ind...", time: "6 days ago" },
  { title: "French Language Le...", time: "2 months ago" },
  { title: "Cold War Activities f...", time: "3 months ago" },
  { title: "Oligarchy Governme...", time: "3 months ago" },
  { title: "Learn about Joan of...", time: "3 months ago" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 bg-card/80 px-6 backdrop-blur-sm">
        <span className="text-sm font-medium text-muted-foreground">
          Home
        </span>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon-sm" className="rounded-full">
            <span className="sr-only">Menu</span>
            <span className="text-lg leading-none">⋯</span>
          </Button>
          <div className="flex items-center gap-2.5 rounded-full border border-border/80 bg-muted/40 px-3 py-1.5 shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.04)]">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-primary shadow-glow-primary">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold tracking-tight">
              Hey Sparky!
            </span>
          </div>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-3xl px-6 py-12">
          {/* Hero: focal moment with soft mesh */}
          <div className="relative mb-14 overflow-hidden rounded-2xl bg-hero-mesh px-8 py-10 sm:px-10 sm:py-12">
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-4">
                <p className="text-display-sm font-display font-semibold tracking-tight text-foreground sm:text-display-md">
                  What can I help you with today?
                </p>
                <p className="max-w-md text-base text-muted-foreground">
                  Hi, I&apos;m Sparky—your AI teaching assistant. Create content,
                  grade work, or just ask.
                </p>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-card/90 shadow-soft ring-1 ring-border/50">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
            </div>
          </div>

          {/* Actions: hierarchy + gradient accents */}
          <div className="mb-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              For teachers
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {primaryActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={cn(
                    "group relative flex flex-col gap-3 rounded-xl p-5 text-left transition-all duration-250",
                    action.featured
                      ? "bg-gradient-to-br from-primary/10 to-primary/5 ring-1 ring-primary/20 shadow-soft hover:ring-primary/30 hover:shadow-soft-lg"
                      : "bg-card ring-1 ring-border/80 shadow-soft hover:ring-primary/15 hover:shadow-soft-lg hover:bg-muted/30"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                      action.featured
                        ? "bg-gradient-primary text-primary-foreground shadow-glow-primary"
                        : "bg-muted text-primary group-hover:bg-primary/15 group-hover:text-primary"
                    )}
                  >
                    <action.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="space-y-0.5">
                    <span className="block font-semibold tracking-tight text-foreground">
                      {action.label}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {action.description}
                    </span>
                  </div>
                  {action.featured && (
                    <ArrowRight className="absolute right-4 top-5 h-4 w-4 text-primary/60 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Recent chats: refined list */}
          <Card className="overflow-hidden border-border/80 shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-border/60 bg-muted/20 pb-4">
              <CardTitle className="text-base font-semibold tracking-tight">
                Recent chats
              </CardTitle>
              <Button
                variant="link"
                size="sm"
                className="h-auto p-0 text-sm font-medium text-primary hover:text-primary/80"
              >
                View all →
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y divide-border/60">
                {recentChats.map((chat, i) => (
                  <li key={chat.title}>
                    <button
                      type="button"
                      className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/40"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted/80 text-muted-foreground">
                        <MessageSquare className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {chat.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {chat.time}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>

      {/* Input: pill, refined */}
      <div className="shrink-0 border-t border-border/60 bg-card/80 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-border/80 bg-background px-4 py-2.5 shadow-soft ring-1 ring-black/[0.02] transition-shadow focus-within:ring-2 focus-within:ring-primary/20">
          <Button variant="ghost" size="icon" className="shrink-0 rounded-lg">
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add</span>
          </Button>
          <Input
            placeholder="Type a message here."
            className="min-w-0 flex-1 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          />
          <div className="flex items-center gap-0.5">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
              <Paperclip className="h-4 w-4" />
              <span className="sr-only">Attach</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
              <Image className="h-4 w-4" />
              <span className="sr-only">Image</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
              <Mic className="h-4 w-4" />
              <span className="sr-only">Voice</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
