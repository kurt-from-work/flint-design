# Flint Design System & Style Guide

This guide documents the Flint K12 LMS design system, built on **shadcn/ui** as the component foundation with custom Flint design tokens.

---

## Overview

### Design Philosophy
Flint's design is **warm, educational, and accessible**. The aesthetic draws from classroom elements—chalkboards, paper, pencils—creating a familiar and inviting environment for teachers and students.

### Component Library
We use **[shadcn/ui](https://ui.shadcn.com)** as our base component library. shadcn/ui provides:
- Accessible, unstyled Radix UI primitives
- Tailwind CSS styling
- Copy-paste components we own and customize
- Built-in dark mode support

### Styling Approach
We use a hybrid approach:
1. **shadcn/ui components** - For foundational UI (buttons, inputs, dialogs, etc.)
2. **CSS Variables** - For theming and design tokens (`globals.css`)
3. **Tailwind CSS** - For utility classes and shadcn/ui styling
4. **styled-jsx** - For complex custom components (sidebar, app-shell)

---

## Getting Started

### Adding shadcn/ui Components

```bash
npx shadcn-ui@latest add [component-name]
```

Components are installed to `src/client/components/ui/`.

### Configuration

See `components.json` for shadcn/ui configuration:
```json
{
  "aliases": {
    "components": "@/client/components",
    "utils": "@/common/lib/utils",
    "ui": "@/client/components/ui"
  }
}
```

### Import Paths

```tsx
// shadcn/ui components
import { Button } from "@/client/components/ui/button"
import { Card } from "@/client/components/ui/card"

// Custom layout components
import { Sidebar } from "@/client/components/layout/sidebar"

// Utilities
import { cn } from "@/common/lib/utils"
```

---

## Design Tokens

All design tokens are defined as CSS variables in `src/app/globals.css`.

### Core Colors

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--desk` | #FAF5F0 | #382B2D | Main background, page bg |
| `--paper` | #FFFFFF | #252120 | Cards, content areas |
| `--chalkboard` | #17090E | #FAF5F0 | Dark elements, active states |
| `--primary-orange` | #FD5512 | #FF6B2C | Primary buttons, links, accents |
| `--primary-hover` | #E84A0E | #FF7D42 | Primary hover state |
| `--primary-light` | rgba(253,85,18,0.08) | rgba(255,107,44,0.15) | Light orange tint |

### Text Colors

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--text-primary` | #201515 | #F0EBE6 | Headings, body text |
| `--text-secondary` | #6B5E5E | #A89F9F | Descriptions, nav items |
| `--text-muted` | #9B8F8F | #9A9090 | Timestamps, placeholders |

### Accent Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--pencil` | #F2C94C | Yellow accent |
| `--soap` | #FF8A80 | Coral accent |
| `--fruitsnack` | #F8BBD9 | Pink accent |

### Pale Tints (Card Backgrounds)

| Token | Value | Usage |
|-------|-------|-------|
| `--pale-yellow` | #FFF9C4 | Card accent, tag background |
| `--pale-peach` | #FFE0B2 | Card accent, tag background |
| `--pale-blue` | #B3E5FC | Card accent, tag background |
| `--pale-green` | #C8E6C9 | Card accent, tag background |
| `--pale-mauve` | #E1BEE7 | Card accent, tag background |
| `--pale-orange` | #FDDCCC | Card accent, Sparky |

### Category Colors (Subjects)

| Token | Value | Subject |
|-------|-------|---------|
| `--cat-math` | #7C4DFF | Mathematics |
| `--cat-english` | #FF5252 | English Language Arts |
| `--cat-social` | #FFAB40 | Social Studies |
| `--cat-science` | #69F0AE | Science |
| `--cat-compsci` | #40C4FF | Computer Science |
| `--cat-worldlang` | #7E57C2 | World Languages |
| `--cat-arts` | #FF4081 | Arts |
| `--cat-physed` | #00E5FF | Physical Education |

### Activity Card Colors

Each activity type has a background and text color pair:

| Type | Background | Text |
|------|------------|------|
| Blue | `--activity-blue` (#E3F2FD) | `--activity-blue-text` (#1565C0) |
| Green | `--activity-green` (#E8F5E9) | `--activity-green-text` (#2E7D32) |
| Purple | `--activity-purple` (#F3E5F5) | `--activity-purple-text` (#7B1FA2) |
| Orange | `--activity-orange` (#FFF3E0) | `--activity-orange-text` (#E65100) |
| Pink | `--activity-pink` (#FCE4EC) | `--activity-pink-text` (#C2185B) |

### Status Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--status-success` | #2E7D32 | Success states, green text |
| `--status-success-light` | rgba(46,125,50,0.08) | Success background |
| `--status-live` | #16A34A | Live indicator |
| `--status-live-bg` | #DCFCE7 | Live badge background |

### Border Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--border-light` | #F0EBE4 | Subtle dividers, card borders |
| `--border-medium` | #E0D8CF | Stronger borders, inputs |
| `--sidebar-border` | #E4D1BC | Sidebar right border |

### Spacing Scale (4px base)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Badge padding, icon gaps |
| `--space-2` | 8px | Icon-to-text, nav padding vertical |
| `--space-3` | 12px | Nav item padding, sidebar internal |
| `--space-4` | 16px | Default padding, paragraph gaps |
| `--space-5` | 20px | Card content padding |
| `--space-6` | 24px | Card padding, section internal |
| `--space-8` | 32px | Between content groups |
| `--space-10` | 40px | Section spacing |
| `--space-12` | 48px | Between major page sections |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Logo icon corners |
| `--radius-md` | 8px | Buttons, nav items, inputs, small cards |
| `--radius-lg` | 12px | Cards, modals, chat input |
| `--radius-xl` | 16px | Large cards, hero elements |
| `--radius-full` | 9999px | Circles—avatars, pills, notification dots |

### Shadows

| Token | Value |
|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0, 0, 0, 0.05)` |
| `--shadow-md` | `0 4px 6px rgba(0, 0, 0, 0.07)` |
| `--shadow-lg` | `0 10px 15px rgba(0, 0, 0, 0.1)` |

### Layout Constants

| Token | Value | Usage |
|-------|-------|-------|
| `--sidebar-width-expanded` | 231px | Sidebar expanded |
| `--sidebar-width-collapsed` | 56px | Sidebar collapsed |
| `--content-max-width` | 1200px | Content area max |
| `--content-narrow` | 760px | Narrow content (chat, forms) |

---

## Typography

### Font Families

| Font | Usage | CSS |
|------|-------|-----|
| **Inter** | Body text, UI elements | `font-family: 'Inter', system-ui, sans-serif` |
| **GT Super Display** | Headings, display text | `font-family: 'GT Super Display', Georgia, serif` |

### Usage

```tsx
// Tailwind class
<h1 className="font-serif">Page Title</h1>

// CSS
.page-title {
  font-family: 'GT Super Display', Georgia, serif;
}
```

### Heading Styles

```tsx
// Page title (serif)
<h1 className="font-serif text-2xl font-bold">Dashboard</h1>

// Section title (sans)
<h2 className="text-lg font-semibold">Recent Activity</h2>

// Card title
<h3 className="text-base font-medium">Activity Name</h3>
```

---

## Component Usage Guidelines

### When to Use shadcn/ui

Use shadcn/ui components for:
- **Forms**: Input, Textarea, Select, Checkbox, Switch, Radio Group, Label
- **Overlays**: Dialog, Sheet, Popover, Dropdown Menu, Tooltip
- **Navigation**: Tabs, Menubar, Navigation Menu
- **Feedback**: Alert, Toast, Progress, Skeleton
- **Data Display**: Table, Badge, Avatar, Card
- **Actions**: Button, Toggle, Toggle Group

### When to Build Custom

Build custom components for:
- **Layout**: Sidebar, App Shell, Page headers
- **Domain-specific**: Activity cards, Calendar widgets, Chat interface
- **Highly branded**: Sparky assistant, Custom illustrations
- **Complex animations**: Page transitions, Loading states

### Decision Framework

```
Is it a standard UI primitive (button, input, dialog)?
  → Use shadcn/ui

Does it need complex layout or brand-specific styling?
  → Build custom with styled-jsx + CSS variables

Is it a data display component (table, list)?
  → Start with shadcn/ui, customize as needed
```

---

## Installed Components

### Currently Installed (12)

| Component | Import | Purpose |
|-----------|--------|---------|
| Button | `@/client/components/ui/button` | Actions, form submissions |
| Card | `@/client/components/ui/card` | Content containers |
| Input | `@/client/components/ui/input` | Text entry |
| Textarea | `@/client/components/ui/textarea` | Multi-line text |
| Badge | `@/client/components/ui/badge` | Labels, status indicators |
| Avatar | `@/client/components/ui/avatar` | User images, initials |
| Separator | `@/client/components/ui/separator` | Content dividers |
| Dropdown Menu | `@/client/components/ui/dropdown-menu` | Action menus |
| Tabs | `@/client/components/ui/tabs` | Tabbed interfaces |
| Tooltip | `@/client/components/ui/tooltip` | Hover information |
| Dialog | `@/client/components/ui/dialog` | Modal dialogs |
| Sheet | `@/client/components/ui/sheet` | Slide-out panels |

### Recommended to Add

| Component | Use Case |
|-----------|----------|
| Label | Form accessibility |
| Select | Dropdown selection |
| Checkbox | Toggle options |
| Switch | On/off toggles |
| Progress | Loading/progress bars |
| Skeleton | Loading placeholders |
| Alert | Status messages |
| Sonner (Toast) | Notifications |
| Table | Data grids |
| Command | Search/command palette |
| Scroll Area | Custom scrollbars |

---

## Code Examples

### Button Variants

```tsx
import { Button } from "@/client/components/ui/button"

// Primary (Flint orange)
<Button>Create Activity</Button>

// Secondary
<Button variant="secondary">Cancel</Button>

// Ghost (subtle)
<Button variant="ghost">More Options</Button>

// Chalkboard (dark)
<Button variant="chalkboard">Sign In</Button>

// Outline
<Button variant="outline">Edit</Button>

// Destructive
<Button variant="destructive">Delete</Button>

// With icon
<Button>
  <Plus className="mr-2 h-4 w-4" />
  New Class
</Button>

// Icon only
<Button variant="ghost" size="icon">
  <Settings className="h-4 w-4" />
</Button>
```

### Card Composition

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/client/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Physics Wizard</CardTitle>
    <CardDescription>Interactive physics tutor</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Activity content goes here...</p>
  </CardContent>
  <CardFooter>
    <Button>Start Session</Button>
  </CardFooter>
</Card>
```

### Form Elements

```tsx
import { Input } from "@/client/components/ui/input"
import { Textarea } from "@/client/components/ui/textarea"

// Text input
<Input placeholder="Activity name..." />

// With label (add Label component)
<div className="space-y-2">
  <label className="text-sm font-medium">Name</label>
  <Input placeholder="Enter name" />
</div>

// Textarea
<Textarea placeholder="Description..." rows={4} />
```

### Dialog (Modal)

```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/client/components/ui/dialog"

<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create New Class</DialogTitle>
      <DialogDescription>
        Add a new class to organize your activities.
      </DialogDescription>
    </DialogHeader>

    {/* Form content */}
    <div className="py-4">
      <Input placeholder="Class name" />
    </div>

    <DialogFooter>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button>Create</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Using CSS Variables

```css
/* Custom component styling */
.activity-card {
  background: var(--paper);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  transition: all 100ms ease;
}

.activity-card:hover {
  border-color: var(--border-medium);
  box-shadow: var(--shadow-sm);
}

/* Activity type colors */
.activity-card.blue {
  background: var(--activity-blue);
}
.activity-card.blue .title {
  color: var(--activity-blue-text);
}
```

### The cn() Utility

```tsx
import { cn } from "@/common/lib/utils"

// Merge classes conditionally
<div className={cn(
  "base-styles p-4 rounded-lg",
  isActive && "bg-primary text-white",
  className
)} />

// In component props
function Card({ className, ...props }) {
  return (
    <div
      className={cn("bg-card rounded-lg border", className)}
      {...props}
    />
  )
}
```

---

## Theming & Dark Mode

### How It Works

1. Theme is controlled via `data-theme` attribute on `<html>`
2. CSS variables automatically switch between light/dark values
3. ThemeProvider context manages state and persistence

### Using the Theme Hook

```tsx
import { useTheme } from "@/client/components/layout/theme-provider"

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button variant="ghost" onClick={toggleTheme}>
      {theme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  )
}
```

### CSS Variable Switching

Variables defined in `globals.css` automatically switch:

```css
:root {
  --paper: #FFFFFF;
  --text-primary: #201515;
}

[data-theme="dark"] {
  --paper: #252120;
  --text-primary: #F0EBE6;
}
```

Components using these variables adapt automatically:

```css
.card {
  background: var(--paper);      /* White in light, dark in dark */
  color: var(--text-primary);    /* Dark in light, light in dark */
}
```

### shadcn/ui Dark Mode

shadcn/ui uses HSL color variables that also switch:

```css
:root {
  --background: 30 33% 98%;
  --foreground: 0 16% 10%;
}

[data-theme="dark"] {
  --background: 12 9% 14%;
  --foreground: 30 12% 93%;
}
```

---

## Accessibility

### Built-in Support

shadcn/ui components include:
- Proper ARIA attributes
- Keyboard navigation
- Focus management
- Screen reader support

### Focus Rings

Maintain visible focus indicators:

```tsx
// Default focus ring (via Tailwind)
<Button className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
  Click me
</Button>
```

### Color Contrast

Ensure text meets WCAG AA contrast ratios:
- `--text-primary` on `--paper`: 14.5:1 (AAA)
- `--text-secondary` on `--paper`: 5.2:1 (AA)
- `--text-muted` on `--paper`: 3.8:1 (AA Large)

### Keyboard Navigation

All interactive components support:
- `Tab` / `Shift+Tab` for focus
- `Enter` / `Space` for activation
- `Escape` to close overlays
- Arrow keys for menus/tabs

---

## File Reference

| File | Purpose |
|------|---------|
| `src/app/globals.css` | CSS variables, dark mode, base styles |
| `tailwind.config.js` | Tailwind theme extensions |
| `components.json` | shadcn/ui configuration |
| `flint-tokens.json` | Design token definitions |
| `src/client/components/ui/` | shadcn/ui components |
| `src/client/components/layout/` | Custom layout components |
| `src/common/lib/utils.ts` | cn() utility function |

---

## Quick Reference

### Common Patterns

```tsx
// Page container
<div className="p-6 max-w-[var(--content-max-width)] mx-auto">

// Page title
<h1 className="font-serif text-2xl font-bold text-[var(--text-primary)]">

// Card grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// Form group
<div className="space-y-2">
  <label className="text-sm font-medium">Label</label>
  <Input />
</div>

// Button group
<div className="flex gap-2">
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</div>
```

### Color Usage

| Purpose | Token |
|---------|-------|
| Page background | `var(--desk)` |
| Card background | `var(--paper)` |
| Primary action | `var(--primary-orange)` |
| Body text | `var(--text-primary)` |
| Secondary text | `var(--text-secondary)` |
| Muted/meta text | `var(--text-muted)` |
| Borders | `var(--border-light)` or `var(--border-medium)` |
| Hover state | `var(--hover-bg)` |
