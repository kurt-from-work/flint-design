"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  User,
  Smile,
} from "lucide-react";

export default function TypographyPage() {
  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Text &amp; Code
      </h1>
      <p className="text-muted-foreground mb-8">
        Inline code formatting, keyboard shortcuts, and the command palette.
      </p>

      <ShowcaseSection title="Inline Code & Formatting">
        <div className="space-y-3">
          <p>
            Use the <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">Button</code> component
            from <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">@/components/ui/button</code>.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>Label</Badge>
            <Badge variant="secondary">Category</Badge>
            <Badge variant="outline">Tag</Badge>
            <Badge variant="destructive">Alert</Badge>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Keyboard Shortcut (Kbd)" description="Styled keyboard key indicators for shortcuts and hotkeys.">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-muted-foreground">Save:</span>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>S</Kbd>
              </KbdGroup>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-muted-foreground">Copy:</span>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>C</Kbd>
              </KbdGroup>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-muted-foreground">Search:</span>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Kbd>Enter</Kbd>
            <Kbd>Shift</Kbd>
            <Kbd>Tab</Kbd>
            <Kbd>Esc</Kbd>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Command (Search Palette)" description="A command menu for searching and executing actions.">
        <Command className="rounded-lg border shadow-md max-w-md">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <Calendar className="mr-2 h-4 w-4" />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <Smile className="mr-2 h-4 w-4" />
                <span>Search Emoji</span>
              </CommandItem>
              <CommandItem>
                <Calculator className="mr-2 h-4 w-4" />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </CommandItem>
              <CommandItem>
                <CreditCard className="mr-2 h-4 w-4" />
                <span>Billing</span>
              </CommandItem>
              <CommandItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
