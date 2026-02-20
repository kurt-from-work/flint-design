"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Search,
  Home,
  MessageSquare,
  LayoutList,
  BarChart3,
  Settings,
  BookOpen,
  Globe,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navMain = [
  { label: "Notifications", icon: Bell, href: "#" },
  { label: "Search", icon: Search, href: "#" },
  { label: "Home", icon: Home, href: "/" },
  { label: "My chats", icon: MessageSquare, href: "#" },
  { label: "My activities", icon: LayoutList, href: "#" },
  { label: "Analytics", icon: BarChart3, href: "#" },
  { label: "Settings & members", icon: Settings, href: "#" },
];

const navGroups = [{ label: "11th grade Physics", count: 1 }];

const navLibraries = [
  { label: "Shared libraries", icon: BookOpen, href: "#" },
  { label: "Public library", icon: Globe, href: "#" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-56 flex-col border-r border-border/60 bg-card/95 backdrop-blur-sm">
      <div className="flex h-14 items-center gap-1 border-b border-border/60 px-3">
        <span className="truncate text-sm font-semibold tracking-tight text-foreground">
          Orchard Academy
        </span>
        <Button variant="ghost" size="icon-sm" className="ml-auto shrink-0 rounded-lg">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon-sm" className="rounded-lg">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="space-y-0.5">
          {navMain.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200",
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-5 px-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Groups
            </span>
            <Button variant="ghost" size="sm" className="h-7 rounded-md px-2 text-xs font-medium">
              + Add
            </Button>
          </div>
          <nav className="mt-2 space-y-0.5">
            {navGroups.map((group) => (
              <Link
                key={group.label}
                href="#"
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/60"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 text-[10px] font-semibold text-primary-foreground shadow-soft">
                  {group.count}
                </span>
                {group.label}
              </Link>
            ))}
          </nav>
        </div>

        <Separator className="my-4 bg-border/60" />

        <nav className="space-y-0.5 px-2">
          {navLibraries.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
          <Link
            href="#"
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
            Learn more about Flint
          </Link>
        </nav>
      </ScrollArea>

      <div className="border-t border-border/60 p-2">
        <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2">
          <Avatar className="h-8 w-8 ring-1 ring-border/60">
            <AvatarFallback className="text-xs font-medium bg-muted text-muted-foreground">
              KJ
            </AvatarFallback>
          </Avatar>
          <span className="truncate text-sm font-medium text-foreground">
            Kurt Jeske
          </span>
        </div>
      </div>
    </aside>
  );
}
