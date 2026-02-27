"use client";

import { useState } from "react";
import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Calendar } from "@/components/ui/calendar";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import {
  FormField,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Multiselect } from "@/components/ui/multiselect";
import { IconCalendar, IconCheck, IconSelector, IconCurrencyDollar, IconMail, IconSearch, IconHome, IconBook, IconFlask, IconPalette, IconMusic } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const subjects = [
  { value: "math", label: "Mathematics" },
  { value: "science", label: "Science" },
  { value: "english", label: "English" },
  { value: "history", label: "History" },
  { value: "art", label: "Art" },
];

const tagOptions = [
  { value: "name", label: "Name" },
  { value: "status", label: "Status" },
  { value: "date", label: "Date" },
  { value: "grade", label: "Grade" },
  { value: "subject", label: "Subject" },
];

const listOptions = [
  { value: "home", label: "Home", icon: <IconHome className="size-4" stroke={1.75} /> },
  { value: "science", label: "Science Lab", icon: <IconFlask className="size-4" stroke={1.75} /> },
  { value: "library", label: "Library", icon: <IconBook className="size-4" stroke={1.75} /> },
  { value: "art", label: "Art Studio", icon: <IconPalette className="size-4" stroke={1.75} /> },
  { value: "music", label: "Music Room", icon: <IconMusic className="size-4" stroke={1.75} /> },
];

export default function InputsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [sliderValue, setSliderValue] = useState([50]);
  const [comboOpen, setComboOpen] = useState(false);
  const [comboValue, setComboValue] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerDate, setPickerDate] = useState<Date | undefined>();
  const [tagSelected, setTagSelected] = useState<string[]>(["name", "status"]);
  const [listSelected, setListSelected] = useState<string[]>(["home", "science"]);

  return (
    <ShowcaseLayout>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Forms &amp; Input
      </h1>
      <p className="text-muted-foreground mb-8">
        Form controls, selection inputs, and date pickers.
      </p>

      {/* Which input guide */}
      <div className="mb-10 rounded-lg border border-border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Which input should I use?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <p><strong className="text-foreground">Input</strong> — Single-line text, email, number, password. The default choice.</p>
          <p><strong className="text-foreground">Textarea</strong> — Multi-line freeform text. Messages, descriptions, notes.</p>
          <p><strong className="text-foreground">Select</strong> — Pick one from a short list (&lt;10 items). Radix-powered, styled dropdown.</p>
          <p><strong className="text-foreground">NativeSelect</strong> — Same purpose as Select but uses the native OS picker. Better on mobile.</p>
          <p><strong className="text-foreground">Combobox</strong> — Searchable single-select. Use when the list is long or needs filtering.</p>
          <p><strong className="text-foreground">Multiselect</strong> — Pick multiple items. Tag variant for chips, list variant for checkboxes.</p>
          <p><strong className="text-foreground">Checkbox</strong> — Toggle a single boolean or select multiple from a small set.</p>
          <p><strong className="text-foreground">RadioGroup</strong> — Choose exactly one from 2-5 visible options.</p>
          <p><strong className="text-foreground">Switch</strong> — Toggle a setting on/off. Use instead of checkbox for instant-apply preferences.</p>
          <p><strong className="text-foreground">Slider</strong> — Pick a numeric value from a continuous range.</p>
        </div>
      </div>

      <ShowcaseSection title="Input" description="Standard text input with label.">
        <div className="grid gap-4 max-w-sm">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="name@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="disabled">Disabled</Label>
            <Input id="disabled" disabled placeholder="Disabled input" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="file">File upload</Label>
            <Input id="file" type="file" />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Input Sizes" description="Three density sizes for different contexts.">
        <div className="grid gap-4 max-w-sm">
          <div className="space-y-2">
            <Label>Small</Label>
            <Input size="sm" placeholder="Compact context (h-8)" />
          </div>
          <div className="space-y-2">
            <Label>Default</Label>
            <Input placeholder="Standard size (h-9)" />
          </div>
          <div className="space-y-2">
            <Label>Large</Label>
            <Input size="lg" placeholder="Touch-friendly (h-11)" />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Input Group" description="Group inputs with addons like icons, text, or buttons.">
        <div className="grid gap-4 max-w-sm">
          <div className="space-y-2">
            <Label>With icon</Label>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText><IconSearch className="h-4 w-4" stroke={1.75} /></InputGroupText>
              </InputGroupAddon>
              <InputGroupInput placeholder="Search..." />
            </InputGroup>
          </div>
          <div className="space-y-2">
            <Label>With prefix text</Label>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText><IconCurrencyDollar className="h-4 w-4" stroke={1.75} /></InputGroupText>
              </InputGroupAddon>
              <InputGroupInput placeholder="0.00" type="number" />
            </InputGroup>
          </div>
          <div className="space-y-2">
            <Label>With suffix text</Label>
            <InputGroup>
              <InputGroupInput placeholder="username" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>@flint.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Field (deprecated)" description="Structured form field with label, description, and error states.">
        <div className="mb-4 rounded-md border border-status-yellow/40 bg-status-yellow/5 px-4 py-3 text-xs text-muted-foreground">
          <strong className="text-foreground">⚠️ Deprecated — use FormField instead.</strong>{" "}
          <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">Field</code> is kept for backward compatibility only. New code should use{" "}
          <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">FormField</code> below, which auto-generates <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">aria-describedby</code> IDs and works with any validation library.
        </div>
        <div className="grid gap-6 max-w-sm">
          <Field>
            <FieldLabel>Display name</FieldLabel>
            <Input placeholder="Enter your name" />
            <FieldDescription>This is your public display name.</FieldDescription>
          </Field>
          <Field data-invalid="true">
            <FieldLabel>Email</FieldLabel>
            <Input placeholder="name@example.com" aria-invalid="true" />
            <FieldError>Please enter a valid email address.</FieldError>
          </Field>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="FormField (v2)" description="Accessible form primitives with auto-generated aria-describedby. Works with plain React state or any validation library.">
        <div className="grid gap-6 max-w-sm">
          <FormField>
            <FormLabel>Username</FormLabel>
            <FormControl>
              <Input placeholder="Enter username" />
            </FormControl>
            <FormDescription>Your unique Flint username.</FormDescription>
          </FormField>
          <FormField>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input placeholder="name@school.edu" aria-invalid />
            </FormControl>
            <FormMessage>Please enter a valid email address.</FormMessage>
          </FormField>
        </div>
        <div className="pt-4 border-t border-border mt-6">
          <p className="text-xs text-muted-foreground">
            <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">FormField</code> auto-generates IDs linking label → input → error via <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">aria-describedby</code>.
            No form library required — works with plain <code className="bg-secondary px-1 py-0.5 rounded text-[11px]">useState</code> or react-hook-form.
          </p>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Textarea" description="Multi-line text input with size variants.">
        <div className="grid gap-4 max-w-sm">
          <div className="space-y-2">
            <Label>Small</Label>
            <Textarea size="sm" placeholder="Compact textarea" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Default</Label>
            <Textarea id="message" placeholder="Type your message here..." />
          </div>
          <div className="space-y-2">
            <Label>Large</Label>
            <Textarea size="lg" placeholder="Spacious textarea for longer content" />
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Select" description="Dropdown selection.">
        <div className="max-w-sm space-y-2">
          <Label>Subject</Label>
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
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Native Select" description="A styled native HTML select element.">
        <div className="max-w-sm space-y-2">
          <Label>Grade Level</Label>
          <NativeSelect>
            <NativeSelectOption value="" disabled>Select a grade</NativeSelectOption>
            <NativeSelectOption value="k">Kindergarten</NativeSelectOption>
            <NativeSelectOption value="1">1st Grade</NativeSelectOption>
            <NativeSelectOption value="2">2nd Grade</NativeSelectOption>
            <NativeSelectOption value="3">3rd Grade</NativeSelectOption>
            <NativeSelectOption value="4">4th Grade</NativeSelectOption>
            <NativeSelectOption value="5">5th Grade</NativeSelectOption>
          </NativeSelect>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Combobox" description="Searchable select with autocomplete — built from Popover + Command.">
        <div className="max-w-sm space-y-2">
          <Label>Subject</Label>
          <Popover open={comboOpen} onOpenChange={setComboOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={comboOpen}
                className="w-full justify-between"
              >
                {comboValue
                  ? subjects.find((s) => s.value === comboValue)?.label
                  : "Select subject..."}
                <IconSelector className="ml-2 h-4 w-4 shrink-0 opacity-50" stroke={1.75} />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[min(300px,80vw)] p-0">
              <Command>
                <CommandInput placeholder="Search subjects..." />
                <CommandList>
                  <CommandEmpty>No subject found.</CommandEmpty>
                  <CommandGroup>
                    {subjects.map((s) => (
                      <CommandItem
                        key={s.value}
                        value={s.value}
                        onSelect={(val) => {
                          setComboValue(val === comboValue ? "" : val);
                          setComboOpen(false);
                        }}
                      >
                        <IconCheck className={cn("mr-2 h-4 w-4", comboValue === s.value ? "opacity-100" : "opacity-0")} stroke={1.75} />
                        {s.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Multiselect (Tag)" description="Select multiple items shown as removable tag chips.">
        <div className="space-y-2">
          <Label>Columns</Label>
          <Multiselect
            options={tagOptions}
            value={tagSelected}
            onValueChange={setTagSelected}
            placeholder="Select columns..."
            variant="tag"
          />
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Multiselect (List)" description="Searchable multiselect with icons and clear-all.">
        <div className="space-y-2">
          <Label>Rooms</Label>
          <Multiselect
            options={listOptions}
            value={listSelected}
            onValueChange={setListSelected}
            placeholder="Select rooms..."
            variant="list"
          />
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Date Picker" description="A date selection control — built from Popover + Calendar.">
        <div className="max-w-sm space-y-2">
          <Label>Date of birth</Label>
          <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-full justify-start text-left font-normal", !pickerDate && "text-muted-foreground")}
              >
                <IconCalendar className="mr-2 h-4 w-4" stroke={1.75} />
                {pickerDate ? pickerDate.toLocaleDateString() : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={pickerDate}
                onSelect={(d) => {
                  setPickerDate(d);
                  setPickerOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Checkbox" description="Toggle individual options on or off.">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="terms" defaultChecked />
            <Label htmlFor="terms">Accept terms and conditions</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="newsletter" />
            <Label htmlFor="newsletter">Subscribe to newsletter</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="disabled-check" disabled />
            <Label htmlFor="disabled-check" className="text-muted-foreground">Disabled option</Label>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Radio Group" description="Select one option from a group.">
        <RadioGroup defaultValue="comfortable" className="space-y-2">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="compact" id="compact" />
            <Label htmlFor="compact">Compact</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="comfortable" id="comfortable" />
            <Label htmlFor="comfortable">Comfortable</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="spacious" id="spacious" />
            <Label htmlFor="spacious">Spacious</Label>
          </div>
        </RadioGroup>
      </ShowcaseSection>

      <ShowcaseSection title="Switch" description="A toggle switch for binary settings.">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch id="airplane" />
            <Label htmlFor="airplane">Airplane Mode</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="notifications" defaultChecked />
            <Label htmlFor="notifications">Enable notifications</Label>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Slider" description="An input for selecting a value from a range.">
        <div className="max-w-sm space-y-4">
          <Label>Volume: {sliderValue[0]}%</Label>
          <Slider
            value={sliderValue}
            onValueChange={setSliderValue}
            max={100}
            step={1}
          />
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Calendar" description="A date picker calendar.">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border w-fit"
        />
      </ShowcaseSection>

      <ShowcaseSection title="Input OTP" description="One-time password input.">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </ShowcaseSection>

      <ShowcaseSection title="Responsive Form Layout" description="Form fields that stack vertically on mobile and flow horizontally on desktop.">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground mb-3">Inline fields — side-by-side on desktop, stacked on mobile</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div className="space-y-2">
                <Label>First name</Label>
                <Input placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <Label>Last name</Label>
                <Input placeholder="Doe" />
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-3">Three-column grid — responsive breakdown</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input placeholder="Mathematics" />
              </div>
              <div className="space-y-2">
                <Label>Grade level</Label>
                <Input placeholder="9th" />
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input placeholder="45 min" />
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-3">Search bar with action — inline above sm breakpoint</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <Input placeholder="Search activities..." className="flex-1" />
              <Button className="w-full sm:w-auto">Search</Button>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      {/* Prop Reference */}
      <section className="mb-10 mt-4">
        <h2 className="text-lg font-semibold mb-1">Prop Reference</h2>
        <p className="text-sm text-muted-foreground mb-4">Quick reference for component APIs.</p>

        <h3 className="text-sm font-semibold mb-2">Input</h3>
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
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">size</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;sm&quot; | &quot;lg&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Input height</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">type</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">string</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;text&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">HTML input type</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">disabled</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">false</code></td>
                <td className="px-4 py-2 text-muted-foreground">Disable input</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">placeholder</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">string</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Placeholder text</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-sm font-semibold mb-2">Textarea</h3>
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
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">size</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot; | &quot;sm&quot; | &quot;lg&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;default&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Textarea density</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">disabled</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">boolean</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">false</code></td>
                <td className="px-4 py-2 text-muted-foreground">Disable textarea</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">placeholder</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">string</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Placeholder text</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-sm font-semibold mb-2">Multiselect</h3>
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
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">options</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">{`{ value; label; icon? }[]`}</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Available options</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">value</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">string[]</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Selected values</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">onValueChange</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">{`(v: string[]) => void`}</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Selection change handler</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">variant</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;tag&quot; | &quot;list&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">&quot;tag&quot;</code></td>
                <td className="px-4 py-2 text-muted-foreground">Display style</td>
              </tr>
              <tr>
                <td className="px-4 py-2"><code className="bg-secondary px-1 py-0.5 rounded text-xs">placeholder</code></td>
                <td className="px-4 py-2 text-muted-foreground"><code className="text-xs">string</code></td>
                <td className="px-4 py-2 text-muted-foreground">—</td>
                <td className="px-4 py-2 text-muted-foreground">Placeholder text</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </ShowcaseLayout>
  );
}
