"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppSidebar, MobileHeader, MobileDrawer, navSections } from "./app-sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

export function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <AppSidebar />

      {/* Mobile header + drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Command palette */}
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <CommandInput placeholder="Search pages..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {navSections.map((section) => (
            <CommandGroup
              key={section.title || "root"}
              heading={section.title || "Pages"}
            >
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <CommandItem
                    key={item.href}
                    onSelect={() => {
                      router.push(item.href);
                      setCommandOpen(false);
                    }}
                  >
                    <Icon size={16} className="mr-2 shrink-0" />
                    {item.label}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

      <div className="flex-1 flex flex-col md:h-screen">
        <MobileHeader onMenuClick={() => setDrawerOpen(true)} />
        <ScrollArea className="flex-1 md:h-screen">
          <main className="max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-8 md:p-8">
            {children}
          </main>
        </ScrollArea>
      </div>
    </div>
  );
}
