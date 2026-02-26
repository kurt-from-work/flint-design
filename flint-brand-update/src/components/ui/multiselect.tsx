"use client"

import * as React from "react"
import { IconCheck, IconSelector, IconX } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export interface MultiselectOption {
  value: string
  label: string
  icon?: React.ReactNode
}

interface MultiselectProps {
  options: MultiselectOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  placeholder?: string
  /** "tag" = plain text chips + chevron, "list" = icon chips + search + clear-all */
  variant?: "tag" | "list"
  /** Show search input in dropdown. Defaults to false for tag, true for list. */
  searchable?: boolean
  className?: string
}

function Multiselect({
  options,
  value,
  onValueChange,
  placeholder = "Select...",
  variant = "tag",
  searchable,
  className,
}: MultiselectProps) {
  const [open, setOpen] = React.useState(false)

  const showSearch = searchable ?? variant === "list"

  const selectedOptions = options.filter((opt) => value.includes(opt.value))

  function toggle(optionValue: string) {
    if (value.includes(optionValue)) {
      onValueChange(value.filter((v) => v !== optionValue))
    } else {
      onValueChange([...value, optionValue])
    }
  }

  function remove(optionValue: string, e?: React.MouseEvent) {
    e?.stopPropagation()
    onValueChange(value.filter((v) => v !== optionValue))
  }

  function clearAll(e: React.MouseEvent) {
    e.stopPropagation()
    onValueChange([])
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "border-input-border bg-transparent ring-offset-background flex min-h-9 w-full items-center justify-between rounded-md border py-1.5 pl-3 pr-0 text-sm",
            "focus:ring-input-focus/50 focus:ring-[3px] focus:border-input-focus focus:outline-none",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {selectedOptions.length === 0 && (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
            {selectedOptions.map((opt) => (
              <Badge
                key={opt.value}
                variant="secondary"
                className="gap-1 pr-1"
              >
                {variant === "list" && opt.icon && (
                  <span className="shrink-0 [&_svg]:text-current">{opt.icon}</span>
                )}
                {opt.label}
                <span
                  role="button"
                  tabIndex={-1}
                  className="hover:bg-muted rounded-sm p-0.5 cursor-pointer"
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={(e) => remove(opt.value, e)}
                >
                  <IconX className="size-3 text-current" />
                </span>
              </Badge>
            ))}
          </div>
          <span className="ml-auto shrink-0 pl-2">
            {variant === "tag" ? (
              <IconSelector className="size-4 opacity-50" />
            ) : (
              selectedOptions.length > 0 ? (
                <span
                  role="button"
                  tabIndex={-1}
                  className="hover:bg-muted inline-flex rounded-sm cursor-pointer"
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={clearAll}
                >
                  <IconX className="size-4 opacity-50" />
                </span>
              ) : (
                <IconSelector className="size-4 opacity-50" />
              )
            )}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command>
          {showSearch && (
            <CommandInput
              placeholder={
                variant === "list" ? "Search..." : "Search..."
              }
            />
          )}
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((opt) => {
                const isSelected = value.includes(opt.value)
                return (
                  <CommandItem
                    key={opt.value}
                    value={opt.label}
                    onSelect={() => toggle(opt.value)}
                  >
                    <IconCheck
                      className={cn(
                        "size-4 shrink-0",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {variant === "list" && opt.icon && (
                      <span className="shrink-0">{opt.icon}</span>
                    )}
                    {opt.label}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { Multiselect }
